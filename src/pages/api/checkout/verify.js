import {
  makeOrderNumber,
  verifyPaymentSignature,
} from "@/lib/razorpay";
import {
  updateOrderByRazorpayId,
  upsertCustomerFromCheckout,
} from "@/lib/orders";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderNumber,
      customer,
      total,
    } = req.body || {};

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: "Missing Razorpay payment fields" });
    }

    const valid = verifyPaymentSignature({
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
    });

    if (!valid) {
      return res.status(400).json({ error: "Payment signature verification failed" });
    }

    const updated = await updateOrderByRazorpayId(razorpay_order_id, {
      status: "paid",
      paymentStatus: "paid",
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
    });

    if (customer?.email) {
      await upsertCustomerFromCheckout({
        fullName: customer.name || customer.fullName || "",
        email: customer.email,
        phone: customer.contact || customer.phone || "",
        company: customer.company || "",
        city: customer.city || "",
        total: updated?.total ?? total ?? 0,
        paid: true,
      });
    }

    return res.status(200).json({
      ok: true,
      orderNumber: updated?.orderNumber || orderNumber || makeOrderNumber(),
      paymentId: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,
    });
  } catch (err) {
    console.error("[verify]", err);
    return res.status(500).json({
      error: err.message || "Payment verification failed",
    });
  }
}

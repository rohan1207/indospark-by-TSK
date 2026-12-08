import {
  buildOrderFromCart,
  validateCheckoutCustomer,
} from "@/lib/checkout";
import {
  createRazorpayOrder,
  getRazorpayKeyId,
  isRazorpayConfigured,
  makeOrderNumber,
  toPaise,
} from "@/lib/razorpay";
import { saveOrderRecord, upsertCustomerFromCheckout } from "@/lib/orders";
import { getCustomerSession } from "@/lib/customerSession";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const session = await getCustomerSession(req);
    const {
      items = [],
      customer = {},
      delivery = "standard",
      paymentMethod = "razorpay",
      notes = "",
    } = req.body || {};

    const fieldErrors = validateCheckoutCustomer(customer);
    if (Object.keys(fieldErrors).length) {
      return res.status(400).json({ error: "Invalid customer details", fieldErrors });
    }

    const built = buildOrderFromCart(items, delivery);
    if (built.error) return res.status(400).json({ error: built.error });

    const { lines, subtotal, shippingFee, total } = built;
    const orderNumber = makeOrderNumber();
    const method = ["razorpay", "cod", "quote"].includes(paymentMethod)
      ? paymentMethod
      : "razorpay";

    const shippingAddress = {
      fullName: String(customer.fullName || "").trim(),
      company: String(customer.company || "").trim(),
      email: String(customer.email || "").trim().toLowerCase(),
      phone: String(customer.phone || "").trim(),
      address: String(customer.address || "").trim(),
      city: String(customer.city || "").trim(),
      state: String(customer.state || "").trim(),
      pincode: String(customer.pincode || "").trim(),
    };

    const baseRecord = {
      orderNumber,
      userId: session?.userId || "",
      customerName: shippingAddress.fullName,
      customerEmail: shippingAddress.email,
      customerPhone: shippingAddress.phone,
      items: lines,
      subtotal,
      shippingFee,
      total,
      currency: "INR",
      deliveryMethod: delivery,
      shippingAddress,
      notes: String(notes || "").trim(),
      source: "website",
    };

    if (method === "quote" || method === "cod") {
      await saveOrderRecord({
        ...baseRecord,
        status: "pending",
        paymentMethod: method,
        paymentStatus: "unpaid",
      });
      await upsertCustomerFromCheckout({
        ...shippingAddress,
        total,
        paid: false,
        userId: session?.userId || "",
      });

      return res.status(200).json({
        ok: true,
        requiresPayment: false,
        orderNumber,
        total,
        paymentMethod: method,
      });
    }

    if (!isRazorpayConfigured()) {
      return res.status(503).json({
        error: "Razorpay is not configured. Add keys to .env.local",
      });
    }

    if (total <= 0) {
      return res.status(400).json({ error: "Order total must be greater than zero" });
    }

    const amountPaise = toPaise(total);
    const rzOrder = await createRazorpayOrder({
      amountPaise,
      receipt: orderNumber,
      notes: {
        orderNumber,
        email: shippingAddress.email,
        phone: shippingAddress.phone,
        userId: session?.userId || "",
      },
    });

    await saveOrderRecord({
      ...baseRecord,
      status: "pending",
      paymentMethod: "razorpay",
      paymentStatus: "unpaid",
      razorpayOrderId: rzOrder.id,
    });

    return res.status(200).json({
      ok: true,
      requiresPayment: true,
      orderNumber,
      keyId: getRazorpayKeyId(),
      razorpayOrderId: rzOrder.id,
      amount: amountPaise,
      currency: "INR",
      total,
      customer: {
        name: shippingAddress.fullName,
        email: shippingAddress.email,
        contact: shippingAddress.phone,
      },
    });
  } catch (err) {
    console.error("[create-order]", err);
    return res.status(500).json({
      error: err?.error?.description || err.message || "Failed to create order",
    });
  }
}

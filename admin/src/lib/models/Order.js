import mongoose from "mongoose";

const SelectedOptionSchema = new mongoose.Schema(
  {
    groupId: String,
    groupLabel: String,
    valueId: String,
    valueLabel: String,
    pieces: { type: Number, default: null },
  },
  { _id: false }
);

const OrderItemSchema = new mongoose.Schema(
  {
    productId: String,
    name: String,
    sku: String,
    qty: { type: Number, default: 1 },
    price: { type: Number, default: 0 },
    options: { type: mongoose.Schema.Types.Mixed, default: {} },
    selectedOptions: { type: [SelectedOptionSchema], default: [] },
    optionsLabel: { type: String, default: "" },
    totalPieces: { type: Number, default: null },
  },
  { _id: false }
);

const AddressSchema = new mongoose.Schema(
  {
    fullName: String,
    company: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    state: String,
    pincode: String,
  },
  { _id: false }
);

const OrderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    userId: { type: String, default: "", index: true },
    customerName: { type: String, default: "" },
    customerEmail: { type: String, default: "", index: true },
    customerPhone: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "confirmed", "paid", "shipped", "delivered", "cancelled"],
      default: "pending",
      index: true,
    },
    paymentMethod: {
      type: String,
      enum: ["razorpay", "cod", "quote"],
      default: "razorpay",
    },
    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid", "failed", "refunded"],
      default: "unpaid",
    },
    razorpayOrderId: { type: String, default: "", index: true },
    razorpayPaymentId: { type: String, default: "" },
    razorpaySignature: { type: String, default: "" },
    items: { type: [OrderItemSchema], default: [] },
    subtotal: { type: Number, default: 0 },
    shippingFee: { type: Number, default: 0 },
    total: { type: Number, default: 0 },
    currency: { type: String, default: "INR" },
    deliveryMethod: { type: String, default: "standard" },
    shippingAddress: { type: AddressSchema, default: () => ({}) },
    notes: { type: String, default: "" },
    source: { type: String, default: "website" },
  },
  { timestamps: true }
);

export const Order =
  mongoose.models.Order || mongoose.model("Order", OrderSchema);

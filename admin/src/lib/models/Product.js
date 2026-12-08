import mongoose from "mongoose";

const GalleryItemSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["image", "video"], default: "image" },
    src: { type: String, default: "" },
    poster: { type: String, default: "" },
  },
  { _id: false }
);

const SpecSchema = new mongoose.Schema(
  {
    label: { type: String, default: "" },
    value: { type: String, default: "" },
  },
  { _id: false }
);

const DocumentSchema = new mongoose.Schema(
  {
    title: { type: String, default: "" },
    type: { type: String, default: "PDF" },
    href: { type: String, default: "" },
  },
  { _id: false }
);

const LoadChartSchema = new mongoose.Schema(
  {
    title: { type: String, default: "" },
    src: { type: String, default: "" },
  },
  { _id: false }
);

const OptionValueSchema = new mongoose.Schema(
  {
    id: { type: String, default: "" },
    label: { type: String, default: "" },
    pieces: { type: Number, default: null },
  },
  { _id: false }
);

const OptionGroupSchema = new mongoose.Schema(
  {
    id: { type: String, default: "" },
    label: { type: String, default: "" },
    type: { type: String, enum: ["pills", "select"], default: "pills" },
    required: { type: Boolean, default: true },
    values: { type: [OptionValueSchema], default: [] },
  },
  { _id: false }
);

const ProductSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    shortName: { type: String, default: "", trim: true },
    sku: { type: String, default: "", trim: true },
    tag: { type: String, default: "", trim: true },
    categoryId: { type: String, default: "", trim: true, index: true },
    price: { type: Number, default: null },
    compareAtPrice: { type: Number, default: null },
    inStock: { type: Boolean, default: true },
    /** Hero image — single URL stored after Cloudflare upload */
    image: { type: String, default: "" },
    gallery: { type: [GalleryItemSchema], default: [] },
    shortDescription: { type: String, default: "" },
    description: { type: [String], default: [] },
    variant: { type: String, default: "" },
    material: { type: String, default: "" },
    applications: { type: [String], default: [] },
    features: { type: [String], default: [] },
    advantages: { type: [String], default: [] },
    specs: { type: [SpecSchema], default: [] },
    documents: { type: [DocumentSchema], default: [] },
    loadCharts: { type: [LoadChartSchema], default: [] },
    technicalDatasheets: { type: [DocumentSchema], default: [] },
    /** Optional order-time choices (size, length, pack…). Empty = no options UI. */
    optionGroups: { type: [OptionGroupSchema], default: [] },
    applicationImage: { type: String, default: "" },
    installationImage: { type: String, default: "" },
    installationSteps: { type: [String], default: [] },
    published: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ProductSchema.index({ name: "text", shortName: "text", sku: "text", tag: "text" });

export const Product =
  mongoose.models.Product || mongoose.model("Product", ProductSchema);

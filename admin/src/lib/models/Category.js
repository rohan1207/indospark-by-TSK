import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema(
  {
    categoryId: { type: String, required: true, unique: true, trim: true },
    label: { type: String, required: true, trim: true },
    href: { type: String, default: "" },
    image: { type: String, default: "" },
    description: { type: String, default: "" },
    sortOrder: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Category =
  mongoose.models.Category || mongoose.model("Category", CategorySchema);

export const DEFAULT_CATEGORIES = [
  {
    categoryId: "mortars",
    label: "Chemical Mortars",
    href: "/shop?category=mortars",
    sortOrder: 1,
  },
  {
    categoryId: "guns",
    label: "Chemical Guns",
    href: "/shop?category=guns",
    sortOrder: 2,
  },
  {
    categoryId: "capsules",
    label: "Chemical Capsules",
    href: "/shop?category=capsules",
    sortOrder: 3,
  },
  {
    categoryId: "studs",
    label: "Chemical Anchor Studs",
    href: "/shop?category=studs",
    sortOrder: 4,
  },
  {
    categoryId: "mechanical",
    label: "Mechanical Anchors",
    href: "/shop?category=mechanical",
    sortOrder: 5,
  },
  {
    categoryId: "foam",
    label: "PU Foam",
    href: "/shop?category=foam",
    sortOrder: 6,
  },
  {
    categoryId: "nylon",
    label: "Nylon Frame Anchors",
    href: "/shop?category=nylon",
    sortOrder: 7,
  },
];

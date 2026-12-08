import mongoose from "mongoose";

const NewsItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    tag: { type: String, default: "News" },
    excerpt: { type: String, default: "" },
    href: { type: String, default: "" },
    image: { type: String, default: "" },
    alt: { type: String, default: "" },
    external: { type: Boolean, default: false },
    isVideo: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    publishedAt: { type: Date, default: Date.now },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const NewsItem =
  mongoose.models.NewsItem || mongoose.model("NewsItem", NewsItemSchema);

import mongoose from "mongoose";

/** Daily website visit / performance snapshot (filled later from frontend analytics). */
const VisitMetricSchema = new mongoose.Schema(
  {
    date: { type: String, required: true, unique: true }, // YYYY-MM-DD
    visits: { type: Number, default: 0 },
    uniqueVisitors: { type: Number, default: 0 },
    pageViews: { type: Number, default: 0 },
    bounceRate: { type: Number, default: 0 },
    avgSessionSeconds: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const VisitMetric =
  mongoose.models.VisitMetric ||
  mongoose.model("VisitMetric", VisitMetricSchema);

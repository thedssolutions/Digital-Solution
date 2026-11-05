import mongoose from "mongoose";

const blockSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["heading", "text", "button", "image", "html"],
      required: true,
    },
    text: { type: String, default: "" },
    level: { type: Number, min: 1, max: 3, default: 2 },
    url: { type: String, default: "" },
    alt: { type: String, default: "" },
  },
  { _id: false },
);

const pageSchema = new mongoose.Schema(
  {
    path: { type: String, required: true, unique: true, index: true },
    label: { type: String, required: true },
    published: { type: Boolean, default: true },
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    keywords: { type: String, default: "" },
    canonicalUrl: { type: String, default: "" },
    ogTitle: { type: String, default: "" },
    ogDescription: { type: String, default: "" },
    blocks: { type: [blockSchema], default: [] },
  },
  { timestamps: true, minimize: false },
);

export default mongoose.model("Page", pageSchema);

import mongoose from "mongoose";

const projectImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    alt: { type: String, default: "" },
    caption: { type: String, default: "" }
  },
  { _id: true }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, default: "" },
    client: { type: String, default: "" },
    summary: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    stack: [{ type: String, trim: true }],
    results: [{ type: String, trim: true }],
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    link: { type: String, default: "" },
    coverImage: { type: String, required: true },
    images: [projectImageSchema]
  },
  { timestamps: true }
);

export const Project = mongoose.models.Project || mongoose.model("Project", projectSchema);

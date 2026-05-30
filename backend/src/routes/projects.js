import express from "express";
import { Project } from "../models/Project.js";
import { asyncHandler, HttpError } from "../utils/errors.js";
import { requireAdmin } from "../middleware/auth.js";
import { slugify } from "../utils/slug.js";

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const filter = {};
    if (req.query.featured === "true") {
      filter.featured = true;
    }
    if (req.query.category) {
      filter.category = req.query.category;
    }

    const projects = await Project.find(filter).sort({ featured: -1, order: 1, createdAt: -1 }).lean();
    res.json({ ok: true, projects });
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const project = await Project.findById(req.params.id).lean();
    if (!project) {
      throw new HttpError(404, "Project not found");
    }

    res.json({ ok: true, project });
  })
);

router.post(
  "/",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const {
      title,
      category = "",
      client = "",
      summary,
      description,
      stack = [],
      results = [],
      featured = false,
      order = 0,
      link = "",
      coverImage,
      images = []
    } = req.body || {};

    if (!title || !summary || !description || !coverImage) {
      throw new HttpError(400, "Title, summary, description, and coverImage are required");
    }

    const project = await Project.create({
      title,
      slug: slugify(title),
      category,
      client,
      summary,
      description,
      stack,
      results,
      featured,
      order,
      link,
      coverImage,
      images
    });

    res.status(201).json({ ok: true, project });
  })
);

router.put(
  "/:id",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const updates = { ...req.body };
    if (updates.title) {
      updates.slug = slugify(updates.title);
    }

    const project = await Project.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!project) {
      throw new HttpError(404, "Project not found");
    }

    res.json({ ok: true, project });
  })
);

router.delete(
  "/:id",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      throw new HttpError(404, "Project not found");
    }

    res.json({ ok: true });
  })
);

router.post(
  "/:id/images",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { url, alt = "", caption = "" } = req.body || {};
    if (!url) {
      throw new HttpError(400, "Image URL is required");
    }

    const project = await Project.findById(req.params.id);
    if (!project) {
      throw new HttpError(404, "Project not found");
    }

    project.images.push({ url, alt, caption });
    await project.save();

    res.status(201).json({ ok: true, project });
  })
);

router.delete(
  "/:id/images/:imageId",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const project = await Project.findById(req.params.id);
    if (!project) {
      throw new HttpError(404, "Project not found");
    }

    project.images.id(req.params.imageId)?.deleteOne();
    await project.save();

    res.json({ ok: true, project });
  })
);

export default router;

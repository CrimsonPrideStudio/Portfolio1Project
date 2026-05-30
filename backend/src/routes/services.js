import express from "express";
import { Service } from "../models/Service.js";
import { asyncHandler, HttpError } from "../utils/errors.js";
import { requireAdmin } from "../middleware/auth.js";
import { slugify } from "../utils/slug.js";

const router = express.Router();

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const services = await Service.find().sort({ featured: -1, order: 1, createdAt: -1 }).lean();
    res.json({ ok: true, services });
  })
);

router.post(
  "/",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { title, description, icon, features = [], price = "", featured = false, order = 0 } = req.body || {};

    if (!title || !description) {
      throw new HttpError(400, "Title and description are required");
    }

    const service = await Service.create({
      title,
      slug: slugify(title),
      description,
      icon,
      features,
      price,
      featured,
      order
    });

    res.status(201).json({ ok: true, service });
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

    const service = await Service.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!service) {
      throw new HttpError(404, "Service not found");
    }

    res.json({ ok: true, service });
  })
);

router.delete(
  "/:id",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      throw new HttpError(404, "Service not found");
    }

    res.json({ ok: true });
  })
);

export default router;

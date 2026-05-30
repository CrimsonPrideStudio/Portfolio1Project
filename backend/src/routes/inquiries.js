import express from "express";
import { Inquiry } from "../models/Inquiry.js";
import { asyncHandler, HttpError } from "../utils/errors.js";
import { requireAdmin } from "../middleware/auth.js";
import { sendInquiryNotification } from "../utils/email.js";

const router = express.Router();

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { name, email, phone = "", company = "", service = "", budget = "", message } = req.body || {};
    if (!name || !email || !message) {
      throw new HttpError(400, "Name, email, and message are required");
    }

    const inquiry = await Inquiry.create({
      name,
      email,
      phone,
      company,
      service,
      budget,
      message,
      source: "website"
    });

    await sendInquiryNotification(inquiry);
    res.status(201).json({ ok: true, inquiry });
  })
);

router.get(
  "/",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 }).lean();
    res.json({ ok: true, inquiries });
  })
);

router.put(
  "/:id",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { status, notes } = req.body || {};
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { ...(status !== undefined && { status }), ...(notes !== undefined && { notes }) },
      { new: true, runValidators: true }
    );
    if (!inquiry) {
      throw new HttpError(404, "Inquiry not found");
    }

    res.json({ ok: true, inquiry });
  })
);

router.delete(
  "/:id",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
    if (!inquiry) {
      throw new HttpError(404, "Inquiry not found");
    }

    res.json({ ok: true });
  })
);

export default router;

import express from "express";
import { SiteSetting } from "../models/SiteSetting.js";
import { asyncHandler, HttpError } from "../utils/errors.js";
import { requireAdmin } from "../middleware/auth.js";

const router = express.Router();

function stripPrivateSettings(settings) {
  if (!settings) {
    return settings;
  }

  const {
    smtpHost,
    smtpPort,
    smtpUser,
    smtpPass,
    mailFrom,
    inquiryTo,
    ...publicSettings
  } = settings;

  return publicSettings;
}

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const settings = await SiteSetting.findOne({ key: "singleton" }).lean();
    res.json({ ok: true, settings: stripPrivateSettings(settings) });
  })
);

router.get(
  "/admin",
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const settings = await SiteSetting.findOne({ key: "singleton" }).lean();
    res.json({ ok: true, settings });
  })
);

router.put(
  "/",
  requireAdmin,
  asyncHandler(async (req, res) => {
    const settings = await SiteSetting.findOneAndUpdate(
      { key: "singleton" },
      { ...req.body, key: "singleton" },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    if (!settings) {
      throw new HttpError(500, "Unable to save settings");
    }

    res.json({ ok: true, settings });
  })
);

export default router;

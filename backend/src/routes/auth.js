import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import express from "express";
import { env } from "../config/env.js";
import { AdminUser } from "../models/AdminUser.js";
import { asyncHandler, HttpError } from "../utils/errors.js";
import { requireAdmin } from "../middleware/auth.js";

const router = express.Router();

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: env.nodeEnv === "production",
    maxAge: 1000 * 60 * 60 * 24 * 7,
    path: "/"
  };
}

router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { email, password } = req.body || {};

    if (!email || !password) {
      throw new HttpError(400, "Email and password are required");
    }

    const admin = await AdminUser.findOne({ email: String(email).toLowerCase().trim() });
    if (!admin || !admin.active) {
      throw new HttpError(401, "Invalid credentials");
    }

    const passwordOk = await bcrypt.compare(String(password), admin.passwordHash);
    if (!passwordOk) {
      throw new HttpError(401, "Invalid credentials");
    }

    const token = jwt.sign(
      { role: admin.role, email: admin.email },
      env.jwtSecret,
      { subject: admin._id.toString(), expiresIn: "7d" }
    );

    res.cookie("admin_token", token, cookieOptions());
    res.json({
      ok: true,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  })
);

router.post(
  "/logout",
  asyncHandler(async (_req, res) => {
    res.clearCookie("admin_token", cookieOptions());
    res.json({ ok: true });
  })
);

router.get(
  "/me",
  requireAdmin,
  asyncHandler(async (req, res) => {
    res.json({
      ok: true,
      admin: {
        id: req.admin._id,
        name: req.admin.name,
        email: req.admin.email,
        role: req.admin.role
      }
    });
  })
);

export default router;

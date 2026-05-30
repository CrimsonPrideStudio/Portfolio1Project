import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AdminUser } from "../models/AdminUser.js";
import { HttpError } from "../utils/errors.js";

export function readToken(req) {
  return req.cookies?.admin_token || (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
}

export async function requireAdmin(req, _res, next) {
  try {
    const token = readToken(req);
    if (!token) {
      throw new HttpError(401, "Authentication required");
    }

    const payload = jwt.verify(token, env.jwtSecret);
    const admin = await AdminUser.findById(payload.sub).lean();

    if (!admin || !admin.active) {
      throw new HttpError(401, "Invalid admin session");
    }

    req.admin = admin;
    next();
  } catch (error) {
    next(error instanceof HttpError ? error : new HttpError(401, "Invalid or expired session"));
  }
}

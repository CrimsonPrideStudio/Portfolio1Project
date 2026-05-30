import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env } from "./config/env.js";
import authRoutes from "./routes/auth.js";
import serviceRoutes from "./routes/services.js";
import projectRoutes from "./routes/projects.js";
import inquiryRoutes from "./routes/inquiries.js";
import settingsRoutes from "./routes/settings.js";
import uploadRoutes from "./routes/uploads.js";
import { HttpError } from "./utils/errors.js";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.frontendOrigin,
    credentials: true
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const backendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

app.use("/uploads", (_req, res, next) => {
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  next();
}, express.static(path.join(backendDir, "uploads")));

app.use(
  "/api/auth/login",
  rateLimit({
    windowMs: 60 * 1000,
    max: 10
  })
);

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, status: "healthy" });
});

app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/inquiries", inquiryRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/uploads", uploadRoutes);

app.use((_req, _res, next) => {
  next(new HttpError(404, "Route not found"));
});

app.use((error, _req, res, _next) => {
  const statusCode = error.statusCode || error.status || 500;
  res.status(statusCode).json({
    ok: false,
    message: error.message || "Something went wrong"
  });
});

export default app;

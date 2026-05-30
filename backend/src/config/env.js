import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootEnvPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../.env");
dotenv.config({ path: process.env.ENV_FILE || rootEnvPath });

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.BACKEND_PORT || 5000),
  mongodbUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/newtech_agency",
  jwtSecret: process.env.JWT_SECRET || "dev-secret-change-me",
  adminEmail: process.env.ADMIN_EMAIL || "admin@newtech.local",
  adminPassword: process.env.ADMIN_PASSWORD || "ChangeMe123!",
  frontendOrigin: process.env.FRONTEND_ORIGIN || "http://localhost:3000",
  smtpHost: process.env.SMTP_HOST || "",
  smtpPort: Number(process.env.SMTP_PORT || 0),
  smtpUser: process.env.SMTP_USER || "",
  smtpPass: process.env.SMTP_PASS || "",
  mailFrom: process.env.MAIL_FROM || "NewTech Agency <no-reply@newtech.local>",
  inquiryTo: process.env.INQUIRY_TO || process.env.ADMIN_EMAIL || "hello@newtech.local"
};

// Guard against insecure defaults in production
if (env.nodeEnv === "production" && env.jwtSecret === "dev-secret-change-me") {
  throw new Error("FATAL: JWT_SECRET must be set to a strong secret in production. Do not use the default value.");
}

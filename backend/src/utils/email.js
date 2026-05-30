import nodemailer from "nodemailer";
import { env } from "../config/env.js";
import { SiteSetting } from "../models/SiteSetting.js";

async function getMailConfig() {
  const settings = await SiteSetting.findOne({ key: "singleton" }).lean();

  return {
    smtpHost: settings?.smtpHost || env.smtpHost,
    smtpPort: Number(settings?.smtpPort || env.smtpPort || 0),
    smtpUser: settings?.smtpUser || env.smtpUser,
    smtpPass: settings?.smtpPass || env.smtpPass,
    mailFrom: settings?.mailFrom || env.mailFrom,
    inquiryTo: settings?.inquiryTo || env.inquiryTo
  };
}

function createTransporter(mailConfig) {
  if (!mailConfig.smtpHost || !mailConfig.smtpPort || !mailConfig.smtpUser || !mailConfig.smtpPass) {
    return null;
  }

  return nodemailer.createTransport({
    host: mailConfig.smtpHost,
    port: mailConfig.smtpPort,
    secure: mailConfig.smtpPort === 465,
    auth: {
      user: mailConfig.smtpUser,
      pass: mailConfig.smtpPass
    }
  });
}

export async function sendInquiryNotification(inquiry) {
  const mailConfig = await getMailConfig();
  const transporter = createTransporter(mailConfig);

  if (!transporter) {
    console.info("SMTP not configured; inquiry saved without email notification.", {
      to: mailConfig.inquiryTo,
      inquiryId: inquiry._id?.toString?.() || inquiry.id
    });
    return { sent: false, reason: "smtp-not-configured" };
  }

  await transporter.sendMail({
    from: mailConfig.mailFrom,
    to: mailConfig.inquiryTo,
    subject: `New inquiry from ${inquiry.name}`,
    text: [
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Phone: ${inquiry.phone || "-"}`,
      `Company: ${inquiry.company || "-"}`,
      `Service: ${inquiry.service || "-"}`,
      `Budget: ${inquiry.budget || "-"}`,
      "",
      inquiry.message
    ].join("\n")
  });

  return { sent: true };
}

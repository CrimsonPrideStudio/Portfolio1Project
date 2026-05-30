import mongoose from "mongoose";

const socialSchema = new mongoose.Schema(
  {
    linkedin: { type: String, default: "" },
    github: { type: String, default: "" },
    instagram: { type: String, default: "" }
  },
  { _id: false }
);

const statSchema = new mongoose.Schema(
  {
    label: { type: String, default: "" },
    value: { type: String, default: "" }
  },
  { _id: false }
);

const stepSchema = new mongoose.Schema(
  {
    title: { type: String, default: "" },
    description: { type: String, default: "" }
  },
  { _id: false }
);

const siteSettingSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: "singleton" },
    agencyName: { type: String, default: "NewTech Agency" },
    shortName: { type: String, default: "NewTech" },
    tagline: { type: String, default: "" },
    heroKicker: { type: String, default: "" },
    description: { type: String, default: "" },
    siteLogo: {
      url: { type: String, default: "" },
      alt: { type: String, default: "" }
    },
    sidebarCollapsedLogo: {
      url: { type: String, default: "" },
      alt: { type: String, default: "" }
    },
    favicon: {
      url: { type: String, default: "" },
      alt: { type: String, default: "" }
    },
    contactEmail: { type: String, default: "" },
    contactPhone: { type: String, default: "" },
    address: { type: String, default: "" },
    primaryCta: { type: String, default: "Get a Quote" },
    secondaryCta: { type: String, default: "View Work" },
    footerNote: { type: String, default: "" },
    smtpHost: { type: String, default: "" },
    smtpPort: { type: Number, default: 0 },
    smtpUser: { type: String, default: "" },
    smtpPass: { type: String, default: "" },
    mailFrom: { type: String, default: "NewTech Agency <no-reply@newtech.local>" },
    inquiryTo: { type: String, default: "hello@newtech.local" },
    socials: { type: socialSchema, default: () => ({}) },
    stats: { type: [statSchema], default: [] },
    processSteps: { type: [stepSchema], default: [] },
    techLogos: { type: [{ url: String, alt: String }], default: [] }
  },
  { timestamps: true }
);

export const SiteSetting = mongoose.models.SiteSetting || mongoose.model("SiteSetting", siteSettingSchema);

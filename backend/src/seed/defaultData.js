import bcrypt from "bcryptjs";
import { AdminUser } from "../models/AdminUser.js";
import { Inquiry } from "../models/Inquiry.js";
import { Project } from "../models/Project.js";
import { Service } from "../models/Service.js";
import { SiteSetting } from "../models/SiteSetting.js";
import { defaultProjects, defaultServices, defaultSiteSettings } from "../../../shared/defaultContent.js";
import { env } from "../config/env.js";
import { slugify } from "../utils/slug.js";

export async function seedDefaults() {
  const [serviceCount, projectCount, settingCount, adminCount, inquiryCount] = await Promise.all([
    Service.countDocuments(),
    Project.countDocuments(),
    SiteSetting.countDocuments(),
    AdminUser.countDocuments(),
    Inquiry.countDocuments()
  ]);

  if (serviceCount === 0) {
    await Service.insertMany(
      defaultServices.map((service, index) => ({
        ...service,
        slug: slugify(service.title),
        order: service.order ?? index + 1
      }))
    );
  }

  if (projectCount === 0) {
    await Project.insertMany(
      defaultProjects.map((project, index) => ({
        ...project,
        slug: slugify(project.title),
        order: project.order ?? index + 1
      }))
    );
  }

  if (settingCount === 0) {
    await SiteSetting.create({
      key: "singleton",
      ...defaultSiteSettings
    });
  }

  if (adminCount === 0) {
    const passwordHash = await bcrypt.hash(env.adminPassword, 12);
    await AdminUser.create({
      name: "Agency Admin",
      email: env.adminEmail.toLowerCase(),
      passwordHash,
      role: "admin",
      active: true
    });
  }

  // Only seed a demo inquiry in non-production environments so the dashboard
  // has sample data on first launch without polluting a real production database.
  if (inquiryCount === 0 && env.nodeEnv !== "production") {
    await Inquiry.create({
      name: "Aarav Kumar",
      email: "lead@example.com",
      phone: "+91 90000 00000",
      company: "Sample Co.",
      service: "Website Development",
      budget: "₹25k - ₹50k",
      message: "This is a seeded inquiry so the dashboard has sample data on first launch.",
      status: "new",
      source: "seed"
    });
  }
}

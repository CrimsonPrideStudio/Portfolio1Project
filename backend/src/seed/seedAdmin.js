import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { AdminUser } from "../models/AdminUser.js";
import { connectDb } from "../config/db.js";
import { env } from "../config/env.js";

async function seedAdmin() {
  try {
    await connectDb();
    
    const email = env.adminEmail.toLowerCase();
    
    // Check if the admin user already exists
    const existingAdmin = await AdminUser.findOne({ email });
    
    if (existingAdmin) {
      console.log(`[Seed] Admin user '${email}' already exists in the database. No action taken.`);
    } else {
      const passwordHash = await bcrypt.hash(env.adminPassword, 12);
      
      await AdminUser.create({
        name: "Agency Admin",
        email: email,
        passwordHash,
        role: "admin",
        active: true
      });
      
      console.log(`[Seed] Successfully created admin user:`);
      console.log(`       Email: ${email}`);
      console.log(`       Password: ${env.adminPassword}`);
    }
  } catch (error) {
    console.error("[Seed] Error creating admin user:", error);
  } finally {
    // Always disconnect to allow the script to exit
    await mongoose.disconnect();
    console.log("[Seed] Database disconnected.");
    process.exit(0);
  }
}

seedAdmin();

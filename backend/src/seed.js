import "dotenv/config";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

await connectDatabase();

// 1) Etkinlikleri VE kullanıcıları temizle
await Event.deleteMany({});
await User.deleteMany({});

// 2) Seed kullanıcısı: parolası rastgele, veritabanında hash olarak
const randomPassword = crypto.randomBytes(16).toString("hex");
const seedUser = await User.create({
  name: "Seed User",
  email: "seed@ornek.com",
  passwordHash: await bcrypt.hash(randomPassword, 10),
});

// 3) Bütün etkinliklere owner olarak seed kullanıcısını ver
const eventsWithOwner = seedEvents.map((e) => ({ ...e, owner: seedUser._id }));

// 4) Etkinlikleri ekle
const created = await Event.insertMany(eventsWithOwner);
console.log(`1 kullanıcı ve ${created.length} etkinlik eklendi`);

await mongoose.disconnect();
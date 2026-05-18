require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await User.deleteMany({});
  const users = [
    { name: "System Administrator", email: "admin@disaster.com", password: "admin123", role: "admin" },
    { name: "Emergency Response Officer", email: "officer@disaster.com", password: "officer123", role: "officer" },
    { name: "Demo Citizen", email: "user@disaster.com", password: "user123", role: "user" }
  ];
  for (const u of users) {
    u.password = await bcrypt.hash(u.password, 10);
    await User.create(u);
  }
  console.log("Seeded demo accounts");
  process.exit();
}
seed();

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  phone: String,
  role: { type: String, enum: ["user", "admin", "officer"], default: "user" },
  department: String,
  matricNumber: String
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);

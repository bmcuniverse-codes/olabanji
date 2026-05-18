const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  severity: { type: String, enum: ["Low", "Medium", "High", "Critical"], default: "Medium" },
  description: { type: String, required: true },
  address: { type: String, required: true },
  city: String,
  state: String,
  latitude: Number,
  longitude: Number,
  status: { type: String, enum: ["Pending", "Verified", "In Progress", "Resolved", "Rejected"], default: "Pending" },
  reporter: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  assignedOfficer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  adminNote: String,
  officerUpdate: String
}, { timestamps: true });

module.exports = mongoose.model("Report", reportSchema);

const router = require("express").Router();
const Report = require("../models/Report");
const User = require("../models/User");
const { protect, allowRoles } = require("../middleware/auth");

router.post("/", protect, allowRoles("user"), async (req, res) => {
  try {
    const report = await Report.create({ ...req.body, reporter: req.user._id });
    res.status(201).json(report);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.get("/mine", protect, async (req, res) => {
  const reports = await Report.find({ reporter: req.user._id }).sort("-createdAt");
  res.json(reports);
});

router.get("/", protect, async (req, res) => {
  let filter = {};
  if (req.user.role === "user") filter = { reporter: req.user._id };
  if (req.user.role === "officer") filter = { assignedOfficer: req.user._id };

  const reports = await Report.find(filter)
    .populate("reporter", "name email phone")
    .populate("assignedOfficer", "name email")
    .sort("-createdAt");

  res.json(reports);
});

router.get("/stats", protect, async (req, res) => {
  let filter = {};
  if (req.user.role === "user") filter = { reporter: req.user._id };
  if (req.user.role === "officer") filter = { assignedOfficer: req.user._id };

  const reports = await Report.find(filter);
  const stats = {
    total: reports.length,
    pending: reports.filter((r) => r.status === "Pending").length,
    verified: reports.filter((r) => r.status === "Verified").length,
    progress: reports.filter((r) => r.status === "In Progress").length,
    resolved: reports.filter((r) => r.status === "Resolved").length,
    critical: reports.filter((r) => r.severity === "Critical").length,
  };
  res.json(stats);
});

router.get("/officers/list", protect, allowRoles("admin"), async (req, res) => {
  const officers = await User.find({ role: "officer" }).select("name email");
  res.json(officers);
});

router.patch("/:id", protect, allowRoles("admin", "officer"), async (req, res) => {
  try {
    let report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: "Report not found" });

    if (req.user.role === "officer" && String(report.assignedOfficer) !== String(req.user._id)) {
      return res.status(403).json({ message: "You can only update reports assigned to you" });
    }

    const allowed = req.user.role === "officer"
      ? { status: req.body.status, officerUpdate: req.body.officerUpdate }
      : req.body;

    report = await Report.findByIdAndUpdate(req.params.id, allowed, { new: true })
      .populate("reporter", "name email phone")
      .populate("assignedOfficer", "name email");

    res.json(report);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;

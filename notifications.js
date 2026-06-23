const express = require("express");
const router = express.Router();

const Notification = require("../models/Notification"); // ✅ IMPORT ONLY
const { auth } = require("../middleware/auth");

// GET NOTIFICATIONS
router.get("/", auth, async (req, res) => {
    const data = await Notification.find({ userId: req.user.id });
    res.json(data);
});

module.exports = router;
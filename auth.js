const express = require("express");
const router = express.Router();

const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// LOGIN
router.post("/login", async (req, res) => {
    const { email, password, role } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).send("User not found");

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).send("Invalid credentials");

    // Role validation
    if (user.role !== role) {
        return res.status(403).send("Access denied for this role");
    }

    const token = jwt.sign({ id: user._id, role: user.role }, "secret");

    res.json({ token, role: user.role });
});

module.exports = router; // ✅ ALSO REQUIRED
const crypto = require("crypto");

// 🔹 FORGOT PASSWORD
router.post("/forgot-password", async (req, res) => {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).send("User not found");

    // Generate token
    const token = crypto.randomBytes(32).toString("hex");

    user.resetToken = token;
    user.resetTokenExpiry = Date.now() + 15 * 60 * 1000; // 15 min
    await user.save();

    // 🚀 For now, just return token (instead of email)
    res.send(`Reset link: http://localhost:3000/reset/${token}`);
});
router.post("/register", async (req, res) => {
    const { name, email, password, role } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashed,
        role
    });

    res.send("User Registered");
});
const { auth } = require("../middleware/auth");

// GET CURRENT USER
router.get("/me", auth, async (req, res) => {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
});
// 🔹 RESET PASSWORD
router.post("/reset-password/:token", async (req, res) => {
    const user = await User.findOne({
        resetToken: req.params.token,
        resetTokenExpiry: { $gt: Date.now() }
    });

    if (!user) return res.status(400).send("Invalid or expired token");

    const hashed = await bcrypt.hash(req.body.password, 10);

    user.password = hashed;
    user.resetToken = undefined;
    user.resetTokenExpiry = undefined;

    await user.save();

    res.send("Password reset successful");
});
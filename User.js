const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: { type: String, enum: ["employee", "admin"], default: "employee" },

    leaveBalance: {
        casual: { type: Number, default: 10 },
        sick: { type: Number, default: 8 }
    },

    // 🔑 Password reset fields
    resetToken: String,
    resetTokenExpiry: Date
});

module.exports = mongoose.model("User", userSchema);
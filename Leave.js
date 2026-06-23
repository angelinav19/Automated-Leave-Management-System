const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    type: String,
    fromDate: Date,
    toDate: Date,
    reason: String,

    status: { type: String, default: "pending" },
    rejectionComment: String
}, { timestamps: true });

module.exports = mongoose.model("Leave", leaveSchema);
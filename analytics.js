const router = require("express").Router();
const mongoose = require("mongoose"); // <--- MANDATORY: Add this line
const Leave = require("../models/Leave");
const { auth } = require("../middleware/auth");

router.get("/types", auth, async (req, res) => {
    try {
        // Log the user ID to your terminal to ensure it exists
        console.log("Fetching analytics for User ID:", req.user.id);

        const stats = await Leave.aggregate([
            { 
                $match: { 
                    // Convert the string ID from the token into a MongoDB ObjectId
                    userId: new mongoose.Types.ObjectId(req.user.id) 
                } 
            },
            { 
                $group: { 
                    _id: "$type", 
                    count: { $sum: 1 } 
                } 
            }
        ]);

        res.json(stats);
    } catch (err) {
        // This will print the EXACT error in your server terminal/command prompt
        console.error("Aggregation Error:", err); 
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
});

module.exports = router;
const router = require("express").Router();
const Leave = require("../models/Leave");
const User = require("../models/User");
const Notification = require("../models/Notification");
const { auth, admin } = require("../middleware/auth");

// APPLY LEAVE
router.post("/apply", auth, async (req, res) => {
  const { type, fromDate, toDate, reason } = req.body;

  const user = await User.findById(req.user.id);

  const days =
    (new Date(toDate) - new Date(fromDate)) / (1000 * 60 * 60 * 24) + 1;

  if (user.leaveBalance[type] < days) {
    return res.status(400).send("Insufficient balance");
  }

  const overlap = await Leave.findOne({
    userId: req.user.id,
    fromDate: { $lte: toDate },
    toDate: { $gte: fromDate }
  });

  if (overlap) return res.status(400).send("Overlapping leave");

  const leave = await Leave.create({
    type,
    fromDate,
    toDate,
    reason,
    userId: req.user.id,
    status: "pending"
  });

  res.json(leave);
});

// EMPLOYEE: MY LEAVES
router.get("/my", auth, async (req, res) => {
  const leaves = await Leave.find({ userId: req.user.id });
  res.json(leaves);
});

// ADMIN: ALL LEAVES
// GET ALL LEAVES (ADMIN)
// ADMIN: GET ALL LEAVES
router.get("/admin", auth, admin, async (req, res) => {
    const leaves = await Leave.find()
        .populate("userId", "name")
        // Added type, fromDate, toDate to the selection
        .select("reason status userId type fromDate toDate") 
        .sort({ createdAt: -1 });

    res.json(leaves);
});
// UPDATE STATUS (ADMIN)
router.put("/admin/:id", auth, admin, async (req, res) => {
    try {
        const { status } = req.body;

        const leave = await Leave.findById(req.params.id);
        if (!leave) return res.status(404).send("Not found");

        leave.status = status;
        await leave.save();

        await Notification.create({
            userId: leave.userId,
            message: `Leave ${status}`
        });

        res.json({ success: true });

    } catch {
        res.status(500).json({ success: false });
    }
});
// ADMIN: APPROVE / REJECT
// UPDATE STATUS (ADMIN)
router.put("/:id", auth, admin, async (req, res) => {
  try {
    const { status, comment } = req.body;
    const leave = await Leave.findById(req.params.id);
    if (!leave) return res.status(404).send("Leave not found");

    const user = await User.findById(leave.userId);
    if (!user) return res.status(404).send("User not found");

    // Calculate duration
    const days = (new Date(leave.toDate) - new Date(leave.fromDate)) / (1000 * 60 * 60 * 24) + 1;
    const type = leave.type.toLowerCase();

    // LOGIC 1: If approving for the first time (or from rejected state)
    if (status === "approved" && leave.status !== "approved") {
      if (user.leaveBalance[type] < days) {
        return res.status(400).send("Insufficient leave balance");
      }
      user.leaveBalance[type] -= days;
      user.markModified('leaveBalance'); // Essential for nested objects
    }

    // LOGIC 2: If rejecting a leave that was previously approved (Refund)
    if (status === "rejected" && leave.status === "approved") {
      user.leaveBalance[type] += days;
      user.markModified('leaveBalance');
    }

    // Update leave details
    leave.status = status;
    leave.rejectionComment = comment || "";

    await user.save();
    await leave.save();

    // ... inside your router.put("/:id") ...

// Check if it's a rejection to include the comment in the notification
await Notification.create({
    userId: leave.userId,
    message: `Your ${leave.type} leave request has been ${status}`,
    rejectionComment: status === "rejected" ? (comment || "No specific reason provided") : null
  });
 


    res.json({ message: "Status updated and balance adjusted", leave });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});
  
    
// CANCEL (EMPLOYEE)
router.delete("/:id", auth, async (req, res) => {
  const leave = await Leave.findById(req.params.id);

  if (!leave) return res.status(404).send("Not found");

  if (leave.status !== "pending") {
    return res.status(400).send("Cannot cancel processed leave");
  }

  await leave.deleteOne();
  res.send("Cancelled");
});

module.exports = router;
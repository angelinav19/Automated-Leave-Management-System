const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
    userId: String,
    message: String,
    rejectionComment: String, // New field
},{ 
  timestamps: true 
});
module.exports = mongoose.model("Notification", notificationSchema);
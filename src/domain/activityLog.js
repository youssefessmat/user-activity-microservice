const mongoose = require("mongoose");

const ActivityLogSchema = new mongoose.Schema({

  userId: {
    type: String,
    required: true
  },

  action: {
    type: String,
    required: true
  },

  timestamp: {
    type: Date,
    default: Date.now
  }

});

ActivityLogSchema.index({ userId: 1 });
ActivityLogSchema.index({ timestamp: -1 });

module.exports = mongoose.model("ActivityLog", ActivityLogSchema);
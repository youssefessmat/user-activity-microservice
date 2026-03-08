const mongoose = require('mongoose');

const connect = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ MongoDB connected');
};

const ActivityLogSchema = new mongoose.Schema({
  userId:    { type: String, required: true },
  action:    { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

// Indexes for fast filtering & pagination
ActivityLogSchema.index({ userId: 1, timestamp: -1 });
ActivityLogSchema.index({ action: 1 });

const ActivityLogModel = mongoose.model('ActivityLog', ActivityLogSchema);

module.exports = { connect, ActivityLogModel };
const ActivityLog = require("../domain/activityLog");
const { logActivity } = require("../application/activityService");

exports.createLog = async (req, res) => {

  const { userId, action } = req.body;

  try {

    await logActivity(userId, action);

    res.status(200).json({
      message: "Activity sent to Kafka"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


exports.getLogs = async (req, res) => {

  const { page = 1, limit = 10, userId } = req.query;

  const filter = {};

  if (userId) {
    filter.userId = userId;
  }

  const logs = await ActivityLog.find(filter)
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ timestamp: -1 });

  res.json(logs);

};
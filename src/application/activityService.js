const { sendLog } = require('../infrastructure/kafka/producer');
const { ActivityLogModel } = require('../infrastructure/database/mongo');
const ActivityLog = require('../domain/activityLog');

const logActivity = async (data) => {
  // Validate via domain entity
  const log = new ActivityLog(data);
  await sendLog(log);
  return log;
};

const getLogs = async ({ userId, action, page = 1, limit = 10 }) => {
  const filter = {};
  if (userId) filter.userId = userId;
  if (action) filter.action = action;

  const skip = (page - 1) * limit;

  const [logs, total] = await Promise.all([
    ActivityLogModel.find(filter).sort({ timestamp: -1 }).skip(skip).limit(Number(limit)),
    ActivityLogModel.countDocuments(filter),
  ]);

  return {
    data: logs,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
    },
  };
};

module.exports = { logActivity, getLogs };
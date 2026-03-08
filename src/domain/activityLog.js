class ActivityLog {
  constructor({ userId, action = {}, timestamp = new Date() }) {
    if (!userId) throw new Error('userId is required');
    if (!action) throw new Error('action is required');
    this.userId = userId;
    this.action = action;
    this.timestamp = timestamp;
  }
}

module.exports = ActivityLog;
const { logActivity, getLogs } = require('../application/activityService');

const createLog = async (req, res) => {
  try {
    const log = await logActivity(req.body);
    res.status(202).json({ message: 'Log queued successfully', log });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const fetchLogs = async (req, res) => {
  try {
    const result = await getLogs(req.query);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createLog, fetchLogs };
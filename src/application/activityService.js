const sendActivityLog = require("../infrastructure/kafka/producer");

const logActivity = async (userId, action) => {

  const activity = {
    userId,
    action,
    timestamp: new Date()
  };

  await sendActivityLog(activity);

};

module.exports = { logActivity };
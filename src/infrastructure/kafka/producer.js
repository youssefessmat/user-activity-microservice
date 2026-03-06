const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "activity-producer",
  brokers: ["localhost:9092"]
});

const producer = kafka.producer();

const sendActivityLog = async (activity) => {

  await producer.connect();

  await producer.send({
    topic: "user-activity",
    messages: [
      {
        value: JSON.stringify(activity)
      }
    ]
  });

  console.log("Event sent to Kafka:", activity);

  await producer.disconnect();
};

module.exports = sendActivityLog;
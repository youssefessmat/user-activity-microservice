const { Kafka } = require("kafkajs");
const ActivityLog = require("../../domain/activityLog");

const kafka = new Kafka({
  clientId: "activity-consumer",
  brokers: ["localhost:9092"]
});

const consumer = kafka.consumer({
  groupId: "activity-group"
});

const runConsumer = async () => {

  await consumer.connect();

  await consumer.subscribe({
    topic: "user-activity",
    fromBeginning: true
  });

  await consumer.run({

    eachMessage: async ({ message }) => {

      const activity = JSON.parse(message.value.toString());

      console.log("Received event:", activity);

      await ActivityLog.create(activity);

      console.log("Saved to MongoDB");

    }

  });

};

module.exports = runConsumer;
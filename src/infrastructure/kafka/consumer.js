const { Kafka } = require('kafkajs');
const { ActivityLogModel } = require('../database/mongo');

const kafka = new Kafka({
  clientId: 'user-activity-consumer',
  brokers: [process.env.KAFKA_BROKER],
});

const consumer = kafka.consumer({ groupId: process.env.KAFKA_GROUP_ID });

const connectConsumer = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: process.env.KAFKA_TOPIC, fromBeginning: true });

  console.log('Kafka consumer connected');

  await consumer.run({
    eachMessage: async ({ message }) => {
      const log = JSON.parse(message.value.toString());
      console.log('Received log:', log);

      await ActivityLogModel.create(log);
      console.log('Saved to MongoDB');
    },
  });
};

module.exports = { connectConsumer };
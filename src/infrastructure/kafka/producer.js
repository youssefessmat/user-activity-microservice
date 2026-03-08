const { Kafka } = require('kafkajs');

const kafka = new Kafka({ 
  clientId: 'user-activity-producer', 
  brokers: [process.env.KAFKA_BROKER],
  retry: {
    initialRetryTime: 3000,
    retries: 10
  }
});

const producer = kafka.producer();
const admin = kafka.admin();

const connectProducer = async () => {
  await admin.connect();
  await admin.createTopics({
    waitForLeaders: true,
    topics: [{ 
      topic: process.env.KAFKA_TOPIC, 
      numPartitions: 1, 
      replicationFactor: 1 
    }]
  });
  await admin.disconnect();
  console.log('Kafka topic ready');

  await producer.connect();
  console.log('Kafka producer connected');
};

const sendLog = async (logData) => {
  await producer.send({ 
    topic: process.env.KAFKA_TOPIC, 
    messages: [{ value: JSON.stringify(logData) }] 
  });
};

module.exports = { connectProducer, sendLog };
require('dotenv').config();
const express = require('express');
const { connect } = require('./infrastructure/database/mongo');
const { connectProducer } = require('./infrastructure/kafka/producer');
const { connectConsumer } = require('./infrastructure/kafka/consumer');
const logsRouter = require('./api/routes/logs.routes');

const app = express();
app.use(express.json());
app.use('/api/logs', logsRouter);

const start = async () => {
  await connect();

  let retries = 10;
  while (retries) {
    try {
      await connectProducer();
      await connectConsumer();
      break;
    } catch (err) {
      retries--;
      console.log(`Kafka not ready, retrying... (${retries} left)`);
      if (retries === 0) throw err;
      await new Promise(res => setTimeout(res, 5000));
    }
  }

  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });
};

start().catch(err => {
  console.error('Fatal error:', err.message);
  process.exit(1);
});
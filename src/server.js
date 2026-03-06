const express = require("express");
const cors = require("cors");

const connectDB = require("./infrastructure/database/mongo");
const runConsumer = require("./infrastructure/kafka/consumer");

const { createLog, getLogs } = require("./api/logController");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();
runConsumer();

app.post("/activity", createLog);

app.get("/logs", getLogs);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
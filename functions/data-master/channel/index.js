const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Channel
app.get('/', (req, res) => {
  logger.info("Get all channel");
  // TODO: Implement get all channel logic
  res.json({ message: "Get all channel" });
});

app.get('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Get channel by id: ${id}`);
  // TODO: Implement get channel by id logic
  res.json({ message: `Get channel ${id}` });
});

app.post('/', (req, res) => {
  logger.info("Create new channel");
  // TODO: Implement create channel logic
  res.json({ message: "Create channel" });
});

app.put('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Update channel: ${id}`);
  // TODO: Implement update channel logic
  res.json({ message: `Update channel ${id}` });
});

app.delete('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Delete channel: ${id}`);
  // TODO: Implement delete channel logic
  res.json({ message: `Delete channel ${id}` });
});

exports.channel = onRequest(app);
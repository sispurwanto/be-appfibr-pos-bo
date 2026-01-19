const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Pelanggan
app.get('/', (req, res) => {
  logger.info("Get all pelanggan");
  // TODO: Implement get all pelanggan logic
  res.json({ message: "Get all pelanggan" });
});

app.get('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Get pelanggan by id: ${id}`);
  // TODO: Implement get pelanggan by id logic
  res.json({ message: `Get pelanggan ${id}` });
});

app.post('/', (req, res) => {
  logger.info("Create new pelanggan");
  // TODO: Implement create pelanggan logic
  res.json({ message: "Create pelanggan" });
});

app.put('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Update pelanggan: ${id}`);
  // TODO: Implement update pelanggan logic
  res.json({ message: `Update pelanggan ${id}` });
});

app.delete('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Delete pelanggan: ${id}`);
  // TODO: Implement delete pelanggan logic
  res.json({ message: `Delete pelanggan ${id}` });
});

exports.pelanggan = onRequest(app);
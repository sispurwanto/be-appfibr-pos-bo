const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Kasir
app.get('/', (req, res) => {
  logger.info("Get all kasir");
  // TODO: Implement get all kasir logic
  res.json({ message: "Get all kasir" });
});

app.get('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Get kasir by id: ${id}`);
  // TODO: Implement get kasir by id logic
  res.json({ message: `Get kasir ${id}` });
});

app.post('/', (req, res) => {
  logger.info("Create new kasir");
  // TODO: Implement create kasir logic
  res.json({ message: "Create kasir" });
});

app.put('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Update kasir: ${id}`);
  // TODO: Implement update kasir logic
  res.json({ message: `Update kasir ${id}` });
});

app.delete('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Delete kasir: ${id}`);
  // TODO: Implement delete kasir logic
  res.json({ message: `Delete kasir ${id}` });
});

exports.kasir = onRequest(app);
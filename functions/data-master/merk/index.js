const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Merk
app.get('/', (req, res) => {
  logger.info("Get all merk");
  // TODO: Implement get all merk logic
  res.json({ message: "Get all merk" });
});

app.get('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Get merk by id: ${id}`);
  // TODO: Implement get merk by id logic
  res.json({ message: `Get merk ${id}` });
});

app.post('/', (req, res) => {
  logger.info("Create new merk");
  // TODO: Implement create merk logic
  res.json({ message: "Create merk" });
});

app.put('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Update merk: ${id}`);
  // TODO: Implement update merk logic
  res.json({ message: `Update merk ${id}` });
});

app.delete('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Delete merk: ${id}`);
  // TODO: Implement delete merk logic
  res.json({ message: `Delete merk ${id}` });
});

exports.merk = onRequest(app);
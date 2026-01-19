const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Kategori
app.get('/', (req, res) => {
  logger.info("Get all kategori");
  // TODO: Implement get all kategori logic
  res.json({ message: "Get all kategori" });
});

app.get('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Get kategori by id: ${id}`);
  // TODO: Implement get kategori by id logic
  res.json({ message: `Get kategori ${id}` });
});

app.post('/', (req, res) => {
  logger.info("Create new kategori");
  // TODO: Implement create kategori logic
  res.json({ message: "Create kategori" });
});

app.put('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Update kategori: ${id}`);
  // TODO: Implement update kategori logic
  res.json({ message: `Update kategori ${id}` });
});

app.delete('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Delete kategori: ${id}`);
  // TODO: Implement delete kategori logic
  res.json({ message: `Delete kategori ${id}` });
});

exports.kategori = onRequest(app);
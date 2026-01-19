const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Pemasok
app.get('/', (req, res) => {
  logger.info("Get all pemasok");
  // TODO: Implement get all pemasok logic
  res.json({ message: "Get all pemasok" });
});

app.get('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Get pemasok by id: ${id}`);
  // TODO: Implement get pemasok by id logic
  res.json({ message: `Get pemasok ${id}` });
});

app.post('/', (req, res) => {
  logger.info("Create new pemasok");
  // TODO: Implement create pemasok logic
  res.json({ message: "Create pemasok" });
});

app.put('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Update pemasok: ${id}`);
  // TODO: Implement update pemasok logic
  res.json({ message: `Update pemasok ${id}` });
});

app.delete('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Delete pemasok: ${id}`);
  // TODO: Implement delete pemasok logic
  res.json({ message: `Delete pemasok ${id}` });
});

exports.pemasok = onRequest(app);
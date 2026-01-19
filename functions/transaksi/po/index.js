const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for PO (Purchase Order)
app.get('/', (req, res) => {
  logger.info("Get all PO");
  // TODO: Implement get all PO logic
  res.json({ message: "Get all PO" });
});

app.get('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Get PO by id: ${id}`);
  // TODO: Implement get PO by id logic
  res.json({ message: `Get PO ${id}` });
});

app.post('/', (req, res) => {
  logger.info("Create new PO");
  // TODO: Implement create PO logic
  res.json({ message: "Create PO" });
});

app.put('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Update PO: ${id}`);
  // TODO: Implement update PO logic
  res.json({ message: `Update PO ${id}` });
});

app.delete('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Delete PO: ${id}`);
  // TODO: Implement delete PO logic
  res.json({ message: `Delete PO ${id}` });
});

exports.po = onRequest(app);
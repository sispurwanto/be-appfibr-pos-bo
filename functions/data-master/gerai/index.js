const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Gerai
app.get('/', (req, res) => {
  logger.info("Get all gerai");
  // TODO: Implement get all gerai logic
  res.json({ message: "Get all gerai" });
});

app.get('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Get gerai by id: ${id}`);
  // TODO: Implement get gerai by id logic
  res.json({ message: `Get gerai ${id}` });
});

app.post('/', (req, res) => {
  logger.info("Create new gerai");
  // TODO: Implement create gerai logic
  res.json({ message: "Create gerai" });
});

app.put('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Update gerai: ${id}`);
  // TODO: Implement update gerai logic
  res.json({ message: `Update gerai ${id}` });
});

app.delete('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Delete gerai: ${id}`);
  // TODO: Implement delete gerai logic
  res.json({ message: `Delete gerai ${id}` });
});

exports.gerai = onRequest(app);
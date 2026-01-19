const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Attribute
app.get('/', (req, res) => {
  logger.info("Get all attribute");
  // TODO: Implement get all attribute logic
  res.json({ message: "Get all attribute" });
});

app.get('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Get attribute by id: ${id}`);
  // TODO: Implement get attribute by id logic
  res.json({ message: `Get attribute ${id}` });
});

app.post('/', (req, res) => {
  logger.info("Create new attribute");
  // TODO: Implement create attribute logic
  res.json({ message: "Create attribute" });
});

app.put('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Update attribute: ${id}`);
  // TODO: Implement update attribute logic
  res.json({ message: `Update attribute ${id}` });
});

app.delete('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Delete attribute: ${id}`);
  // TODO: Implement delete attribute logic
  res.json({ message: `Delete attribute ${id}` });
});

exports.attribute = onRequest(app);
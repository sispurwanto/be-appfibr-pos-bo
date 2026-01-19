const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Produk
app.get('/', (req, res) => {
  logger.info("Get all produk");
  // TODO: Implement get all produk logic
  res.json({ message: "Get all produk" });
});

app.get('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Get produk by id: ${id}`);
  // TODO: Implement get produk by id logic
  res.json({ message: `Get produk ${id}` });
});

app.post('/', (req, res) => {
  logger.info("Create new produk");
  // TODO: Implement create produk logic
  res.json({ message: "Create produk" });
});

app.put('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Update produk: ${id}`);
  // TODO: Implement update produk logic
  res.json({ message: `Update produk ${id}` });
});

app.delete('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Delete produk: ${id}`);
  // TODO: Implement delete produk logic
  res.json({ message: `Delete produk ${id}` });
});

exports.produk = onRequest(app);
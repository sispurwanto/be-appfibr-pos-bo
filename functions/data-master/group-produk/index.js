const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Group Produk
app.get('/', (req, res) => {
  logger.info("Get all group produk");
  // TODO: Implement get all group produk logic
  res.json({ message: "Get all group produk" });
});

app.get('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Get group produk by id: ${id}`);
  // TODO: Implement get group produk by id logic
  res.json({ message: `Get group produk ${id}` });
});

app.post('/', (req, res) => {
  logger.info("Create new group produk");
  // TODO: Implement create group produk logic
  res.json({ message: "Create group produk" });
});

app.put('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Update group produk: ${id}`);
  // TODO: Implement update group produk logic
  res.json({ message: `Update group produk ${id}` });
});

app.delete('/:id', (req, res) => {
  const { id } = req.params;
  logger.info(`Delete group produk: ${id}`);
  // TODO: Implement delete group produk logic
  res.json({ message: `Delete group produk ${id}` });
});

exports.groupProduk = onRequest(app);
const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Stok Masuk
app.get('/', (req, res) => {
  logger.info("Get all stok masuk");
  // TODO: Implement get all stok masuk logic
  res.json({ message: "Get all stok masuk" });
});

app.post('/', (req, res) => {
  logger.info("Create new stok masuk");
  // TODO: Implement create stok masuk logic
  res.json({ message: "Create stok masuk" });
});

exports.stokMasuk = onRequest(app);
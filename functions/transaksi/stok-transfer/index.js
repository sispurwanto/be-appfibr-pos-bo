const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Stok Transfer
app.get('/', (req, res) => {
  logger.info("Get all stok transfer");
  // TODO: Implement get all stok transfer logic
  res.json({ message: "Get all stok transfer" });
});

app.post('/', (req, res) => {
  logger.info("Create new stok transfer");
  // TODO: Implement create stok transfer logic
  res.json({ message: "Create stok transfer" });
});

exports.stokTransfer = onRequest(app);
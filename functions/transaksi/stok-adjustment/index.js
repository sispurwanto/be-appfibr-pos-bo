const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Stok Adjustment
app.get('/', (req, res) => {
  logger.info("Get all stok adjustment");
  // TODO: Implement get all stok adjustment logic
  res.json({ message: "Get all stok adjustment" });
});

app.post('/', (req, res) => {
  logger.info("Create new stok adjustment");
  // TODO: Implement create stok adjustment logic
  res.json({ message: "Create stok adjustment" });
});

exports.stokAdjustment = onRequest(app);
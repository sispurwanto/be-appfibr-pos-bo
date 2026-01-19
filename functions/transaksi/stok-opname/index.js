const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Stok Opname
app.get('/', (req, res) => {
  logger.info("Get all stok opname");
  // TODO: Implement get all stok opname logic
  res.json({ message: "Get all stok opname" });
});

app.post('/', (req, res) => {
  logger.info("Create new stok opname");
  // TODO: Implement create stok opname logic
  res.json({ message: "Create stok opname" });
});

exports.stokOpname = onRequest(app);
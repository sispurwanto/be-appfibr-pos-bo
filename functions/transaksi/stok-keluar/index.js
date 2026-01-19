const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Stok Keluar
app.get('/', (req, res) => {
  logger.info("Get all stok keluar");
  // TODO: Implement get all stok keluar logic
  res.json({ message: "Get all stok keluar" });
});

app.post('/', (req, res) => {
  logger.info("Create new stok keluar");
  // TODO: Implement create stok keluar logic
  res.json({ message: "Create stok keluar" });
});

exports.stokKeluar = onRequest(app);
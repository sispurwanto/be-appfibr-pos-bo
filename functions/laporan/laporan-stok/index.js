const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Laporan Stok
app.get('/', (req, res) => {
  logger.info("Get laporan stok");
  // TODO: Implement get laporan stok logic
  res.json({ message: "Get laporan stok" });
});

exports.laporanStok = onRequest(app);
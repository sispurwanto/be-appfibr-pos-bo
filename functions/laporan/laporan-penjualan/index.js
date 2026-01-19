const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Laporan Penjualan
app.get('/', (req, res) => {
  logger.info("Get laporan penjualan");
  // TODO: Implement get laporan penjualan logic
  res.json({ message: "Get laporan penjualan" });
});

exports.laporanPenjualan = onRequest(app);
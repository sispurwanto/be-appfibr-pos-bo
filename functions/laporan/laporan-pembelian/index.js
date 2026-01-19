const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Laporan Pembelian
app.get('/', (req, res) => {
  logger.info("Get laporan pembelian");
  // TODO: Implement get laporan pembelian logic
  res.json({ message: "Get laporan pembelian" });
});

exports.laporanPembelian = onRequest(app);
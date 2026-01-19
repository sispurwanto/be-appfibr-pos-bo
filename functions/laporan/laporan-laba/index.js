const express = require('express');
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

const app = express();
app.use(express.json());

// Routes for Laporan Laba
app.get('/', (req, res) => {
  logger.info("Get laporan laba");
  // TODO: Implement get laporan laba logic
  res.json({ message: "Get laporan laba" });
});

exports.laporanLaba = onRequest(app);
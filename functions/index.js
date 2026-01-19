const admin = require("firebase-admin");
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

admin.initializeApp();

// Import modules
const auth = require("./auth");
const dashboard = require("./dashboard");
// const dataMaster = require("./data-master");
const kategori = require("./data-master/kategori");
const groupProduk = require("./data-master/group-produk");
const merk = require("./data-master/merk");
const attribute = require("./data-master/attribute");
const channel = require("./data-master/channel");
const produk = require("./data-master/produk");
const gerai = require("./data-master/gerai");
const pelanggan = require("./data-master/pelanggan");
const pemasok = require("./data-master/pemasok");
const kasir = require("./data-master/kasir");
const po = require("./transaksi/po");
const stokMasuk = require("./transaksi/stok-masuk");
const stokKeluar = require("./transaksi/stok-keluar");
const stokTransfer = require("./transaksi/stok-transfer");
const stokOpname = require("./transaksi/stok-opname");
const stokAdjustment = require("./transaksi/stok-adjustment");

// Export all functions from modules
exports.login = auth.login;
exports.register = auth.register;
exports.getProjects = dashboard.getProjects;

// Data Master exports
exports.kategori = kategori.kategori;
exports.groupProduk = groupProduk.groupProduk;
exports.merk = merk.merk;
exports.attribute = attribute.attribute;
exports.channel = channel.channel;
exports.produk = produk.produk;
exports.gerai = gerai.gerai;
exports.pelanggan = pelanggan.pelanggan;
exports.pemasok = pemasok.pemasok;
exports.kasir = kasir.kasir;

// Transaksi exports
exports.po = po.po;
exports.stokMasuk = stokMasuk.stokMasuk;
exports.stokKeluar = stokKeluar.stokKeluar;
exports.stokTransfer = stokTransfer.stokTransfer;
exports.stokOpname = stokOpname.stokOpname;
exports.stokAdjustment = stokAdjustment.stokAdjustment;

// Laporan exports
const laporanStok = require("./laporan/laporan-stok");
const laporanPembelian = require("./laporan/laporan-pembelian");
const laporanPenjualan = require("./laporan/laporan-penjualan");
const laporanLaba = require("./laporan/laporan-laba");

exports.laporanStok = laporanStok.laporanStok;
exports.laporanPembelian = laporanPembelian.laporanPembelian;
exports.laporanPenjualan = laporanPenjualan.laporanPenjualan;
exports.laporanLaba = laporanLaba.laporanLaba;

// Create and deploy your first functions
// https://firebase.google.com/docs/functions/get-started

// exports.helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });

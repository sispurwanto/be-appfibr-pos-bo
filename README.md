# POS Backoffice Backend

Backend untuk aplikasi POS Backoffice menggunakan Firebase Cloud Functions dengan Node.js dan Express.

## Struktur Modul

Setiap modul dikelompokkan per child service menggunakan Express:

- **auth**: Autentikasi (login, register via email dan password)
- **dashboard**: Dashboard menampilkan semua aplikasi POS milik user, menggunakan 2 Firebase project (project_auth dan project_data)
- **data-master**: 
  - kategori
  - group-produk
  - merk
  - attribute
  - channel
  - produk
  - gerai
  - pelanggan
  - pemasok
  - kasir
- **transaksi**: 
  - PO
  - stok-masuk
  - stok-keluar
  - stok-transfer
  - stok-opname
  - stok-adjustment
- **laporan**: 
  - laporan-stok
  - laporan-pembelian
  - laporan-penjualan
  - laporan-laba

Setiap child service memiliki folder sendiri dengan Express router dan diekspor sebagai Firebase Function.
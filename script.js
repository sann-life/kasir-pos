let totalPenjualan =
    Number(localStorage.getItem("totalPenjualan")) || 0;

let totalTransaksi =
    Number(localStorage.getItem("totalTransaksi")) || 0;

let totalProduk =
    Number(localStorage.getItem("totalProduk")) || 0;

document.getElementById("penjualan").textContent =
    "Rp " + totalPenjualan.toLocaleString("id-ID");

document.getElementById("transaksi").textContent =
    totalTransaksi;

document.getElementById("produk").textContent =
    totalProduk;
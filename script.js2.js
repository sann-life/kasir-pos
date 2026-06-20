const produk = {

    "8991002100010": {
        nama: "Indomie Goreng",
        harga: 3500
    },

    "8996001300014": {
        nama: "Aqua 600ml",
        harga: 3000
    },

    "8998866200013": {
        nama: "Teh Botol",
        harga: 5000
    }

};

let keranjang = {};

let total = 0;

function tampilkanKeranjang() {

    const tbody =
        document.getElementById("keranjang");

    tbody.innerHTML = "";

    total = 0;

    for (let kode in keranjang) {

        let item = keranjang[kode];

        let subtotal =
            item.harga * item.jumlah;

        total += subtotal;

        tbody.innerHTML += `

        <tr>

            <td>${item.nama}</td>

            <td>
            Rp ${item.harga}
            </td>

            <td>
            ${item.jumlah}
            </td>

            <td>
            Rp ${subtotal}
            </td>

        </tr>

        `;
    }

    document
    .getElementById("total")
    .textContent =
    total.toLocaleString("id-ID");

}

document
.getElementById("tambahBtn")
.addEventListener("click", function(){

    let barcode =
    document
    .getElementById("barcodeInput")
    .value;

    if (!(barcode in produk)) {

        alert(
        "Produk tidak ditemukan");

        return;

    }

    if (barcode in keranjang) {

        keranjang[barcode]
        .jumlah++;

    }

    else {

        keranjang[barcode] = {

            nama:
            produk[barcode].nama,

            harga:
            produk[barcode].harga,

            jumlah:1

        };

    }

    tampilkanKeranjang();

});

document
.getElementById("bayarBtn")
.addEventListener("click", function(){

    if (total === 0) {

        alert(
        "Keranjang kosong");

        return;

    }

    let totalPenjualan =
    Number(
    localStorage.getItem(
    "totalPenjualan")) || 0;

    let totalTransaksi =
    Number(
    localStorage.getItem(
    "totalTransaksi")) || 0;

    let totalProduk =
    Number(
    localStorage.getItem(
    "totalProduk")) || 0;

    totalPenjualan += total;

    totalTransaksi++;

    for (let kode in keranjang) {

        totalProduk +=
        keranjang[kode]
        .jumlah;

    }

    localStorage.setItem(
    "totalPenjualan",
    totalPenjualan);

    localStorage.setItem(
    "totalTransaksi",
    totalTransaksi);

    localStorage.setItem(
    "totalProduk",
    totalProduk);

    alert(
    "Pembayaran berhasil");

    keranjang = {};

    tampilkanKeranjang();

});


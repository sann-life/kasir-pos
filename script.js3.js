let produk = JSON.parse(
localStorage.getItem("produk")
) || {

let produk = JSON.parse(
localStorage.getItem("produk")
) || {};
    
};

function simpanProduk() {

localStorage.setItem(
"produk",
JSON.stringify(produk)
);

}

function tampilkanProduk() {

let tbody =
document.getElementById(
"daftarProduk"
);

tbody.innerHTML = "";

for (let barcode in produk) {

tbody.innerHTML += `

<tr>

<td>${barcode}</td>

<td>${produk[barcode].nama}</td>

<td>
Rp ${produk[barcode].harga}
</td>

<td>

<button
onclick="hapusProduk('${barcode}')">

Hapus

</button>

</td>

</tr>

`;

}

}

document
.getElementById("tambahProduk")
.addEventListener(
"click",
function () {

let barcode =
document.getElementById(
"barcode"
).value;

let nama =
document.getElementById(
"nama"
).value;

let harga =
Number(
document.getElementById(
"harga"
).value
);

if (
barcode === "" ||
nama === "" ||
harga <= 0
) {

alert(
"Lengkapi data produk"
);

return;

}

produk[barcode] = {

nama: nama,

harga: harga

};

simpanProduk();

tampilkanProduk();

document.getElementById(
"barcode"
).value = "";

document.getElementById(
"nama"
).value = "";

document.getElementById(
"harga"
).value = "";

}
);

function hapusProduk(barcode) {

if (
confirm(
"Hapus produk ini?"
)
) {

delete produk[barcode];

simpanProduk();

tampilkanProduk();

}

}

tampilkanProduk();
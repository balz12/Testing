<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Toko Online</title>
<style>
body {
    font-family: Arial, sans-serif;
    margin: 0;
    background: #f2f2f2;
}
header {
    background: #111;
    color: white;
    text-align: center;
    padding: 15px;
    font-size: 20px;
}
.container {
    max-width: 900px;
    margin: auto;
    padding: 20px;
}
.card {
    background: white;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    margin-bottom: 20px;
}
.product {
    display: flex;
    gap: 20px;
    align-items: center;
}
.product img {
    width: 200px;
    border-radius: 10px;
}
.price {
    color: green;
    font-size: 22px;
    font-weight: bold;
}
input, select {
    width: 100%;
    padding: 10px;
    margin: 8px 0;
    border-radius: 5px;
    border: 1px solid #ccc;
}
button {
    background: #111;
    color: white;
    padding: 12px;
    border: none;
    width: 100%;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
}
button:hover { background: #333; }
.hidden { display: none; }
</style>
</head>
<body>

<header>🛍️ TOKO ONLINE</header>

<div class="container">

<div class="card product">
    <img src="https://via.placeholder.com/200" alt="Produk">
    <div>
        <h2>Hoodie Premium</h2>
        <p>Hoodie nyaman, stylish, cocok buat harian 🔥</p>
        <div class="price">Rp 150.000</div>

        <label>Jumlah:</label>
        <input type="number" id="qty" value="1" min="1" onchange="updateTotal()">

        <h3>Total: Rp <span id="total">150000</span></h3>

        <button onclick="showCheckout()">Beli Sekarang</button>
    </div>
</div>

<div id="checkout" class="card hidden">
    <h2>Checkout 🧾</h2>
    <input type="text" id="nama" placeholder="Nama Lengkap">
    <input type="text" id="alamat" placeholder="Alamat">
    <input type="tel" id="hp" placeholder="No HP">

    <label>Metode Pembayaran</label>
    <select id="payment">
        <option>Transfer Bank</option>
        <option>E-Wallet</option>
        <option>COD</option>
    </select>

    <button onclick="kirimWA()">Bayar & Kirim Pesanan</button>
</div>

</div>

<script>
let harga = 150000;

function updateTotal() {
    let qty = document.getElementById("qty").value;
    document.getElementById("total").innerText = harga * qty;
}

function showCheckout() {
    document.getElementById("checkout").classList.remove("hidden");
    window.scrollTo(0, document.body.scrollHeight);
}

function kirimWA() {
    let nama = document.getElementById("nama").value;
    let alamat = document.getElementById("alamat").value;
    let hp = document.getElementById("hp").value;
    let qty = document.getElementById("qty").value;
    let total = harga * qty;
    let payment = document.getElementById("payment").value;

    if(nama=="" || alamat=="" || hp==""){
        alert("Isi data dulu ya!");
        return;
    }

    let pesan = `Halo, saya mau order:%0A
Produk: Hoodie Premium%0A
Jumlah: ${qty}%0A
Total: Rp ${total}%0A
Metode Bayar: ${payment}%0A
Nama: ${nama}%0A
Alamat: ${alamat}%0A
No HP: ${hp}`;

    let noWA = "6281234567890"; // GANTI DENGAN NOMOR KAMU

    window.open(`https://wa.me/${noWA}?text=${pesan}`, "_blank");
}
</script>

</body>
</html>

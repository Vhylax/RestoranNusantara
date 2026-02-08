// ================= DATABASE MENU =================
const menuData = [
  // MAKANAN
  {nama:"Nasi Goreng Spesial", harga:25000, kategori:"makanan", img:"https://drive.google.com/thumbnail?id=1N0GE4g6OiF3TUX6FIgv6E96GznL_Fz4R"},
  {nama:"Ayam Bakar Madu", harga:30000, kategori:"makanan", img:"https://drive.google.com/thumbnail?id=10cdkLB-VfglOQm63UwUULA19LTKMimHE"},
  {nama:"Ayam Geprek Keju", harga:28000, kategori:"makanan", img:"https://drive.google.com/thumbnail?id=1mHkks4ljwy2HvPRlxKNjFd-4lEktfyiJ"},
  {nama:"Mie Goreng Jawa", harga:23000, kategori:"makanan", img:"https://drive.google.com/thumbnail?id=1Sm5S1UYHgiMAkR9_GAVmFfdjAOUtvQYP"},
  {nama:"Sate Ayam", harga:27000, kategori:"makanan", img:"https://drive.google.com/thumbnail?id=14258cfJn0RVM_5fW4Z-h69RHh8QBviPH"},
  {nama:"Bakso Spesial", harga:20000, kategori:"makanan", img:"https://drive.google.com/thumbnail?id=1wIXs14rYK0JIsnQroFg2k_IouZMILHMt"},

  // MINUMAN
  {nama:"Es Teh Manis", harga:5000, kategori:"minuman", img:"https://drive.google.com/thumbnail?id=1lX38ImRz5oK8d2_aunOOZuVBjdiP-QBS"},
  {nama:"Es Jeruk", harga:7000, kategori:"minuman", img:"https://drive.google.com/thumbnail?id=1_V_dzVoW1Rp76XHYIk54OjPIcZ2MdR9Y"},
  {nama:"Teh Hangat", harga:4000, kategori:"minuman", img:"https://drive.google.com/thumbnail?id=1D_NSxztysINB-NvEqAeZiWlAlNJQa45O"},
  {nama:"Kopi Hitam", harga:12000, kategori:"minuman", img:"https://drive.google.com/thumbnail?id=1IufNi9ZNS7DAgEnw4ABVX40v8p0QAwX_"},
  {nama:"Kopi Susu", harga:15000, kategori:"minuman", img:"https://drive.google.com/thumbnail?id=1hDZ1W2sfAWbOxExBg2wxRSvJSmQbaeeq"},
  {nama:"Jus Alpukat", harga:16000, kategori:"minuman", img:"https://drive.google.com/thumbnail?id=1sG2zkFspaMl-VWLpLAkObKVwmjirR4NP"},
  {nama:"Jus Mangga", harga:15000, kategori:"minuman", img:"https://drive.google.com/thumbnail?id=1LjfF7tsUboR5-o8UmATARzKWgMORKxD9"},

  // DESSERT
  {nama:"Pisang Goreng Keju", harga:18000, kategori:"dessert", img:"https://drive.google.com/thumbnail?id=1o443qTNJZ0RIcXGfJg7QnW71ZicyiEN4"},
  {nama:"Pudding Coklat", harga:15000, kategori:"dessert", img:"https://drive.google.com/thumbnail?id=1Bm8YcJwu2FB2Di8ypUOaX9w-MiHkiVIG"},
  {nama:"Es Krim Vanilla", harga:14000, kategori:"dessert", img:"https://drive.google.com/thumbnail?id=1L_hMKl0dma04RalfqzAf3BRnthJMuuge"},
  {nama:"Brownies Coklat", harga:18000, kategori:"dessert", img:"https://drive.google.com/thumbnail?id=1u7n8Xhhem4-yT-Lp-vjLTMYPN45fXnZM"},
  {nama:"Cheesecake", harga:22000, kategori:"dessert", img:"https://drive.google.com/thumbnail?id=1BTtcGylKBa54NmS16Qfkcyxzm8z9F2Q4"}
];

// ================= TRACKING PESANAN =================
let pesananDipilih = {};

// ================= DETECT HALAMAN =================
const currentPage = window.location.pathname;
const isReservasi = currentPage.includes("reservasi.html");

// ================= LOAD MENU =================
if(isReservasi) {
  // di halaman reservasi - menu bisa diklik
  loadMenuReservasi();
} else {
  // di halaman index - menu hanya preview
  loadMenuPreview();
}

// ================= LOAD MENU PREVIEW (INDEX) =================
function loadMenuPreview() {
  menuData.forEach((m) => {
    const div = document.getElementById(m.kategori);
    if(div){
      const card = document.createElement("div");
      card.className = "menu-card";
      card.innerHTML = `
        <img src="${m.img}" alt="${m.nama}">
        <div>
          <h4>${m.nama}</h4>
          <p>Rp ${m.harga.toLocaleString("id-ID")}</p>
        </div>
      `;
      div.appendChild(card);
    }
  });
}

// ================= LOAD MENU RESERVASI (CLICKABLE) =================
function loadMenuReservasi() {
  menuData.forEach((m, i) => {
    const div = document.getElementById(m.kategori);
    if(div){
      const card = document.createElement("div");
      card.className = "menu-card menu-clickable";
      card.dataset.index = i;
      card.innerHTML = `
        <img src="${m.img}" alt="${m.nama}">
        <div>
          <h4>${m.nama}</h4>
          <p>Rp ${m.harga.toLocaleString("id-ID")}</p>
          <div class="menu-counter">-</div>
          <div class="menu-controls">
            <button class="btn-kurang">-</button>
            <button class="btn-tambah">+</button>
          </div>
        </div>
      `;
      
      // tombol tambah
      const btnTambah = card.querySelector(".btn-tambah");
      btnTambah.addEventListener("click", (e) => {
        e.stopPropagation();
        
        if(pesananDipilih[i]) {
          pesananDipilih[i]++;
        } else {
          pesananDipilih[i] = 1;
        }
        
        updateCounter(card, m, i);
      });
      
      // tombol kurangi
      const btnKurang = card.querySelector(".btn-kurang");
      btnKurang.addEventListener("click", (e) => {
        e.stopPropagation();
        
        if(pesananDipilih[i] && pesananDipilih[i] > 0) {
          pesananDipilih[i]--;
          
          if(pesananDipilih[i] === 0) {
            card.classList.remove("selected");
            delete pesananDipilih[i];
          }
          
          updateCounter(card, m, i);
        }
      });
      
      function updateCounter(card, menu, index) {
        const counter = card.querySelector(".menu-counter");
        if(pesananDipilih[index] > 0) {
          const totalHargaItem = menu.harga * pesananDipilih[index];
          counter.textContent = `${pesananDipilih[index]}x - Rp ${totalHargaItem.toLocaleString("id-ID")}`;
          card.classList.add("selected");
        } else {
          counter.textContent = "-";
        }
      }
      
      div.appendChild(card);
    }
  });
}

// ================= SUBMIT RESERVASI =================
const form = document.getElementById("reservasiForm");
if(form){
form.addEventListener("submit", e=>{
  e.preventDefault();

  let pesanan = [];
  let total = 0;

  // gunakan data dari pesananDipilih
  for(let i in pesananDipilih) {
    if(pesananDipilih[i] > 0) {
      const item = menuData[i];
      for(let j = 0; j < pesananDipilih[i]; j++) {
        pesanan.push(item);
      }
      total += item.harga * pesananDipilih[i];
    }
  }

  const nama = document.getElementById("nama").value;
  const kontak = document.getElementById("kontak").value;
  const tanggal = document.getElementById("tanggal").value;
  const jam = document.getElementById("jam").value;
  const orang = document.getElementById("orang").value;
  const waktu = new Date().toLocaleString("id-ID",{timeZone:"Asia/Jakarta"});

  const finalData = {
    nama,
    kontak,
    tanggal,
    jam,
    orang,
    pesanan,
    total,
    status: "Pending",
    waktu
  };

  // simpan ke localStorage (admin)
  let db = JSON.parse(localStorage.getItem("reservasi")) || [];
  db.push(finalData);
  localStorage.setItem("reservasi", JSON.stringify(db));

  // ================= FORMAT WHATSAPP =================
  let pesanWA = `📦 *RESERVASI BARU RESTORAN*

Nama: ${nama}
Kontak: ${kontak}
Tanggal: ${tanggal}
Jam: ${jam}
Jumlah Orang: ${orang}

🍽️ *Pesanan:*`;

  if(pesanan.length > 0) {
    // hitung pesanan per item
    let pesananCount = {};
    pesanan.forEach(p => {
      const key = p.nama;
      if(!pesananCount[key]) {
        pesananCount[key] = {nama: p.nama, harga: p.harga, qty: 0};
      }
      pesananCount[key].qty++;
    });

    // tampilkan dengan format qty
    for(let key in pesananCount) {
      const item = pesananCount[key];
      pesanWA += `\n- ${item.qty} ${item.nama} (Rp ${(item.harga * item.qty).toLocaleString("id-ID")})`;
    }

    pesanWA += `

💰 *Total:* Rp ${total.toLocaleString("id-ID")}`;
  } else {
    pesanWA += `\n(Tanpa menu)`;
  }

  pesanWA += `
🕒 *Waktu:* ${waktu}`;

  // kirim WA
  window.open(
    `https://wa.me/6281223282739?text=${encodeURIComponent(pesanWA)}`,
    "_blank"
  );

  // ke halaman konfirmasi
  window.location.href = "konfirmasi.html";
});
}

// ================= TAMPIL MODAL KONFIRMASI =================
function tampilKonfirmasi() {
  const data = window.dataReservasi;
  const detail = document.getElementById("detailPesanan");
  
  let html = `
    <p><b>Nama:</b> ${data.nama}</p>
    <p><b>Kontak:</b> ${data.kontak}</p>
    <p><b>Tanggal:</b> ${data.tanggal}</p>
    <p><b>Jam:</b> ${data.jam}</p>
    <p><b>Jumlah Orang:</b> ${data.orang}</p>
    <hr>
    <h4>🍽️ Pesanan:</h4>
  `;

  // hitung pesanan per item
  let pesananCount = {};
  data.pesanan.forEach(p => {
    const key = p.nama;
    if(!pesananCount[key]) {
      pesananCount[key] = {nama: p.nama, harga: p.harga, qty: 0};
    }
    pesananCount[key].qty++;
  });

  for(let key in pesananCount) {
    const item = pesananCount[key];
    html += `<p>• ${item.nama} × ${item.qty} = Rp ${(item.harga * item.qty).toLocaleString("id-ID")}</p>`;
  }

  detail.innerHTML = html;
  document.getElementById("totalHarga").textContent = `Rp ${data.total.toLocaleString("id-ID")}`;
  document.getElementById("modalKonfirmasi").classList.remove("hidden");
}

// ================= SUBMIT RESERVASI FINAL =================
function submitReservasi() {
  const data = window.dataReservasi;
  
  const finalData = {
    ...data,
    status: "Pending",
    waktu: new Date().toLocaleString("id-ID",{timeZone:"Asia/Jakarta"})
  };

  // simpan ke localStorage (admin)
  let db = JSON.parse(localStorage.getItem("reservasi")) || [];
  db.push(finalData);
  localStorage.setItem("reservasi", JSON.stringify(db));

  // ================= FORMAT WHATSAPP =================
  let pesanWA = `📦 *RESERVASI BARU RESTORAN*

Nama: ${finalData.nama}
Kontak: ${finalData.kontak}
Tanggal: ${finalData.tanggal}
Jam: ${finalData.jam}
Jumlah Orang: ${finalData.orang}

🍽️ *Pesanan:*`;

  finalData.pesanan.forEach(p=>{
    pesanWA += `\n- ${p.nama} (Rp ${p.harga.toLocaleString("id-ID")})`;
  });

  pesanWA += `

💰 *Total:* Rp ${finalData.total.toLocaleString("id-ID")}
🕒 *Waktu:* ${finalData.waktu}`;

  // kirim WA
  window.open(
    `https://wa.me/6281223282739?text=${encodeURIComponent(pesanWA)}`,
    "_blank"
  );

  // ke halaman konfirmasi
  window.location.href = "konfirmasi.html";
}

// ================= BATAL KONFIRMASI =================
function batalKonfirmasi() {
  document.getElementById("modalKonfirmasi").classList.add("hidden");
}

// ================= KONFIRMASI =================
const hasil = document.getElementById("hasil");
if(hasil){
  const db = JSON.parse(localStorage.getItem("reservasi")) || [];
  const data = db.slice(-1)[0];

  if(data){
    hasil.innerHTML = `
      <h3>Terima Kasih Telah Melakukan Reservasi!</h3>
      <p>Kami akan segera memproses pesanan Anda dan menghubungi Anda untuk konfirmasi lebih lanjut.</p>
      <p><b>Nama:</b> ${data.nama}</p>
      <p><b>Total:</b> Rp ${data.total.toLocaleString("id-ID")}</p>
      <p><b>Status:</b> ${data.status}</p>
      <p><b>Waktu:</b> ${data.waktu}</p>`;
  }
}

// ================= ADMIN LOGIN =================
function loginAdmin() {
  const username = document.getElementById("user").value;
  const password = document.getElementById("pass").value;

  if (username === "Maudy" && password === "Admin1234") {
    document.getElementById("loginAdmin").style.display = "none";
    document.getElementById("panelAdmin").style.display = "block";
    tampilAdmin();
  } else {
    alert("❌ Username atau Password salah!");
  }
}

function tampilAdmin() {
  const data = JSON.parse(localStorage.getItem("reservasi")) || [];
  const div = document.getElementById("dataReservasi");
  div.innerHTML = "";

  if (data.length === 0) {
    div.innerHTML = "<p>Belum ada reservasi.</p>";
    return;
  }

  data.forEach(d => {
    div.innerHTML += `
      <div style="background:white;color:black;padding:10px;margin:10px 0;border-radius:6px">
        <b>${d.nama}</b><br>
        Status: ${d.status}<br>
        Total: Rp ${d.total.toLocaleString("id-ID")}<br>
        Waktu: ${d.waktu}
      </div>
    `;
  });
}
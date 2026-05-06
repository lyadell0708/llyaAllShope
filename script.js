// Konfigurasi Admin
const adminNumber = "6285714809634";

// Database Produk
const products = [
    { 
        id: 1, 
        name: "Netflix Premium 4K", 
        price: "Rp 15.000", 
        desc: "Akun Shared/Private, Durasi 30 Hari, Kualitas Ultra HD.", 
        img: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=400" 
    },
    { 
        id: 2, 
        name: "YouTube Premium", 
        price: "Rp 10.000", 
        desc: "Bebas iklan, Background Play, Download offline resmi.", 
        img: "https://images.unsplash.com/photo-1611162617263-4ec3060a058e?q=80&w=400" 
    },
    { 
        id: 3, 
        name: "Spotify Individual", 
        price: "Rp 45.000", 
        desc: "Akun Sendiri, Durasi 1 Tahun, No Iklan, Kualitas Tinggi.", 
        img: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=400" 
    },
    { 
        id: 4, 
        name: "Canva Pro Invite", 
        price: "Rp 25.000", 
        desc: "Akses semua aset premium & penghapus background.", 
        img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=400" 
    }
];

// Navigasi
function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Menampilkan Produk
function renderProducts() {
    const container = document.getElementById('product-list');
    container.innerHTML = products.map(p => `
        <div class="card">
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p class="price">${p.price}</p>
            <p style="color: #64748b; font-size: 0.9rem; margin-bottom: 20px;">${p.desc}</p>
            <button class="btn-primary" style="width: 100%" onclick="buyNow('${p.name}')">
                <i class="fa-solid fa-cart-shopping"></i> Beli Sekarang
            </button>
        </div>
    `).join('');
}

// Logika Pembelian (WhatsApp)
function buyNow(productName) {
    const text = encodeURIComponent(`Halo Admin IlyaAllShope, saya tertarik untuk membeli produk digital: *${productName}*. Mohon info cara pembayarannya.`);
    window.open(`https://wa.me/${adminNumber}?text=${text}`, '_blank');
}

// Logika Login
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email-input').value;
    
    document.getElementById('login-btn').classList.add('hidden');
    document.getElementById('user-info').classList.remove('hidden');
    document.getElementById('user-email').innerText = email;
    
    alert(`Selamat datang di IlyaAllShope, ${email}!`);
    showPage('home');
}

// Logika Logout
function logout() {
    if(confirm('Apakah Anda ingin keluar?')) {
        document.getElementById('login-btn').classList.remove('hidden');
        document.getElementById('user-info').classList.add('hidden');
        showPage('home');
    }
}

// Jalankan saat load
window.onload = renderProducts;

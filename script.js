// ==============================
// Quote Bucin Data
// ==============================
const quotes = [
    "Aku bukan punya mata, tapi punya VIEW yang melihat kamu setiap hari! 👀💕",
    "Kalau boleh jadi hormon, aku mau jadi hormon KORTISOL yang selalu ada di saat-saat STRESS kamu! 😘",
    "Kamu tau bedanya kamu sama uang? Uang bisa dicari, tapi kamu GAK BISA digantikan! 💰💕",
    "Aku punya tiga pilihan: makan, tidur, atau mikirin kamu. Pertanyaan: kapan tiga-tiganya bisa jadi satu? 🤔💕",
    "Kalau dunia itu segini luas, kenapa hati kamu segituu sempit sampai cuma ada aku? 😍",
    "Aku bukan photographer, tapi aku bisa mati-matian agar kita bisa jadi satu FRAME forever! 📸💕",
    "Aku harap kamu jadi like post IG, biar aku bisa stalk kamu SEHARI-HARI tanpa cape! 😆📸",
    "Aku bukan developer web, tapi aku bisa membuat website dihatiku yang selalu menampilkan wajahmu! 💻💕",
    "Aku kalau jadi wifi, aku akan selalu TERHUBUNG dengan kamu tanpa batas! 📶💕",
    "Kamu seperti gravity - tanpa kamu, aku nggak bisa berdiri dengan tegak! 🍎💕",
    "Aku saranin kamu jadi kepala sekolah, biar aku jadi murid yang selalu CHATTING sama kamu! 🏫💕",
    "Kalo jadi bintang, aku mau jadi bintang jatuh agar bisa NYUNGSAFAST ke pelukanmu! ⭐💕",
    "Aku punya satu tujuan: mencapainya HATI kamu. Apakah kamu jadi boss-nya? 🎯💕",
    "Dua hal yang nggak bisa aku jelasin: 1) Matematika. 2) Gimana caranya mikirin kamu terus tanpa berhenti! 🧠💕",
    "Kalau chat kamu dibales, itu seperti menemukan uang di saku celana - kebahagiaan sederhana! 💬💕"
];

// ==============================
// Garing Messages
// ==============================
const garingMessages = [
    { score: 100, msg: "MALU BANGET! Auto rejected sama doi! 😂💔" },
    { score: 85, msg: "Dijual aja garingnya, malah jadi bahan tertawaan! 😂😅" },
    { score: 70, msg: "Cowok/cowok lain pada kabur, eh masih semangat! 💪😂" },
    { score: 50, msg: "Lumayanlah, masih ada harapan buat naik jadi story! 😁" },
    { score: 30, msg: "Lumayan garing, tapi santai aja yang penting halal! 😂👍" },
    { score: 10, msg: "Wah ada harapan, garing-mu masih aman terkendali! 😎" }
];

// ==============================
// Create Animated Hearts
// ==============================
function createHearts() {
    const container = document.getElementById('heartsContainer');
    const hearts = ['💕', '💗', '💖', '💘', '❤️', '💓', '💝'];
    
    for (let i = 0; i < 25; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 10 + 's';
        heart.style.animationDuration = (Math.random() * 5 + 10) + 's';
        heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
        container.appendChild(heart);
    }
}

// ==============================
// Calculator Jodoh
// ==============================
function hitungJodoh() {
    const name1 = document.getElementById('name1').value.trim();
    const name2 = document.getElementById('name2').value.trim();
    
    if (!name1 || !name2) {
        alert('Masukkan nama kalian berdua dulu dong! 😅');
        return;
    }

    const resultDiv = document.getElementById('resultJodoh');
    const scoreEl = document.getElementById('
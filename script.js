/* ============================================================
   ✎ EDIT SEMUA DI SINI — konfigurasi ucapan ulang tahunmu
   ============================================================ */
const CONFIG = {
  // Nama panggilan untuk pacarmu & tanda tangan pengirim
  namaPanggilan: "Sayangku",
  namaPengirim:  "Aku",

  // Tanggal ulang tahunnya (bulan: 1-12). Halaman akan terkunci
  // sampai tanggal & jam ini tiba (mengikuti waktu perangkat pengunjung).
  ulangTahun: { bulan: 7, tanggal: 3, jam: 0, menit: 1 },

  // Isi surat cinta di layar "Happy Birthday" (boleh banyak baris)
  suratCinta:
`Happy birthday sayangkuu ♥

Selamat ulang tahun ya cintaa! Hari ini hari yang spesial banget karena hari ini adalah hari lahir orang yang paling berarti di hidupku.

Terima kasih udah selalu ada, udah bikin hari-hariku lebih bahagia, dan udah menjadi alasan aku tersenyum setiap hari. Aku bersyukur banget bisa kenal dan sayang sampai sekarang.

Di umur yang baru ini, aku cuma mau doain kamu selalu sehat, bahagia, dan semua impianmu perlahan jadi kenyataan.`,

  // Ucapan singkat di layar "Birthday Wishes"
  ucapanUlangTahun:
`I wish you happiness, good health, success, and endless blessings in this new chapter of your life. May all your dreams come true, your days be filled with joy, and your heart always find peace. Thank you for being such a wonderful part of my life. Stay happy, stay healthy, and keep shining. I love you always.`,

  // 8 foto kenangan untuk galeri "Our Memories" (dan 5 dipakai untuk polaroid)
  foto: [
    "foto/1.jpg","foto/2.jpg","foto/3.jpg","foto/4.jpg",
    "foto/5.jpg","foto/6.jpg","foto/7.jpg","foto/8.jpg"
  ],

  // Video ucapan pribadi (mp4). Kosongkan "" jika belum ada videonya.
  video: "video/vidio.mp4",

  // Musik latar opsional (mp3). Kosongkan "" jika tidak dipakai.
  musik: "musik/musik.mp3",

  // Baris penutup di layar terakhir
  penutup: [
    "Terima kasih sudah menjadi bagian dari hidupku.",
    "Semoga hadiah kecil ini membuat harimu makin indah."
  ],
};

/* ============================================================
   Mode uji coba: tambahkan ?dev=1 di akhir URL saat membuka file
   untuk langsung membuka gembok hitung mundur (memudahkan preview
   tanpa harus menunggu tanggal ulang tahun asli).
   ============================================================ */
const DEV_MODE = new URLSearchParams(location.search).get('dev') === '1';

/* ============================================================
   NAVIGASI ANTAR LAYAR
   ============================================================ */
const ORDER = ['countdown','gift','intro','letter','memories','video','wishes','final'];
let current = 0;

function goTo(name){
  const idx = ORDER.indexOf(name);
  if (idx === -1) return;
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  const target = document.querySelector(`[data-screen="${name}"]`);
  target.classList.add('active');
  current = idx;
  target.scrollTop = 0;
  onEnterScreen(name);
}

function onEnterScreen(name){
  if (name === 'letter')   startTyping('letter-body', CONFIG.suratCinta, document.getElementById('typing-cursor'), document.getElementById('btn-to-memories'));
  if (name === 'wishes')   startTyping('wishes-body', CONFIG.ucapanUlangTahun, null, document.getElementById('btn-to-final'));
  if (name === 'memories') buildGallery();
}

/* ============================================================
   TEKS PERSONALISASI OTOMATIS
   ============================================================ */
function applyPersonalization(){
  document.getElementById('txt-nama-title').textContent = `Hari Spesial ${CONFIG.namaPanggilan}`;
  document.getElementById('txt-your-day').innerHTML = `Hari Spesial<br><em>${CONFIG.namaPanggilan}</em>`;
  document.getElementById('txt-wishes-greet').innerHTML = `Happy Birthday, ${CONFIG.namaPanggilan} <span class="heart">♥</span>`;
  document.getElementById('final-title').textContent = `Happy Birthday, ${CONFIG.namaPanggilan}`;
  document.getElementById('txt-final-1').textContent = CONFIG.penutup[0] || '';
  document.getElementById('txt-final-2').textContent = CONFIG.penutup[1] || '';

  const sig = document.querySelector('.signature');
  if (sig) sig.innerHTML = `Selamanya milikmu, ${CONFIG.namaPengirim} <span class="heart">♥</span>`;

  // pasang sumber video
  const videoEl = document.getElementById('bday-video');
  if (videoEl && CONFIG.video){
    videoEl.querySelector('source').src = CONFIG.video;
    videoEl.load();
  }

  // pasang foto polaroid (5 pertama)
  document.querySelectorAll('.polaroid img').forEach((img,i)=>{
    setImageWithFallback(img, CONFIG.foto[i] || '');
  });
}

/* Placeholder anggun jika foto belum diganti / gagal dimuat */
function placeholderDataUri(){
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#421c3c"/><stop offset="100%" stop-color="#c9668f"/>
    </linearGradient></defs>
    <rect width="200" height="200" fill="url(#g)"/>
    <text x="100" y="112" font-size="46" text-anchor="middle" fill="#f7ede4" opacity="0.85">♥</text>
  </svg>`;
  return 'data:image/svg+xml;base64,' + btoa(svg);
}
function setImageWithFallback(imgEl, src){
  if (!src){ imgEl.src = placeholderDataUri(); return; }
  imgEl.onerror = () => { imgEl.onerror = null; imgEl.src = placeholderDataUri(); };
  imgEl.src = src;
}

function buildGallery(){
  const grid = document.getElementById('gallery-grid');
  if (grid.dataset.built) return;
  grid.dataset.built = '1';
  CONFIG.foto.forEach(src=>{
    const img = document.createElement('img');
    setImageWithFallback(img, src);
    img.alt = 'Kenangan bersama';
    grid.appendChild(img);
  });
}

/* ============================================================
   EFEK MENGETIK UNTUK SURAT / UCAPAN
   ============================================================ */
function startTyping(elId, text, cursorEl, nextBtn){
  const el = document.getElementById(elId);
  if (el.dataset.typed) return; // hanya sekali
  el.dataset.typed = '1';
  el.textContent = '';
  if (nextBtn) nextBtn.classList.add('is-hidden');
  let i = 0;
  const speed = 16; // ms per karakter
  (function tick(){
    if (i <= text.length){
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(tick, speed);
    } else {
      if (cursorEl) cursorEl.classList.add('done');
      if (nextBtn) nextBtn.classList.remove('is-hidden');
    }
  })();
}

/* ============================================================
   HITUNG MUNDUR ULANG TAHUN
   ============================================================ */
function nextBirthday(){
  const now = new Date();
  const { bulan, tanggal, jam, menit } = CONFIG.ulangTahun;
  let target = new Date(now.getFullYear(), bulan - 1, tanggal, jam || 0, menit || 0, 0);
  if (target.getTime() <= now.getTime()){
    target = new Date(now.getFullYear() + 1, bulan - 1, tanggal, jam || 0, menit || 0, 0);
  }
  return target;
}

function pad(n){ return String(n).padStart(2,'0'); }

function tickCountdown(){
  const target = nextBirthday();
  const now = new Date();
  let diff = target.getTime() - now.getTime();

  const unlocked = DEV_MODE || diff <= 0;

  if (diff < 0) diff = 0;
  const days  = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins  = Math.floor((diff % 3600000) / 60000);
  const secs  = Math.floor((diff % 60000) / 1000);

  document.getElementById('cd-days').textContent  = pad(days);
  document.getElementById('cd-hours').textContent = pad(hours);
  document.getElementById('cd-mins').textContent  = pad(mins);
  document.getElementById('cd-secs').textContent  = pad(secs);

  const btn = document.getElementById('btn-unlock');
  const label = document.getElementById('btn-unlock-label');
  const hint = document.getElementById('countdown-hint');
  const remain = document.getElementById('countdown-remaining');

  if (unlocked){
    if (btn.disabled){
      btn.disabled = false;
      btn.classList.add('unlocked');
      label.textContent = 'Buka Kejutannya ✦';
      hint.textContent = '✧ Harinya sudah tiba! ✧';
      remain.textContent = '';
    }
  } else {
    btn.disabled = true;
    label.textContent = 'Tunggu Sampai Waktunya';
    hint.textContent = '✧ Beberapa saat lagi... ✧';
    remain.textContent = `Tersisa ${days} hari ${pad(hours)}:${pad(mins)}:${pad(secs)} lagi`;
  }
}

/* ============================================================
   PARTIKEL LATAR (bintang lembut mengambang)
   ============================================================ */
function initParticles(){
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, particles;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  function makeParticles(){
    const count = Math.min(70, Math.floor((w*h)/22000));
    particles = Array.from({length: count}, () => ({
      x: Math.random()*w,
      y: Math.random()*h,
      r: Math.random()*1.6 + 0.4,
      speed: Math.random()*0.25 + 0.05,
      drift: (Math.random()-0.5)*0.15,
      alpha: Math.random()*0.5 + 0.25,
      twinkle: Math.random()*Math.PI*2,
    }));
  }
  function frame(){
    ctx.clearRect(0,0,w,h);
    particles.forEach(p=>{
      p.y -= p.speed;
      p.x += p.drift;
      p.twinkle += 0.02;
      if (p.y < -5) { p.y = h+5; p.x = Math.random()*w; }
      if (p.x < -5) p.x = w+5;
      if (p.x > w+5) p.x = -5;
      const a = p.alpha * (0.6 + 0.4*Math.sin(p.twinkle));
      ctx.beginPath();
      ctx.fillStyle = `rgba(247,237,228,${a})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fill();
    });
    requestAnimationFrame(frame);
  }
  window.addEventListener('resize', ()=>{ resize(); makeParticles(); });
  resize(); makeParticles(); frame();
}

/* ============================================================
   MUSIK LATAR
   ============================================================ */
function initMusic() {
  const audio = document.getElementById('bg-audio');
  const btn = document.getElementById('music-toggle');
  const label = document.getElementById('music-label');

  if (!CONFIG.musik) {
    btn.style.display = 'none';
    return;
  }

  audio.src = CONFIG.musik;

  let playing = false;

  // Coba autoplay
  audio.play().then(() => {
    playing = true;
    btn.classList.add('playing');
    label.textContent = 'Musik';
  }).catch(() => {
    console.log("Autoplay diblokir browser");
  });

  btn.addEventListener('click', () => {
    if (!playing) {
      audio.play().then(() => {
        playing = true;
        btn.classList.add('playing');
        label.textContent = 'Musik';
      });
    } else {
      audio.pause();
      playing = false;
      btn.classList.remove('playing');
    }
  });
}

/* ============================================================
   PENGIKAT TOMBOL / EVENT
   ============================================================ */
function initEvents(){
  document.getElementById('btn-unlock').addEventListener('click', ()=> goTo('gift'));

  const giftBox = document.getElementById('gift-box');
  const musicHint = document.getElementById('music-hint');

  giftBox.addEventListener('click', ()=>{
    if (giftBox.classList.contains('opening')) return;

    // Hilangkan indikator musik
    if (musicHint) {
      musicHint.classList.add('hide');
      // atau: musicHint.style.display = 'none';
    }

    giftBox.classList.add('opening');
    setTimeout(()=> goTo('intro'), 950);
  });

  document.getElementById('btn-read-letter').addEventListener('click', ()=> goTo('letter'));
  document.getElementById('btn-to-memories').addEventListener('click', ()=> goTo('memories'));
  document.getElementById('btn-to-video').addEventListener('click', ()=> goTo('video'));
  document.getElementById('btn-to-wishes').addEventListener('click', ()=> goTo('wishes'));
  document.getElementById('btn-to-final').addEventListener('click', ()=> goTo('final'));
  document.getElementById('btn-replay').addEventListener('click', ()=>{
    document.getElementById('gift-box').classList.remove('opening');
    ['letter-body','wishes-body'].forEach(id=>{
      const el = document.getElementById(id);
      el.dataset.typed = '';
      el.textContent = '';
    });
    document.getElementById('typing-cursor').classList.remove('done');
    document.getElementById('gallery-grid').innerHTML = '';
    document.getElementById('gallery-grid').dataset.built = '';
    goTo('gift');
  });
}

/* ============================================================
   INISIALISASI
   ============================================================ */
document.addEventListener('DOMContentLoaded', ()=>{
  applyPersonalization();
  initParticles();
  initMusic();
  initEvents();
  tickCountdown();
  setInterval(tickCountdown, 1000);
});

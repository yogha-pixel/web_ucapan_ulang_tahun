# 💌 Web Ucapan Ulang Tahun — Panduan Singkat

## Struktur file
```
ulang-tahun/
├─ index.html      → struktur halaman
├─ style.css       → tampilan (warna, font, animasi)
├─ script.js       → logika (hitung mundur, isi surat, navigasi)
├─ foto/           → taruh 8 foto kenanganmu di sini (1.jpg – 8.jpg)
├─ video/           → taruh video ucapan (pesan.mp4)
└─ audio/           → taruh musik latar opsional (musik.mp3)
```

## Yang PERLU kamu edit (semua ada di satu tempat)
Buka **`script.js`**, di paling atas ada blok `CONFIG = { ... }`. Ganti:

- `namaPanggilan` → nama panggilan pacarmu
- `namaPengirim` → namamu
- `ulangTahun` → tanggal ulang tahunnya (bulan 1–12, tanggal, jam)
- `suratCinta` → isi surat panjang di halaman "Happy Birthday"
- `ucapanUlangTahun` → ucapan singkat di halaman "Birthday Wishes"
- `foto` → nama file 8 foto kenangan (taruh filenya di folder `foto/`)
- `video` → nama file video ucapan (taruh di folder `video/`)
- `musik` → nama file musik latar, kosongkan `""` jika tidak mau pakai musik

Foto & video tidak wajib ada — kalau belum diganti, otomatis muncul placeholder hati yang tetap rapi (tidak akan terlihat "rusak").

## Cara kerja halaman
1. **Hitung Mundur** — tombol *"Tunggu Sampai Waktunya"* terkunci sampai
   tanggal & jam ulang tahun (sesuai `CONFIG.ulangTahun`) tiba di perangkat
   pengunjung. Begitu waktunya tiba, tombol otomatis terbuka.
2. **Kotak Hadiah** — klik untuk membuka.
3. **Pembuka Surat** — foto polaroid + tombol "Baca Suratku".
4. **Surat "Happy Birthday"** — teks muncul dengan efek mengetik.
5. **Our Memories** — galeri 8 foto.
6. **A Moment For You** — video ucapan pribadi.
7. **Birthday Wishes** — ucapan singkat.
8. **Penutup** — pesan terakhir + tombol putar ulang.

## Mode uji coba (agar tidak perlu menunggu tanggal aslinya)
Buka file dengan tambahan `?dev=1` di akhir URL, misalnya:
```
index.html?dev=1
```
Ini akan langsung membuka gembok hitung mundur supaya kamu bisa mengecek
seluruh alur tanpa menunggu. **Hapus `?dev=1`** saat mengirim link asli ke pacarmu.

## Cara menjalankan
Cukup buka `index.html` di browser (double click), atau upload folder ini
ke hosting gratis seperti Netlify / Vercel / GitHub Pages agar bisa dibuka
lewat link dari HP-nya.

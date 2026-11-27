# CLAUDE.md

Panduan kerja untuk website **Sekolah Papua Cerdas (SPC)** — proyek Nies World Foundation.
Data sumber sekolah ada di [README.md](README.md) (formulir data website).

## Ringkasan Sekolah

- Nama: Sekolah Papua Cerdas (spc.sch.id) — satuan: SMP Papua Cerdas Logotpaga (juga ada TK/PAUD)
- NPSN: 70049037
- Alamat: Jln. Wamena–Lani, Desa Logotpaga, Distrik Asologaima, Kab. Jayawijaya, Papua Pegunungan
- WA: +62 853-9818-6443 · Email: smplogotpaga@gmail.com · Medsos: "Sekolah Papua Cerdas"
- Data: 5 guru, 35 siswa, ekstrakurikuler Training Musik & Entertainment
- Moto logo: **Lifeskill, Attitude, Habits** — empat pilar: Karakter, Skills, Attitude, Habits
- Tim: Nies Tabuni, S.I.Kom (Pendiri), Pdt. Yus Kogoya (Pembina), Rudy Wenda (Manager),
  Lewi Alya (Koordinator SMP), Erince Wanimbo (Koordinator TK/PAUD), Sony Kobak (Teacher Admin)
- Belum diisi di formulir: fasilitas, akun medsos lengkap (URL), nama kepala sekolah. Jangan mengarang data ini.

## Stack

Situs statis tanpa build step. Semua library lewat CDN (versi dikunci):

- Tailwind CSS Play CDN `3.4.16` + konfigurasi tema di `assets/js/tailwind.config.js`
- Alpine.js `3.14.1` (defer) — interaksi: menu mobile, header saat scroll, data tim, lightbox galeri, salin email
- Font Awesome `6.5.2` (cdnjs) — ikon
- Google Fonts: Plus Jakarta Sans (400/600/800)

## Struktur Folder

```
sekolah/
├── index.html            # Beranda           → /
├── profil/index.html     # Profil & 4 pilar  → /profil/
├── tim/index.html        # Tim pengelola     → /tim/
├── galeri/index.html     # Galeri + lightbox → /galeri/
├── kontak/index.html     # Kontak + peta     → /kontak/
├── assets/
│   ├── css/style.css             # x-cloak, .display (judul besar), .overlay (gradasi foto)
│   ├── js/layout.js              # header, CTA yayasan, footer, progress bar scroll (via JS)
│   ├── js/tailwind.config.js     # warna brand & font
│   └── img/
│       ├── logo.jpg
│       ├── tim/<peran>-<nama>.jpg
│       ├── galeri/galeri-01.jpg … galeri-29.jpg
│       └── og/og-<halaman>.jpg   # gambar share 1200×630, potongan foto galeri tanpa teks
├── robots.txt / sitemap.xml
├── README.md             # formulir data dari sekolah
└── CLAUDE.md
```

Setiap halaman adalah `index.html` di subfolder sendiri supaya URL bersih tanpa `.html`
(`/profil/`, bukan `/profil.html`). Halaman baru = folder baru + `index.html`, lalu tambahkan
ke array `MENU` di `assets/js/layout.js`.

## Konvensi

- **Path relatif**: halaman subfolder memakai `../assets/...`; beranda memakai `assets/...`.
  `<body data-root="../" data-page="profil">` — `data-root` dipakai `layout.js` untuk menyusun link,
  `data-page` menandai menu aktif.
- **Header/footer** jangan ditulis ulang di tiap halaman; cukup `<div id="site-header"></div>` dan
  `<div id="site-footer"></div>`, dan `<script src=".../assets/js/layout.js">` di akhir `<body>`
  (sinkron, harus jalan sebelum Alpine).
- **Desain**: minimalis, setiap section `min-h-screen` (full height). Pola judul: judul besar
  `h1/h2.display` + satu paragraf keterangan singkat di bawahnya. **Tanpa sub judul / eyebrow label.**
- **Warna** (dari logo): `brand-blue #1d3fae`, `brand-deep #122a7a`, `brand-yellow #f5c518`, `brand-ink #0b1533`.
  Warna yayasan (khusus CTA di atas footer, logo `assets/img/logo-yayasan.png`): `yayasan-green #3fa83a`,
  `yayasan-dark #0f2e17`, `yayasan-gold #d9a52b`, `yayasan-cream #efe6d2`.
- **Gambar**: nama file huruf kecil, kebab-case, tanpa spasi. Galeri bernomor dua digit;
  jika menambah foto, lanjutkan nomornya dan ubah `total` di `galeri/index.html`.
- Bahasa konten: Bahasa Indonesia.
- **SEO**: setiap halaman punya canonical, Open Graph, dan Twitter card dengan URL absolut
  `https://spc.sch.id/`. Gambar share = `assets/img/og/og-<halaman>.jpg` (1200×630, foto galeri
  tanpa teks, berbeda tiap halaman). Halaman baru: buat gambar og-nya, salin blok meta, dan tambahkan ke `sitemap.xml`.

## Menjalankan Lokal

URL folder (`profil/`) butuh web server — membuka file langsung (`file://`) akan menampilkan isi folder.

```bash
npx serve .            # atau
python -m http.server 8000
```

Bisa juga pakai ekstensi VS Code "Live Server". Deploy cukup unggah seluruh folder ke hosting statis
(root domain atau subfolder — semua link relatif).

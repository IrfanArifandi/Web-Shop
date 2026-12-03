# GAZU — Modern Luxury Fashion E-Commerce Website

Website fashion e-commerce responsif, modern, dan bernuansa editorial minimalis yang dirancang berdasarkan referensi desain **GAZU**. Dibangun menggunakan arsitektur front-end modern yang siap di-deploy langsung ke **Vercel** hanya dalam 1 klik.

![GAZU Fashion Preview](/images/hero-bg-2x.jpg)

---

## ✨ Fitur Utama (Sesuai Desain Referensi)

1. **Top Announcement Strip**:
   - Informasi gratis ongkir dinamis sesuai mata uang yang dipilih.
   - Link cepat: *DOWNLOAD APP*, *TRACK ORDER*, *HELP*.
   - **Currency Switcher Interaktif**: Mendukung **USD ($)**, **IDR (Rp)**, dan **EUR (€)** dengan konversi otomatis ke seluruh harga produk.

2. **Luxury Sticky Navigation**:
   - Menu kategori: **MEN**, **WOMEN**, **KIDS**, **BEAUTY** dengan animasi underline saat hover.
   - Logo tipografi khas **GAZU** di tengah.
   - Tombol aksi:
     - 🔍 **Search Modal**: Pencarian instan produk dengan filter kategori dan kata kunci populer.
     - 👤 **Login / Account**: Modal interaktif otentikasi member.
     - 🤍 **Wishlist Drawer**: Simpan barang favorit dengan counter badge dan tombol *Move to Bag*.
     - 🛍️ **Cart Drawer**: Drawer geser dari kanan dengan free shipping meter, kontrol kuantitas (+/-), rincian subtotal, dan simulasi checkout aman SSL 256-bit.
   - **Mobile Drawer Menu**: Hamburger menu navigasi responsif untuk layar smartphone dan tablet.

3. **Hero Section (Centerpiece GAZU)**:
   - Slogan editorial: `"FASHION THAT MOVES WITH YOU."`
   - Tipografi raksasa `"GAZU"` dengan visual model berjalan berlapis (*editorial depth*).
   - Tombol CTA: `"SHOP NOW"` & `"EXPLORE NEW IN"`.
   - Badge minimalis: `"NEW COLLECTION 2024"`.

4. **Category Showcase Strip (Matte Black Bar)**:
   - 3 kartu kategori bernuansa monokrom:
     - **MEN**: *"Elevated everyday essentials."* → `SHOP MEN →`
     - **WOMEN**: *"Effortless style for every you."* → `SHOP WOMEN →`
     - **KIDS**: *"Comfort meets cool everyday."* → `SHOP KIDS →`

5. **Campaign Section ("NEW SEASON / NEW VIBES")**:
   - Split layout editorial dengan heading tebal `"NEW VIBES"`.
   - Potret editorial model high-fashion dengan pencahayaan studio lembut.
   - Tombol CTA `"EXPLORE COLLECTION"`.

6. **Trust Badges / Value Propositions**:
   - 🚚 **FAST DELIVERY**: Quick & safe delivery
   - 📦 **EASY RETURNS**: Within 15 days
   - 🛡️ **QUALITY ASSURED**: Best fashion, best quality
   - 🔒 **SECURE PAYMENT**: 100% secure checkout

7. **"BEST OF GAZU" Product Catalog**:
   - Filter tab kategori (*All, Men, Women, Kids, Outerwear*).
   - Kartu produk interaktif:
     - Foto studio beresolusi tinggi dengan hover zoom.
     - Toggle tombol wishlist (heart).
     - Tombol **Quick View Modal** (pilihan size XS-XL, swatch warna, panduan ukuran, deskripsi, stok).
     - Tombol **Quick Add** langsung ke shopping bag.

8. **VIP Newsletter ("JOIN THE GAZU ARCHIVE")**:
   - Form pendaftaran email dengan notifikasi sambutan instan.

9. **Editorial Footer**:
   - Informasi brand, navigasi koleksi, layanan pelanggan, tautan studio, media sosial, dan tombol *"BACK TO TOP"*.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Dev Server**: [Vite 8](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) dengan `@tailwindcss/vite`
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: Google Fonts (*Plus Jakarta Sans* & *Syne*)
- **Hosting Platform**: [Vercel](https://vercel.com/) (Dilengkapi file konfigurasi `vercel.json` untuk SPA routing)

---

## 🚀 Menjalankan Secara Lokal

1. **Pastikan Node.js terinstal** (v18 atau lebih baru).
2. **Buka terminal di folder project**:
   ```bash
   cd "D:\Coding\Web Shop"
   ```
3. **Instal dependensi** (jika belum):
   ```bash
   npm install
   ```
4. **Jalankan development server**:
   ```bash
   npm run dev
   ```
   Buka link yang muncul di browser (biasanya `http://localhost:5173`).

5. **Build untuk produksi**:
   ```bash
   npm run build
   ```

---

## 🌐 Cara Hosting di Vercel

Ada 2 cara mudah untuk deploy ke Vercel:

### Opsi A: Lewat GitHub (Rekomendasi Terbaik)
1. Buat repository baru di akun GitHub Anda (misal: `gazu-web-shop`).
2. Jalankan perintah berikut di terminal:
   ```bash
   git init
   git add .
   git commit -m "feat: initial release of GAZU fashion e-commerce"
   git branch -M main
   git remote add origin https://github.com/USERNAME-ANDA/gazu-web-shop.git
   git push -u origin main
   ```
3. Buka dashboard [vercel.com](https://vercel.com/) dan login.
4. Klik **"Add New..."** → **"Project"**.
5. Pilih repository `gazu-web-shop` yang baru Anda buat.
6. Vercel akan otomatis mendeteksi **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
7. Klik **"Deploy"**. Dalam ~30 detik, website Anda sudah aktif secara global dengan HTTPS gratis!

### Opsi B: Lewat Vercel CLI (Langsung dari Terminal)
1. Buka terminal di folder project dan jalankan:
   ```bash
   npx vercel
   ```
2. Ikuti panduan di layar (pilih `Y` untuk setup, pilih akun, dan gunakan default settings).
3. Untuk deploy ke production domain:
   ```bash
   npx vercel --prod
   ```

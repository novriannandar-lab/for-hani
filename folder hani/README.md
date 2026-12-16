# For Hani — Premium Love Letter Website

Website statis personal untuk Hani, dengan tampilan romantis premium, animasi halus, surat, galeri foto scratch-to-reveal (gosok foto untuk membukanya), buket digital, tautan lagu, editor, dan pembuat QR Code.

## Cara melihat website
1. Ekstrak ZIP.
2. Buka `index.html` di browser untuk preview.
3. Buka `admin.html` untuk mengubah surat, nama, lagu, dan daftar foto.

## Cara personalisasi
1. Salin foto kalian ke `assets/photos/`.
2. Di `admin.html`, isi nama pengirim/penerima, surat, lagu, dan daftar foto.
3. Format foto: `nama-file.jpg | caption foto` (satu foto per baris).
4. Klik **Unduh config.js**.
5. Ganti file `config.js` lama dengan file yang baru diunduh.
6. Jika menambahkan musik MP3, letakkan file di `assets/music/` dan isi `assets/music/nama-lagu.mp3` pada kolom File musik opsional.
7. Upload seluruh folder website ke hosting.

## Publikasikan gratis dengan GitHub Pages
1. Buat repository GitHub baru, misalnya `hani-love-letter`.
2. Upload seluruh isi folder ini (bukan ZIP-nya) ke repository.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu Save.
5. Tunggu proses deploy. URL umumnya `https://USERNAME.github.io/hani-love-letter/`.
6. Buka `admin.html` melalui URL website, masukkan URL utama tadi di bagian QR Code, lalu buat dan unduh QR.
7. Scan QR dengan HP lain untuk memastikan halaman surat terbuka.

## Penting
- QR Code harus dibuat dari URL publik setelah website dipublikasikan. QR tidak boleh menggunakan alamat `file://` atau alamat localhost.
- Editor menghasilkan file `config.js` untuk diunggah ulang. Perubahan tidak otomatis tersimpan ke server hanya dengan mengedit di browser.
- Foto dan file musik ikut terpublikasi di hosting. Jangan masukkan foto atau informasi yang tidak ingin dibagikan melalui tautan.
- Untuk mengubah isi surat setelah online, edit di `admin.html`, unduh `config.js`, lalu upload ulang file tersebut ke repository.
- Musik YouTube tampil sebagai pemutar di halaman, jadi pengunjung bisa menekan play tanpa meninggalkan website. Browser tidak mengizinkan autoplay sebelum ada interaksi.
- Ganti `songUrl` di `config.js` dengan tautan YouTube; tautan lain tetap tampil sebagai link eksternal. File MP3 lokal dapat diputar lewat tombol Music dengan mengatur `audioFile`.

KADO ULANG TAHUN ACIPA

ISI FOLDER
- index.html : halaman website
- style.css  : warna, tata letak, dan animasi
- script.js  : interaksi amplop, musik, lilin, dan confetti
- isi.js     : semua tulisan/pesan yang bisa kamu ubah
- musik.mp3  : letakkan file musik milikmu di sini (sefolder dengan index.html)

CARA MENCOBA DI KOMPUTER
1. Ekstrak folder kado-acipa jika kamu mengunduh versi ZIP.
2. Masukkan file musik bernama persis musik.mp3 ke folder kado-acipa (kalau mau pakai musik).
3. Klik dua kali index.html. Website akan terbuka di browser.
4. Klik "Buka Kado" untuk memulai. Musik baru dicoba diputar setelah klik itu.
   Kalau musik.mp3 belum ada, website tetap berjalan normal.

CARA MENGUBAH PESAN
Buka isi.js menggunakan Notepad atau editor teks. Ubah tulisan di bagian judul/pesan, simpan,
lalu refresh website. Jangan menghapus tanda kutip atau koma JavaScript.

UNGGAH KE VERCEL (CARA PALING MUDAH, GRATIS)
1. Pastikan folder kado-acipa sudah berisi index.html, style.css, script.js, isi.js,
   dan musik.mp3 jika ingin musik ikut tersedia.
2. Masuk/daftar akun gratis di https://vercel.com/.
3. Buka https://vercel.com/drop.
4. Seret folder kado-acipa atau file ZIP kado-acipa.zip ke halaman itu.
5. Pilih akun/team pribadi, beri nama proyek misalnya "kado-acipa", lalu klik Deploy.
6. Tunggu sampai proses selesai. Vercel akan menampilkan alamat website berakhiran .vercel.app.
7. Klik alamat itu dan coba semua amplop, lilin, serta tombol musik.

ALTERNATIF: HUBUNGKAN GITHUB
Jika ingin setiap perubahan otomatis terunggah, buat repository GitHub, unggah semua file proyek,
lalu di Vercel pilih Add New -> Project -> Import repository -> Deploy. Pilih preset Other
atau biarkan pengaturan situs statis; tidak perlu framework maupun build command.

CATATAN PRIVASI
Meta noindex sudah dipasang untuk meminta mesin pencari tidak mengindeks halaman. Ini bukan
perlindungan kata sandi; siapa pun yang punya tautan tetap bisa membukanya.

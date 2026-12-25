# NYINGAKIN
Coba di https://alvinleonardo20.github.io/nyingakin/

Aplikasi web yang menyegel waktu dan tempat ke dalam rekaman warga, lalu mengukur selisih hari dan jarak antara klaim yang beredar dan segelnya. *Nyingakin* berarti melihat dalam bahasa Bali halus. Purwarupa untuk esai Vination #5 oleh I Dewa Putu Sanjaya Ditha.

- `core.js` sidik foto dan video. Pembacaan dicocokkan ke buku segel, sah bila beda paling banyak 64 dari 256 bit.
- `app.js`, `index.html` antarmuka, cap unik, segel ECDSA P-256, buku segel lokal, lembar periksa.
- `uji.html`, `uji.js` uji kirim lewat aplikasi pesan dan uji pengguna. Tidak ada jawaban yang dikirim ke peladen.
- `uji_foto.js`, `hasil_foto.jsonl` uji pembaca foto pada 52 gambar. Tiap pasangan nilai adalah tanpa dan dengan pencocokan buku segel.
- `uji_video.js`, `hasil_video.jsonl` uji 52 klip video sumber terbuka.
- `contoh.jpg` foto oleh alfian light, Pexels. Waktu dan tempat segel contoh adalah simulasi.

Batas: kunci dan jam memakai gawai, bukan sertifikat resmi. Foto yang diperkecil setengah lalu dimampatkan umumnya tidak terbaca pada gambar 720 piksel. Video disegel di peramban maksimal 10 detik, 10 bingkai per detik, tanpa suara.

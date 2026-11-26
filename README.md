# Wajong’s Verse

Wajong’s Verse adalah portofolio pribadi interaktif karya Putra Dif Wajong. Portofolio ini ditampilkan sebagai semesta 3D: **The Core** menjadi pusat identitas, sementara tujuh dunia di sekelilingnya mewakili minat dan perjalanan hidup yang berbeda.

| Dunia | Tema |
| --- | --- |
| Verdant | Alam dan tempat yang menenangkan |
| Resonance | Musik dan pengalaman paduan suara |
| Atelier | Seni, desain, dan eksplorasi visual |
| Nexus | Teknologi, kode, dan proyek |
| Arcadia | Gim dan cerita petualangan |
| Memoria | Pengalaman, perjalanan, dan momen penting |
| Horizon | Rencana, impian, dan kemungkinan di masa depan |

## Menjalankan situs

Situs ini tidak memerlukan proses build atau instalasi paket.

1. Buka folder proyek di VS Code.
2. Jalankan `index.html` di browser. Untuk pratinjau lokal, gunakan ekstensi seperti **Live Server** di VS Code.
3. Pastikan koneksi internet tersedia agar Three.js dan font dari layanan eksternal dapat dimuat. Browser juga perlu mendukung WebGL untuk menampilkan semesta 3D.
4. Pilih **Explore the universe** untuk memulai, atau **Skip introduction** untuk langsung menjelajah.

## Panduan menjelajah

- Seret untuk memutar pandangan dan gulir untuk mengatur zoom.
- Gunakan tombol **WASD** untuk bergerak, atau klik sebuah dunia untuk melihat isinya.
- Di layar sentuh, seret untuk memutar, cubit untuk mengatur zoom, lalu ketuk sebuah dunia.
- **Star map** membuka peta dunia; pilih nama dunia atau titiknya untuk menjelajah.
- **Guided tour** memulai tur otomatis. Tekan **Stop tour** untuk menghentikannya.
- **Return to Core** kembali ke pusat semesta.
- **Sound off / Sound on** mengaktifkan atau mematikan audio buatan. Audio hanya menyala setelah tombol diaktifkan.

## Mengubah isi portofolio

Konten dunia diatur dalam objek `PAGES` pada `script.js`. Setiap kunci dunia berisi daftar bagian, seperti teks, foto, video, dan formulir. Ubah teks contoh atau tambahkan bagian baru di sana.

Contoh bagian yang dapat ditambahkan ke daftar sebuah dunia:

```js
{ t: 'text', h: 'Tentang saya', p: 'Tulis cerita singkat di sini.' },
{ t: 'photo', src: 'photos/contoh.jpg', cap: 'Keterangan foto' },
{ t: 'video', title: 'Video saya', src: 'videos/contoh.mp4' }
```

Simpan foto di folder `photos/` dan video di folder `videos/`, lalu tulis jalur relatif berkas tersebut pada `src`. Untuk beberapa foto, gunakan bagian bertipe `photos` atau `carousel` dan isi `src` dengan daftar jalur berkas. Pastikan nama dan ekstensi berkas sama persis dengan yang ditulis di `script.js`.

Alamat untuk formulir kontak Resonance dapat diubah pada konstanta `CONTACT_EMAIL` di bagian atas `script.js`. Formulir akan membuka aplikasi email pengguna untuk mengirim pesan.

## Berkas proyek

- `index.html` — struktur halaman dan layar pembuka.
- `styles.css` — tampilan dan tata letak.
- `script.js` — semesta 3D, navigasi, serta konten di `PAGES`.
- `photos/` dan `videos/` — tempat menyimpan media portofolio.


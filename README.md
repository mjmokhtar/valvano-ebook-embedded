# Embedded Systems — Shape the World · The Toaster Reader Edition

Mirror nonkomersial e-book **_Embedded Systems: Introduction to ARM Cortex-M Microcontrollers_ (Volume 1)**
karya **Jonathan Valvano & Ramesh Yerraballi** (University of Texas at Austin), dengan tampilan baru
bergaya koran *The Toaster* supaya lebih nyaman dibaca.

- Sumber asli: https://users.ece.utexas.edu/~valvano/Volume1/E-Book/
- Lisensi isi: [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

---

## Lisensi & batasan

Isi buku berlisensi **CC BY-NC-ND 4.0**, jadi mirror ini wajib:

| Syarat | Artinya di sini |
|---|---|
| **BY** (atribusi) | Nama Valvano & Yerraballi, badge lisensi, dan tautan ke sumber asli tidak boleh dihapus. |
| **NC** (nonkomersial) | Jangan pasang iklan, paywall, atau menjual akses. |
| **ND** (tanpa turunan) | Teks, gambar, dan kode contoh **tidak diubah**. Yang ditambahkan hanya lapisan tampilan (CSS), navigasi antarbab, dan perbaikan teknis. |

Yang ditambahkan ke setiap halaman HTML:

1. `<meta>` CSP `upgrade-insecure-requests` + `<meta name="referrer">` — perbaikan **YouTube Error 153** yang
   tetap jalan di hosting apa pun, bahkan tanpa `vercel.json`; ditambah `referrerpolicy` + `https://`
   langsung di setiap tag `<iframe>` YouTube
2. `<link>` ke `_reader/reader.css` + Google Fonts (Playfair Display, Source Serif 4, IBM Plex Mono)
3. Masthead + navigasi (← bab sebelumnya · daftar isi · bab berikutnya →) di atas dan bawah
4. Catatan atribusi di footer
5. Skrip kecil: drop cap paragraf pembuka bab, dan perbaikan simbol yang rusak encoding-nya di file asli (Ω, ½, ’, –)
6. Cadangan jQuery lokal kalau CDN lama (aspnetcdn / googleapis) tidak bisa diakses

---

## Struktur folder

```
valvano-ebook/
├── index.html                  # daftar isi
├── C1_…htm … C17_Local.htm     # 17 bab
├── C*_files/                   # gambar, SVG, & skrip simulasi tiap bab
├── Appendix.htm, VideoLinks.htm, EbookIndex.htm, captions.html
├── *.zip, WavConv.m            # file contoh program dari situs asli
├── _reader/
│   ├── reader.css              # seluruh tampilan "The Toaster"
│   └── jquery.min.js           # cadangan jQuery 1.11.3
├── vercel.json                 # header untuk Vercel
├── .vercelignore               # folder tools/ tidak ikut di-deploy
├── tools/
│   ├── serve_valvano.py        # server Python (opsi tanpa Vercel)
│   └── build_static.py         # pembangun ulang versi statis
└── README.md
```

---

## Deploy ke Vercel

Folder ini sudah siap pakai: tidak perlu build command.

**Lewat CLI**
```bash
cd valvano-ebook
npx vercel --prod
```

**Lewat dashboard**
1. Push folder ini ke repo GitHub.
2. Di Vercel: **Add New → Project → Import** repo tersebut.
3. Framework Preset: **Other** · Build Command: *(kosong)* · Output Directory: *(kosong)*.
4. Deploy.

**Domain sendiri** (misalnya `valvano.mjmokhtar.cloud`):
Project → Settings → Domains → tambahkan domain, lalu buat record **CNAME** ke `cname.vercel-dns.com`
di Cloudflare (proxy boleh dimatikan/DNS only kalau sertifikat bermasalah).

### Isi `vercel.json`

| Header | Gunanya |
|---|---|
| `Content-Security-Policy: upgrade-insecure-requests` | Embed YouTube & jQuery di HTML asli masih `http://`. Header ini membuat browser memuatnya lewat `https://`, jadi tidak diblokir sebagai *mixed content*. |
| `Referrer-Policy: strict-origin-when-cross-origin` | Memperbaiki **YouTube Error 153** (embed butuh header Referer). |
| `Content-Type: application/javascript; charset=utf-8` untuk `*.js` | Skrip simulasi berisi karakter UTF-8; tanpa ini bisa tampil rusak (mis. `â„¦` alih-alih `Ω`). |

---

## Opsi lain: server sendiri (PM2)

Kalau tidak pakai Vercel, jalankan server Python yang menyisipkan tampilan saat halaman dikirim.
Server ini butuh file HTML **asli** hasil wget (belum disisipi), bukan folder ini.

```bash
# folder hasil wget asli di /root/valvano-ebook-asli
pm2 start python3 --name valvano-ebook -- \
  /root/valvano-ebook/tools/serve_valvano.py /root/valvano-ebook-asli 6123
pm2 save
curl -I http://localhost:6123/
```

Server mencari `_reader/` di sebelah skrip, atau di folder induknya.

---

## Membangun ulang (kalau situs asli diperbarui)

1. Unduh ulang situs aslinya ke folder **baru**:
   ```bash
   mkdir valvano-asli && cd valvano-asli
   wget -r -np -p -nH --cut-dirs=3 -e robots=off --wait=1 \
     https://users.ece.utexas.edu/~valvano/Volume1/E-Book/
   cd ..
   ```
2. Bangun versi statis:
   ```bash
   python3 valvano-ebook/tools/build_static.py valvano-asli valvano-ebook-baru
   ```
3. Salin `tools/`, `README.md`, dan `.vercelignore` ke `valvano-ebook-baru/`, lalu deploy folder itu.

> ⚠️ Jangan jalankan `build_static.py` pada folder yang sudah pernah dibangun, karena masthead dan
> navigasinya akan tersisip dua kali. Selalu mulai dari hasil wget asli.

Tampilan cukup diubah di **`_reader/reader.css`**. Warna utamanya ada di bagian `:root`:

```css
--paper: #efede6;   /* kertas */
--ink:   #161614;   /* tinta */
--blue:  #2b35c9;   /* aksen (tautan, label) */
--rule:  #c9c6bc;   /* garis tipis */
```

Urutan bab untuk navigasi diatur di daftar `ORDER` dalam `tools/serve_valvano.py`.

---

## Catatan & masalah yang diketahui

- **Error JavaScript di Bab 12 dan Bab 14** (`reading 'x'`, `setting 'innerHTML'`) sudah ada di situs asli,
  bukan akibat tampilan baru. Dibiarkan karena isi tidak boleh diubah.
- **Simulasi interaktif** (Raphael SVG) dibentangkan lebih lebar dari kolom teks, dan bisa digeser ke samping di layar kecil.
- **Video** tetap di-embed dari YouTube; tidak ada video yang di-host di sini.
- **Membuka file langsung** (klik dua kali `index.html`, alamat `file://`): YouTube selalu menolak embed karena tidak ada
  Referer, jadi embed otomatis diganti tombol **▶ Tonton video di YouTube**. Untuk melihat embed aslinya, sajikan lewat
  server, misalnya `npx serve .` atau `python3 -m http.server`, atau langsung dari Vercel.
- Semua path (CSS, navigasi) relatif, jadi situs juga bisa ditaruh di subfolder.
- **File ZIP contoh program** yang tautannya mengarah ke luar folder E-Book (mis. `DMATimer_4F120.zip`) tetap mengarah ke server UT Austin.
- Tautan di daftar isi asli memakai `target="_blank"`, jadi bab terbuka di tab baru; navigasi masthead membuka di tab yang sama.

---

*Isi: © Jonathan Valvano & Ramesh Yerraballi, CC BY-NC-ND 4.0.
Lapisan tampilan "The Toaster Reader Edition" oleh Toaster.*

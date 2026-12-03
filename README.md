# Portfolio Pribadi

Website portfolio statis — HTML5, CSS3, dan Vanilla JavaScript murni (tanpa framework, tanpa build tool).

## Struktur

```
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── profile.jpg
│   └── projects/
│       ├── project-1.png
│       ├── project-2.png
│       └── project-3.png
└── README.md
```

## Sebelum dipakai

Semua data yang belum diisi ditandai dengan placeholder berformat `[SEPERTI INI]` di dalam `index.html`. Cari dan ganti:

- `[NAMA]`, `[DESKRIPSI SINGKAT]`, `[DESKRIPSI TENTANG SAYA]`
- `[EMAIL]`, `[GITHUB URL]`, `[LINKEDIN URL]`
- `[NAMA PROJECT 1/2/3]`, deskripsi, dan link masing-masing project
- Data pendidikan/pengalaman di section Education

Tambahkan foto dan screenshot project ke:

- `images/profile.jpg`
- `images/projects/project-1.png`, `project-2.png`, `project-3.png`

Jika file gambar belum ada, halaman otomatis menampilkan placeholder abu-abu bertuliskan nama file — tidak akan error/broken image icon.

## Contact form

Form contact hanya melakukan validasi di sisi browser (Vanilla JS), belum terhubung ke backend/email apa pun. Untuk membuatnya benar-benar mengirim email, hubungkan ke layanan seperti Formspree, EmailJS, atau backend sendiri di `js/script.js` bagian `form.addEventListener("submit", ...)`.

## Deploy ke Vercel

1. Push folder ini ke repository GitHub.
2. Import repository di [vercel.com](https://vercel.com).
3. Framework preset: pilih **Other** (tidak perlu build command, ini static site).
4. Deploy.

Karena semua path bersifat relatif (`css/style.css`, `js/script.js`, `images/...`), situs bisa langsung dibuka dari file `index.html` maupun setelah di-deploy.

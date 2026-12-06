# Laporan Praktik — Dashboard Pemantauan Akademik Mahasiswa

Dokumen ini menjawab enam instruksi praktik dan merujuk langsung ke implementasi di repositori.
Model data tersedia di [`ERD.md`](./ERD.md). Sumber data: `src/academic/mod.rs`; UI: `resources/js/pages/Dashboard.tsx`.

## Ringkasan

- Data simulasi memakai **satu profil mahasiswa lintas empat semester** (opsi yang diizinkan instruksi).
- Dashboard menyajikan **tiga bentuk visualisasi**: grafik garis tren IP, diagram batang SKS, dan kartu indikator (IPK, IP, SKS lulus, kehadiran) plus progress bar kehadiran.
- Filter semester dan label/figcaption/aria membuat grafik mudah ditafsirkan.
- Audio bersifat **opsional dan default mati**, hanya berbunyi setelah pengguna mengaktifkan dan menekan tombol pengingat.
- Agent akademik menjawab pertanyaan IPK, IP semester, SKS, mata kuliah mengulang/belum lulus, kehadiran, dan ujian, termasuk fallback saat tidak tahu.
- Uji otomatis tasks menemukan IPK, mata kuliah mengulang, dan jadwal ujian tanpa bantuan; 0 error konsol, 0 request gagal.

## 1. Data Simulasi

Dipilih **Opsi A: satu profil dengan data beberapa semester**, karena fokus praktik adalah keterbacaan dashboard lintas waktu, bukan perbandingan antar-mahasiswa.

| Aspek | Isi |
| --- | --- |
| Mahasiswa | `SIM-001` · Mahasiswa Simulasi 01 · Sistem Informasi · angkatan 2024 |
| Semester | `SEM-1` s.d. `SEM-4` (2024/2025–2025/2026), `SEM-4` berstatus **Aktif** |
| Hasil studi | 22 baris hasil (termasuk percobaan ulang), nilai A sampai D, bobot SKS 2–3 |
| Kehadiran | 15/16, 16/16, 13/16, 11/12 pertemuan |
| Ujian | 5 jadwal (4 terjadwal, 1 dibatalkan) dengan tanggal relatif terhadap hari ini |
| Total kumulatif | 55 SKS ditempuh, 49 SKS lulus, IPK 3,39 (kurikulum 144 SKS) |

Aturan konsistensi yang dipakai:

- IP semester = rata-rata `grade_point` berbobot SKS pada semester itu.
- IPK = perhitungan sama memakai **attempt terbaru** per kode mata kuliah sampai semester terpilih.
- SKS lulus hanya menghitung nilai dengan poin `>= 2.0`.
- Contoh retake: `MK101 Matematika Diskrit` D di SEM-1, lalu B di SEM-2; `SI201 Basis Data Lanjut` D berstatus **Mengulang**; `SI202 Jaringan Komputer` D berstatus **Belum lulus**.

Semua identitas bersifat fiktif dan ditandai "Data simulasi" pada header serta footer.

## 2. Visualisasi dan Alasan Pemilihan

| Visualisasi | Data | Mengapa dipilih |
| --- | --- | --- |
| **Grafik garis** — Tren Indeks Prestasi | IP tiap semester, skala tetap 0,00–4,00 | IP adalah nilai berurutan menurut waktu. Garis paling tepat menunjukkan arah tren (naik/turun) dan titik penurunan, mis. IP SEM-3 = 2,68. |
| **Diagram batang** — Perbandingan SKS per Semester | Dua seri: SKS ditempuh vs SKS lulus | Semester adalah kategori diskret dan tujuannya membandingkan besaran. Batang berdampingan memperlihatkan selisih SKS berisiko (ditempuh tetapi tidak lulus) tanpa sumbu ganda yang menyesatkan. |
| **Kartu indikator** — IPK, IP Semester, SKS Lulus, Kehadiran | Angka ringkas per semester terpilih | Pengguna butuh jawaban sekilas sebelum menelusuri detail. Kartu memberi hierarki jelas untuk empat KPI utama. |
| **Progress bar kehadiran** | Persentase kehadiran semester terpilih | Kehadiran adalah bagian-dari-keseluruhan; progress bar langsung menyampaikan proporsi, dilengkapi angka dan status. |
| **Tabel data** (di bawah grafik dan riwayat mata kuliah) | Nilai persis per semester/mata kuliah | Menjadi alternatif non-visual untuk aksesibilitas dan memastikan angka dapat diverifikasi. |

Alasan tidak memakai pie chart: data utama berurutan menurut semester, sedangkan pie cocok untuk komposisi sesaat dan sulit menunjukkan tren. Warna tidak menjadi satu-satunya pembeda; setiap status juga punya teks (Lulus, Mengulang, Belum lulus, dan seterusnya).

## 3. Filter Semester dan Label Grafik

- Selector **"Pilih semester"** berisi `Semua semester` dan `SEM-1`–`SEM-4` lengkap dengan tahun akademik serta penanda `(Aktif)`.
- Memilih semester menyorot titik/kelompok batang semester tersebut dan menyelaraskan kartu indikator, tabel tindak lanjut, kehadiran, serta konteks agent.
- Opsi `Semua semester` menampilkan ringkasan kumulatif terakhir dan tren lintas semester.
- Label yang membuat grafik mudah ditafsirkan:
  - sumbu Y garis: `0,00`–`4,00` dengan desimal koma;
  - legenda batang: `SKS ditempuh` dan `SKS lulus`;
  - figcaption garis: IP tertinggi/terendah dan penegasan "angka pada grafik adalah IP per semester, bukan IPK";
  - figcaption batang: total SKS ditempuh/lulus pada rentang tampilan;
  - catatan di bawah kartu: "IPK dan SKS lulus bersifat kumulatif sampai semester terpilih";
  - `aria-label` pada setiap `svg role="img"`, tabel data via `<details>`, dan tooltip `<title>` per titik/batang.

Filter mencegah salah tafsir: pengguna dapat fokus ke satu semester untuk tindak lanjut, lalu kembali ke "Semua semester" untuk melihat gambaran kumulatif.

## 4. Rancangan Audio Opsional

**Prinsip:** audio adalah pelengkap, bukan kanal informasi utama. Semua informasi tetap tersedia sebagai teks.

| Kondisi | Perilaku audio |
| --- | --- |
| Halaman pertama dibuka | **Diam** (default `Audio nonaktif`, tidak ada autoplay). |
| Pengguna menekan toggle audio | Chime dua nada singkat sebagai konfirmasi, label berubah `Audio aktif`, tombol ber-`aria-pressed`. |
| Pengguna menekan **"Putar pengingat"** | Chime lembut (660 Hz lalu 880 Hz, ±0,16 detik per nada) untuk ujian terjadwal terdekat, disertai teks `role="status"`. |
| Audio nonaktif / dimatikan kembali | **Diam**; kotak pengingat tidak ditampilkan. |
| Tidak ada ujian mendatang, atau ujian berstatus `Dibatalkan` | **Diam**; ujian batal tidak dipilih sebagai pengingat. |
| Membaca grafik, mengganti filter, membuka agent, atau error data | **Diam**; tidak ada suara latar, alarm berulang, atau suara pada error. |

Audio hanya dipicu oleh gestur pengguna sehingga sesuai kebijakan autoplay peramban, tidak mengganggu, dan dapat dimatikan kapan saja. Teks pengingat dan status tetap menjadi acuan.

## 5. Agent Akademik dan Contoh Dialog

Agent memakai endpoint `GET /api/agent?q=...&semester=...`, membaca dataset yang sama dengan dashboard, mendeteksi intent, lalu menyusun jawaban. Pertanyaan cepat juga tersedia di panel.

| # | Pertanyaan pengguna | Intent | Jawaban agent |
| --- | --- | --- | --- |
| 1 | "Berapa IPK saya?" | `gpa` | "IPK Anda saat ini 3,39 berdasarkan data simulasi, dihitung kumulatif sampai Semester 4." |
| 2 | "Berapa IP semester 3?" | `semester_gpa` | "IP Anda pada Semester 3 adalah 2,68. IPK kumulatif sampai semester ini 3,28." |
| 3 | "Berapa SKS yang sudah saya tempuh?" | `credits_taken` | "Anda telah menempuh 55 SKS kumulatif sampai Semester 4. Sebanyak 49 SKS sudah dinyatakan lulus." |
| 4 | "Mata kuliah apa yang perlu diulang?" | `retake` | "Mata kuliah yang perlu diulang sampai Semester 4: Basis Data Lanjut (nilai D, status Mengulang)." |
| 5 | "Mata kuliah apa yang belum lulus?" | `not_passed` | "Mata kuliah yang belum lulus atau perlu ditindaklanjuti sampai Semester 4: Basis Data Lanjut (nilai D, status Mengulang) dan Jaringan Komputer (nilai D, status Belum lulus)." |
| 6 | "Kapan ujian saya berikutnya?" | `exam` | "Ujian berikutnya adalah Interaksi Manusia dan Komputer (Ujian Akhir Semester) pada <tanggal> pukul 09.00–11.00 di Lab Komputer 1." |
| 7 | "Bagaimana kehadiran saya?" | `attendance` | "Kehadiran Anda pada Semester 4 sebesar 91,67% (11 dari 12 pertemuan), status Baik." |
| 8 | "Siapa rektor kampus saya?" | `unknown` | "Maaf, saya belum memahami pertanyaan tersebut. Saya dapat membantu tentang IPK, IP semester, SKS ditempuh atau lulus, mata kuliah yang perlu diulang, kehadiran, dan jadwal ujian." |
| 9 | "Siapa dosen penguji saya?" | `lecturer` | "Informasi dosen penguji belum tersedia pada data akademik simulasi. Saya dapat membantu memeriksa IPK, SKS, mata kuliah yang perlu diulang, kehadiran, dan jadwal ujian." |

Dialog #8 adalah kondisi **agent tidak mengetahui jawaban**. Dialog #9 adalah fallback ketika topik dikenali tetapi datanya tidak tersedia. Agent tidak mengarang data di luar simulasi.

## 6. Uji Penemuan Tanpa Bantuan

**Metode.** Uji task-based otomatis pada instance berjalan (`http://localhost:8000`) memakai browser headless (Playwright/patchright), sesi baru, tanpa mengubah kode atau memberi petunjuk. Setiap target dianggap berhasil jika teks/nilai yang benar benar-benar tampil di halaman dan dapat dicapai lewat navigasi yang tersedia.

| Task | Target | Jalur yang tersedia | Hasil |
| --- | --- | --- | --- |
| 1 | Menemukan IPK | Kartu **IPK** di bagian Ringkasan (`3,39`) | **Berhasil** |
| 2 | Menemukan mata kuliah mengulang | Navigasi **Tindak Lanjut** → tabel **Perlu Ditindaklanjuti** (`Basis Data Lanjut`, status `Mengulang`) | **Berhasil** |
| 3 | Menemukan jadwal ujian | Navigasi **Ujian** → **Jadwal Ujian Terdekat** (`Interaksi Manusia dan Komputer`, label hari relatif) | **Berhasil** |
| 4 | Menggunakan filter semester | Pilih `SEM-3` → IP `2,68`, IPK `3,28`, kehadiran `81,25%`, retake tetap tampil | **Berhasil** |
| 5 | Bertanya ke agent | Buka panel, tanyakan belum lulus / SKS ditempuh / pertanyaan tak dikenal | **Berhasil** |

**Bukti otomatis.** Semua pemeriksaan bernilai `true`: IPK, seksi retake, mata kuliah retake, seksi ujian, mata kuliah ujian, kehadiran `91,67%`, 2 grafik `svg role="img"`, audio default nonaktif, lima tautan navigasi, toggle audio, pengingat, filter SEM-3, tiga jawaban agent, dan dialog agent terlihat. Pengujian juga mencatat **0 console error/warning** dan **0 request gagal**.

**Temuan dan rekomendasi.**

- IPK berada di area pertama (above the fold) sehingga task 1 cepat; retake dan ujian dapat dijangkau lewat navigasi bagian.
- Selisih pembulatan kehadiran antara kartu dan agent sudah diseragamkan menjadi `91,67%`.
- Uji ini adalah proksi otomatis, bukan sampel pengguna nyata. Untuk validasi formal, jalankan 5 pengguna dengan skenario yang sama dan catat tingkat keberhasilan, waktu, serta jumlah salah klik.
- Saran lanjutan: tambahkan petunjuk singkat kunjungan pertama dan pastikan urutan kartu di layar kecil menempatkan IPK, tindak lanjut, lalu ujian.

## Catatan Implementasi

- Perintah verifikasi: `npm run types:check`, `npm run build`, `cargo test --lib`, `cargo clippy --all-targets`.
- Unit test akademik lulus; feature test HTTP tertahan bug SQLite/sqlx di Windows (bukan logika fitur), sehingga verifikasi perilaku dilakukan lewat endpoint dan browser berjalan.
- Dokumen terkait: [`ERD.md`](./ERD.md), [`PRD (1).md`](./PRD%20(1).md), [`DESIGN (2).md`](./DESIGN%20(2).md).

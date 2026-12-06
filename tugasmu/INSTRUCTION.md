# INSTRUCTION.md
# Development and Implementation Instructions
## Dashboard Pemantauan Akademik Mahasiswa

| Informasi | Detail |
|---|---|
| Nama proyek | Academia |
| Jenis proyek | Dashboard pemantauan akademik |
| Konteks | Praktik kelompok mata kuliah Interaksi Manusia dan Komputer |
| Dokumen terkait | `PRD.md`, `DESIGN.md` |
| Versi | 1.0 |

---

## 1. Tujuan Dokumen

Dokumen ini menjadi instruksi kerja pengembangan aplikasi Dashboard Pemantauan Akademik Mahasiswa.

Fokus pekerjaan adalah menerjemahkan kebutuhan pada `PRD.md` dan rancangan pada `DESIGN.md` menjadi implementasi yang dapat diuji.

**Penting:** proyek telah memiliki Laravel dan Rust. Jangan membuat ulang proyek, mengganti stack, menginisialisasi ulang repository, atau mengubah arsitektur yang sudah tersedia tanpa alasan teknis dan persetujuan pengembang.

Sebelum menulis kode, periksa struktur proyek, versi dependency, pola routing, mekanisme komunikasi Laravel-Rust, skema database, dan komponen UI yang sudah ada. Ikuti konvensi proyek saat ini.

## 2. Aturan Kerja Pengembangan

1. Baca `PRD.md` dan `DESIGN.md` sebelum implementasi.
2. Audit struktur proyek yang sudah ada.
3. Identifikasi fungsi Laravel dan Rust berdasarkan implementasi aktual, bukan asumsi.
4. Pertahankan konfigurasi, dependency, dan pola kode yang masih relevan.
5. Jangan mengganti file konfigurasi utama tanpa kebutuhan yang jelas.
6. Jangan membuat endpoint, command, atau service Rust baru sebelum memahami mekanisme yang sudah tersedia.
7. Gunakan data simulasi yang konsisten.
8. Pastikan dashboard dan agent membaca sumber data yang sama.
9. Implementasikan fitur secara bertahap dan uji setiap bagian.
10. Jangan mengklaim fitur selesai sebelum menjalankan pengujian yang relevan.

## 3. Tahap 0: Audit Proyek

Lakukan pemeriksaan berikut sebelum implementasi:

### 3.1 Audit Laravel

Periksa:
- Versi Laravel dan PHP.
- Struktur folder aplikasi.
- Routing web dan API.
- Controller dan service yang sudah tersedia.
- Model dan migration.
- Sistem autentikasi, jika ada.
- Blade atau mekanisme frontend yang digunakan.
- Dependency visualisasi.
- Mekanisme validasi dan penanganan error.
- Test suite yang tersedia.

### 3.2 Audit Rust

Periksa:
- Versi Rust.
- Struktur crate dan binary.
- Fungsi service Rust saat ini.
- Cara Laravel berkomunikasi dengan Rust.
- Format request dan response.
- Penanganan error dan logging.
- Cara menjalankan serta menguji service.

Jangan mengasumsikan Rust digunakan sebagai agent, API, worker, atau komputasi tertentu sebelum memeriksa proyek.

### 3.3 Hasil audit

Buat catatan internal atau dokumen kerja yang berisi:
- Komponen yang dapat digunakan kembali.
- Komponen yang perlu disesuaikan.
- Bagian yang belum tersedia.
- Risiko perubahan.
- Rencana implementasi sesuai arsitektur aktual.

## 4. Data Simulasi

Pilih satu pendekatan sesuai ruang lingkup praktik.

### Rekomendasi: Satu profil mahasiswa lintas semester

Gunakan satu mahasiswa fiktif dengan data minimal empat semester. Pendekatan ini memudahkan pengujian tren IP, IPK, SKS, mata kuliah mengulang, dan filter semester.

Jika instruksi dosen atau kebutuhan kelompok memilih minimal 10 mahasiswa, siapkan minimal 10 profil fiktif dengan struktur data yang sama.

### 4.1 Struktur data konseptual

Struktur berikut merupakan panduan domain. Sesuaikan nama tabel, model, dan relasi dengan skema yang telah tersedia. Jangan membuat duplikasi tabel jika struktur serupa sudah ada.

#### Student profile
- id
- simulation_code
- display_name
- program_name
- cohort_year

#### Academic semester
- id
- student_id
- semester_code
- semester_label
- academic_year
- semester_number
- semester_status

#### Course
- id
- course_code
- course_name
- credits

#### Student course result
- id
- student_id
- semester_id
- course_id
- grade
- grade_point
- status
- attempt_number

#### Attendance summary
- id
- student_id
- semester_id
- total_meetings
- attended_meetings
- attendance_percentage

#### Exam schedule
- id
- student_id
- semester_id
- course_id
- exam_type
- exam_date
- start_time
- end_time
- room
- schedule_status

### 4.2 Contoh dataset simulasi

Gunakan data berikut sebagai titik awal. Pengembang boleh menyesuaikan data selama hubungan antarangka tetap konsisten.

Profil:
- Kode: SIM-001
- Nama tampilan: Mahasiswa Simulasi 01
- Program studi: Sistem Informasi
- Angkatan: 2024

Contoh riwayat IP semester:
| Semester | IP |
|---|---:|
| Semester 1 | 3,20 |
| Semester 2 | 3,35 |
| Semester 3 | 3,10 |
| Semester 4 | 3,60 |

Contoh data mata kuliah:
| Kode | Mata kuliah | SKS | Nilai | Status |
|---|---|---:|---|---|
| SI101 | Pengantar Sistem Informasi | 3 | A | Lulus |
| SI102 | Algoritma dan Pemrograman | 3 | B | Lulus |
| SI201 | Basis Data Lanjut | 3 | D | Mengulang |
| SI202 | Jaringan Komputer | 3 | E | Belum lulus |
| SI203 | Interaksi Manusia dan Komputer | 3 | A- | Lulus |
| SI204 | Analisis Proses Bisnis | 3 | B+ | Lulus |

Contoh kehadiran:
- Pertemuan berlangsung: 12
- Kehadiran: 11
- Persentase: 91,67%

Contoh jadwal ujian:
- Mata kuliah: Interaksi Manusia dan Komputer
- Jenis: Ujian Akhir Semester
- Tanggal: 12 Desember 2026
- Waktu: 09.00–11.00
- Ruang: Lab Komputer 1

**Catatan konsistensi:** contoh angka IP, IPK, dan SKS pada tampilan harus dihitung atau ditetapkan dari keseluruhan data yang digunakan. Jangan menampilkan angka ringkasan yang bertentangan dengan rincian mata kuliah. Jadwal di atas hanya data contoh dan perlu disesuaikan dengan tanggal pengujian atau demonstrasi.

## 5. Aturan Perhitungan Akademik

### 5.1 IP semester

Hitung IP semester menggunakan bobot nilai dan SKS:

`IP = jumlah (bobot nilai x SKS) / jumlah SKS yang diperhitungkan`

Pastikan aturan nilai dan mata kuliah yang diperhitungkan konsisten.

### 5.2 IPK

IPK harus dihitung berdasarkan total bobot nilai seluruh mata kuliah yang diperhitungkan dibagi total SKS yang diperhitungkan.

Jangan menghitung IPK dengan menjumlahkan IP setiap semester lalu membaginya dengan jumlah semester, karena bobot SKS tiap semester dapat berbeda.

### 5.3 SKS ditempuh dan SKS lulus

- SKS ditempuh menghitung mata kuliah yang pernah diambil sesuai definisi dataset.
- SKS lulus menghitung SKS mata kuliah yang memenuhi ketentuan lulus.
- Pengulangan mata kuliah tidak boleh menggandakan SKS lulus.
- Tetapkan aturan nilai yang dianggap lulus. Untuk simulasi, gunakan nilai minimal C kecuali aturan dataset berbeda.

### 5.4 Kehadiran

`Persentase kehadiran = (jumlah hadir / jumlah pertemuan berlangsung) x 100`

Tangani kondisi jumlah pertemuan nol agar tidak terjadi pembagian dengan nol.

### 5.5 Status mata kuliah

Gunakan status yang konsisten:
- Lulus.
- Belum lulus.
- Mengulang.
- Sedang ditempuh.
- Belum diambil.

Pastikan status yang ditampilkan pada tabel sama dengan status yang dibaca agent.

## 6. Implementasi Dashboard

Implementasikan komponen sesuai pola proyek yang telah ada.

Urutan konten:
1. Header dan profil simulasi.
2. Filter semester.
3. Kartu IPK.
4. Kartu IP semester.
5. Kartu SKS lulus.
6. Kartu kehadiran.
7. Grafik tren IP.
8. Grafik perbandingan SKS.
9. Daftar mata kuliah yang perlu ditindaklanjuti.
10. Jadwal ujian.
11. Agent akademik.
12. Kontrol audio.

Jangan menampilkan seluruh informasi dalam satu blok padat. Gunakan hierarki visual sesuai `DESIGN.md`.

## 7. Implementasi Filter Semester

Filter minimal menyediakan pilihan semester yang tersedia pada dataset.

Ketentuan:
- Pilihan awal mengikuti semester aktif atau semester terakhir yang memiliki data.
- Perubahan filter memperbarui data per semester.
- IP semester mengikuti semester terpilih.
- Grafik tren IP dapat tetap menampilkan beberapa semester untuk konteks tren. Jika filter membatasi grafik, jelaskan periode yang ditampilkan.
- IPK dan SKS lulus kumulatif harus menunjukkan batas periode perhitungannya.
- Tampilkan kondisi ketika semester tidak memiliki data.
- Hindari menampilkan nilai lama setelah pengguna mengganti filter jika data baru belum selesai dimuat.

## 8. Implementasi Visualisasi

Gunakan library grafik yang sudah tersedia di proyek. Jika belum ada, pilih library yang kompatibel dengan pola frontend proyek dan dokumentasikan alasan pemilihannya.

### 8.1 Grafik garis IP

Data:
- Label semester.
- Nilai IP.

Ketentuan:
- Sumbu Y 0,00 sampai 4,00.
- Sumbu X berupa semester.
- Tooltip menampilkan semester dan IP.
- Tampilkan ringkasan tren dalam teks.

### 8.2 Diagram batang SKS

Data:
- Semester.
- SKS ditempuh.
- SKS lulus.

Ketentuan:
- Gunakan dua seri yang berbeda.
- Tampilkan legenda.
- Tooltip menampilkan nilai SKS.
- Jelaskan apakah angka per semester atau kumulatif.

### 8.3 Kartu indikator

Tampilkan IPK, IP semester, SKS lulus, dan kehadiran.

Setiap kartu harus memuat:
- Label.
- Angka.
- Satuan jika diperlukan.
- Keterangan periode atau sifat kumulatif.

## 9. Implementasi Daftar Mata Kuliah

Tampilkan mata kuliah berstatus belum lulus atau mengulang secara menonjol.

Informasi minimal:
- Nama mata kuliah.
- Kode.
- SKS.
- Nilai terakhir.
- Status.
- Semester pengambilan.

Jika tidak ada mata kuliah yang perlu ditindaklanjuti, tampilkan empty state. Jangan menghilangkan bagian tersebut tanpa penjelasan.

## 10. Implementasi Jadwal Ujian

Urutkan jadwal berdasarkan tanggal dan waktu terdekat.

Informasi minimal:
- Nama mata kuliah.
- Jenis ujian.
- Tanggal.
- Waktu.
- Ruang.
- Status jadwal.

Tangani:
- Jadwal yang sudah lewat.
- Jadwal yang dibatalkan.
- Jadwal yang belum tersedia.
- Format tanggal dan waktu.
- Perbedaan zona waktu jika lingkungan aplikasi menggunakannya.

Jangan membuat jadwal ujian otomatis dari nama mata kuliah. Jadwal harus berasal dari dataset.

## 11. Implementasi Agent Akademik

Agent harus menggunakan sumber data akademik yang sama dengan dashboard.

### 11.1 Pertanyaan minimal yang harus didukung

1. "Berapa IPK saya?"
2. "Berapa IP semester ini?"
3. "Berapa SKS yang sudah saya tempuh?"
4. "Berapa SKS yang sudah lulus?"
5. "Mata kuliah apa yang belum lulus?"
6. "Mata kuliah apa yang harus saya ulang?"
7. "Kapan ujian saya berikutnya?"
8. "Bagaimana kehadiran saya?"

### 11.2 Contoh dialog pengujian

| No. | Input pengguna | Hasil yang diharapkan |
|---|---|---|
| 1 | Berapa IPK saya? | Agent mengambil IPK kumulatif dari data aktif |
| 2 | IP semester ini berapa? | Agent mengambil IP semester terpilih |
| 3 | Berapa SKS yang sudah saya tempuh? | Agent menyebut total SKS ditempuh |
| 4 | Apa saja mata kuliah yang belum lulus? | Agent menyebut mata kuliah dengan status terkait |
| 5 | Kapan ujian saya berikutnya? | Agent menyebut jadwal ujian terdekat yang valid |
| 6 | Berapa kehadiran saya? | Agent menyebut persentase dan periode |
| 7 | Siapa dosen penguji saya? | Agent menjelaskan bahwa data dosen penguji tidak tersedia jika memang tidak ada |

### 11.3 Perilaku agent

- Normalisasi pertanyaan sederhana agar variasi kalimat dapat dikenali.
- Ambil data sesuai profil simulasi yang aktif.
- Gunakan filter semester aktif untuk pertanyaan yang bergantung pada semester.
- Bedakan data semester dan data kumulatif.
- Jika pertanyaan tidak dikenali, minta pengguna mengajukan pertanyaan dengan topik yang didukung.
- Jika informasi tidak ada, nyatakan data tidak tersedia.
- Jangan membuat angka atau jadwal.
- Jangan memberikan klaim bahwa agent mengubah data akademik.
- Berikan jawaban dalam Bahasa Indonesia yang ringkas.

### 11.4 Contoh respons tidak diketahui

Pengguna: "Siapa dosen penguji saya?"

Agent: "Informasi dosen penguji belum tersedia pada data akademik simulasi. Saya dapat membantu memeriksa IPK, SKS, mata kuliah yang perlu diulang, kehadiran, dan jadwal ujian."

### 11.5 Pengujian agent

Uji:
- Pertanyaan dengan susunan kata berbeda.
- Pertanyaan dengan kata ganti seperti "saya".
- Pertanyaan tentang semester tertentu.
- Pertanyaan tanpa data.
- Pertanyaan yang ambigu.
- Pertanyaan di luar kemampuan agent.

Pastikan agent tidak mengembalikan data mahasiswa lain ketika dataset berisi lebih dari satu profil.

## 12. Implementasi Audio

Audio merupakan fitur opsional.

Ketentuan:
1. Audio nonaktif saat pertama kali halaman dibuka.
2. Pengguna harus mengaktifkan audio melalui kontrol yang jelas.
3. Sediakan mute/unmute.
4. Audio hanya diputar untuk pengingat atau peringatan yang relevan.
5. Setiap audio harus memiliki notifikasi visual.
6. Jangan memutar audio berulang kali untuk peristiwa yang sama.
7. Tangani kegagalan pemutaran tanpa menghentikan fungsi dashboard.
8. Jangan membaca seluruh isi halaman melalui audio.

Peristiwa yang dapat memicu audio:
- Pengingat ujian yang telah dikonfigurasi.
- Peringatan akademik yang memiliki dasar data.
- Tombol uji audio yang ditekan pengguna.

Kondisi wajib diam:
- Audio dimatikan.
- Halaman baru dibuka tanpa interaksi.
- Tidak ada peristiwa pengingat.
- Pemutaran ditolak browser.
- Pengguna sedang menggunakan fitur lain dan tidak ada kebutuhan pengingat yang mendesak.

Jika browser membatasi pemutaran audio, tampilkan pesan yang meminta pengguna mengaktifkan audio melalui kontrol aplikasi.

## 13. Validasi dan Penanganan Kondisi

Implementasikan kondisi berikut:

| Kondisi | Perilaku |
|---|---|
| Data akademik kosong | Tampilkan empty state |
| Semester tidak ditemukan | Tampilkan pesan data tidak tersedia |
| Grafik tidak memiliki data | Jangan tampilkan grafik kosong tanpa keterangan |
| Jadwal ujian kosong | Tampilkan informasi belum ada jadwal |
| Agent tidak memahami pertanyaan | Tampilkan contoh topik yang didukung |
| Data agent tidak tersedia | Jelaskan keterbatasan data |
| Audio gagal diputar | Dashboard tetap berfungsi dan tampilkan umpan balik visual |
| Gagal memuat data | Tampilkan pesan dan opsi mencoba kembali |

## 14. Rencana Pengujian Fungsional

| ID | Skenario | Hasil yang diharapkan |
|---|---|---|
| TC-01 | Membuka dashboard | Ringkasan akademik tampil |
| TC-02 | Melihat IPK | Nilai IPK sesuai dataset |
| TC-03 | Memilih semester lain | Informasi per semester berubah sesuai pilihan |
| TC-04 | Melihat grafik IP | Semua titik sesuai data IP semester |
| TC-05 | Melihat grafik SKS | Nilai SKS sesuai data |
| TC-06 | Melihat mata kuliah mengulang | Daftar sesuai status mata kuliah |
| TC-07 | Melihat kehadiran | Persentase sesuai perhitungan |
| TC-08 | Melihat jadwal ujian | Jadwal dan urutan waktunya benar |
| TC-09 | Mengaktifkan audio | Status audio berubah aktif |
| TC-10 | Mematikan audio | Tidak ada audio yang diputar |
| TC-11 | Bertanya tentang IPK | Agent memberikan IPK yang benar |
| TC-12 | Bertanya tentang SKS | Agent memberikan jumlah SKS yang benar |
| TC-13 | Bertanya tentang mata kuliah belum lulus | Agent memberikan daftar yang benar |
| TC-14 | Bertanya di luar data | Agent menyatakan data tidak tersedia |
| TC-15 | Membuka pada ponsel | Konten tetap terbaca dan dapat digunakan |

## 15. Rencana Usability Testing IMK

### 15.1 Tujuan

Mengetahui apakah mahasiswa dapat menemukan informasi akademik penting tanpa bantuan dan memahami penyajian dashboard.

### 15.2 Peserta

Libatkan minimal lima mahasiswa sebagai peserta uji coba awal jika memungkinkan. Catat jumlah peserta sebenarnya dalam laporan. Jangan mengarang hasil pengujian.

### 15.3 Skenario tugas

Berikan instruksi tanpa menunjukkan lokasi fitur:

**Tugas 1: Menemukan IPK**
"Silakan cari IPK kumulatif pada dashboard. Sebutkan nilainya."

**Tugas 2: Menemukan mata kuliah mengulang**
"Silakan cari mata kuliah yang perlu diulang. Sebutkan nama mata kuliahnya."

**Tugas 3: Menemukan jadwal ujian**
"Silakan cari jadwal ujian terdekat. Sebutkan mata kuliah, tanggal, dan waktunya."

Jangan memberi petunjuk selama peserta mengerjakan tugas. Jika peserta meminta bantuan, catat sebagai kebutuhan bantuan.

### 15.4 Data yang dicatat

| Peserta | Tugas | Berhasil/Gagal | Waktu | Kesalahan | Bantuan |
|---|---|---|---|---|---|
| P1 | Menemukan IPK | | | | |
| P1 | Mata kuliah mengulang | | | | |
| P1 | Jadwal ujian | | | | |
| P2 | Menemukan IPK | | | | |
| P2 | Mata kuliah mengulang | | | | |
| P2 | Jadwal ujian | | | | |

Tambahkan baris untuk seluruh peserta.

### 15.5 Pertanyaan setelah pengujian

- Apakah informasi IPK mudah ditemukan?
- Apakah status mata kuliah mudah dipahami?
- Apakah jadwal ujian mudah dibaca?
- Apakah grafik membantu memahami perkembangan akademik?
- Apakah filter semester mudah digunakan?
- Apakah agent memberikan jawaban yang relevan?
- Apakah audio terasa membantu atau mengganggu?

### 15.6 Perhitungan hasil

Tingkat keberhasilan tugas:

`Task success rate = (jumlah tugas berhasil / total tugas yang dicoba) x 100%`

Laporkan hasil per jenis tugas agar masalah pada satu fitur tidak tertutup oleh hasil fitur lain.

Target awal: minimal 80% peserta berhasil menyelesaikan masing-masing tugas inti tanpa bantuan. Jika target tidak tercapai, identifikasi penyebab dan revisi desain.

## 16. Kriteria Selesai (Definition of Done)

Fitur dapat dinyatakan selesai apabila:

- [ ] Implementasi mengikuti struktur proyek yang sudah tersedia.
- [ ] Data simulasi tersedia dan konsisten.
- [ ] IP semester dan IPK ditampilkan dengan benar.
- [ ] SKS ditempuh dan SKS lulus dibedakan.
- [ ] Filter semester berfungsi.
- [ ] Minimal tiga bentuk visualisasi tersedia.
- [ ] Grafik memiliki label dan keterangan.
- [ ] Mata kuliah mengulang dapat ditemukan.
- [ ] Kehadiran dihitung dengan benar.
- [ ] Jadwal ujian dapat ditemukan.
- [ ] Agent menjawab minimal lima kategori pertanyaan.
- [ ] Agent memiliki kondisi tidak mengetahui jawaban.
- [ ] Agent tidak mengarang data.
- [ ] Audio nonaktif secara default.
- [ ] Kontrol mute berfungsi.
- [ ] Tampilan responsif.
- [ ] Pengujian fungsional dijalankan.
- [ ] Usability testing dilakukan dan hasil aktual dicatat.
- [ ] Tidak ada data pribadi mahasiswa nyata dalam dataset demonstrasi.

## 17. Urutan Pengerjaan yang Disarankan

1. Audit proyek Laravel dan Rust.
2. Pahami skema data dan mekanisme komunikasi yang sudah tersedia.
3. Siapkan dataset simulasi.
4. Implementasikan ringkasan akademik.
5. Implementasikan filter semester.
6. Implementasikan grafik tren IP dan perbandingan SKS.
7. Implementasikan daftar mata kuliah dan kehadiran.
8. Implementasikan jadwal ujian.
9. Implementasikan agent akademik.
10. Implementasikan audio dan mute.
11. Rapikan responsivitas dan aksesibilitas.
12. Jalankan pengujian fungsional.
13. Jalankan usability testing.
14. Perbaiki temuan dan siapkan dokumentasi hasil.

## 18. Instruksi Akhir untuk Pengembang

Bangun aplikasi berdasarkan kebutuhan pengguna, bukan sekadar memenuhi jumlah komponen pada halaman.

Prioritaskan tiga pertanyaan utama yang harus dapat dijawab pengguna dengan cepat:

1. Berapa IPK saya?
2. Mata kuliah apa yang perlu saya tindak lanjuti?
3. Kapan jadwal ujian saya?

Pastikan semua informasi pada kartu, grafik, tabel, dan agent berasal dari data simulasi yang konsisten. Pertahankan Laravel dan Rust yang sudah tersedia. Lakukan perubahan hanya pada bagian yang memang diperlukan untuk memenuhi kebutuhan produk.

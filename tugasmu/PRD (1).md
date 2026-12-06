# PRD.md
# Product Requirements Document
## Dashboard Pemantauan Akademik Mahasiswa

| Informasi | Detail |
|---|---|
| Nama produk | Dashboard Pemantauan Akademik Mahasiswa |
| Nama kerja | Academia |
| Jenis aplikasi | Web dashboard akademik |
| Konteks | Tugas Praktik Kelompok Interaksi Manusia dan Komputer |
| Pengguna utama | Mahasiswa |
| Status dokumen | Spesifikasi produk |
| Versi | 1.0 |

---

## 1. Ringkasan Produk

Dashboard Pemantauan Akademik Mahasiswa merupakan aplikasi web yang membantu mahasiswa memahami perkembangan akademiknya melalui satu tempat. Aplikasi menyajikan informasi IP semester, IPK, jumlah SKS yang telah lulus, mata kuliah yang belum lulus atau perlu diulang, kehadiran, dan jadwal ujian.

Permasalahan utama yang ingin diselesaikan adalah informasi akademik yang tersebar sehingga mahasiswa kesulitan mengetahui kondisi studinya dan menentukan hal yang perlu segera ditindaklanjuti.

Dashboard harus menyajikan informasi secara ringkas, mudah dipahami, dan dapat ditelusuri lebih lanjut. Aplikasi juga menyediakan agent akademik sederhana sebagai sarana tanya jawab, serta audio opsional untuk pengingat dan peringatan tertentu.

Untuk kebutuhan praktik, aplikasi menggunakan data simulasi. Data tidak boleh memuat identitas atau rekam akademik mahasiswa nyata.

## 2. Latar Belakang dan Permasalahan

Mahasiswa membutuhkan gambaran akademik yang cepat dan terpusat. Informasi yang tersebar di beberapa halaman atau dokumen dapat membuat mahasiswa harus memeriksa data satu per satu.

Permasalahan yang menjadi dasar pengembangan:

1. Mahasiswa kesulitan menemukan IPK dan tren IP semester.
2. Mahasiswa tidak selalu mengetahui jumlah SKS yang telah lulus.
3. Mata kuliah yang belum lulus atau perlu diulang tidak terlihat sebagai prioritas.
4. Informasi kehadiran tidak selalu mudah dikaitkan dengan risiko akademik.
5. Jadwal ujian berpotensi terlewat karena tidak berada dalam satu tampilan.
6. Mahasiswa membutuhkan cara bertanya dengan bahasa sehari-hari mengenai data akademiknya.

## 3. Tujuan Produk

### 3.1 Tujuan utama

Menyediakan dashboard terpusat yang membantu mahasiswa memahami kondisi akademik dan mengetahui tindakan yang perlu dilakukan.

### 3.2 Tujuan khusus

- Menampilkan IP semester dan IPK secara jelas.
- Menampilkan perkembangan IP dari beberapa semester.
- Menampilkan jumlah SKS lulus dan total SKS yang ditempuh.
- Mengidentifikasi mata kuliah yang belum lulus atau harus diulang.
- Menampilkan tingkat kehadiran.
- Menampilkan jadwal ujian beserta informasi waktu dan mata kuliah.
- Menyediakan filter semester.
- Menyediakan audio sebagai umpan balik opsional.
- Menyediakan agent akademik yang menjawab pertanyaan berdasarkan data simulasi.
- Menguji apakah pengguna dapat menemukan informasi penting tanpa bantuan.

## 4. Sasaran Pengguna

### 4.1 Pengguna utama: Mahasiswa

Kebutuhan pengguna:

- Melihat ringkasan kondisi akademik.
- Mengetahui IPK tanpa membuka banyak halaman.
- Memeriksa mata kuliah yang belum lulus atau perlu diulang.
- Mengetahui jadwal ujian berikutnya.
- Memahami grafik dan indikator akademik.
- Bertanya kepada agent dengan kalimat sederhana.

### 4.2 Pengguna pengujian: Mahasiswa penguji

Mahasiswa penguji menjalankan tugas usability testing untuk menilai kemudahan menemukan informasi dan memahami dashboard. Penguji tidak perlu memiliki akun akademik nyata.

## 5. Ruang Lingkup

### 5.1 Fitur dalam ruang lingkup

1. Dashboard ringkasan akademik.
2. Grafik tren IP semester.
3. Grafik perbandingan nilai atau SKS.
4. Indikator ringkas IPK, SKS lulus, dan kehadiran.
5. Filter semester.
6. Daftar mata kuliah yang perlu diulang atau belum lulus.
7. Jadwal ujian.
8. Audio pengingat dan peringatan yang dapat diaktifkan atau dimatikan.
9. Agent akademik berbasis aturan dan data simulasi.
10. Data simulasi minimal 10 mahasiswa atau satu profil mahasiswa dengan beberapa semester.
11. Pengujian usability untuk menemukan IPK, mata kuliah mengulang, dan jadwal ujian.

### 5.2 Di luar ruang lingkup

- Integrasi langsung dengan sistem informasi akademik kampus.
- Pengambilan nilai dari sistem eksternal secara real-time.
- Pembayaran UKT atau administrasi keuangan.
- Pengisian KRS dan perubahan data akademik resmi.
- Pengiriman notifikasi melalui WhatsApp, SMS, atau email.
- Prediksi kelulusan berbasis machine learning.
- Penggunaan data pribadi mahasiswa nyata.
- Pengambilan keputusan akademik resmi oleh agent.

## 6. Struktur Informasi Dashboard

Halaman utama disusun dalam urutan berikut:

1. Header dan identitas aplikasi.
2. Informasi profil simulasi mahasiswa.
3. Filter semester.
4. Ringkasan akademik.
5. Grafik tren IP semester.
6. Grafik nilai atau SKS.
7. Daftar mata kuliah yang perlu ditindaklanjuti.
8. Ringkasan kehadiran.
9. Jadwal ujian terdekat.
10. Panel atau tombol agent akademik.
11. Pengaturan audio.

Pengguna harus dapat mengenali informasi penting tanpa perlu menggulir terlalu jauh pada layar desktop. Informasi detail dapat ditempatkan pada bagian lanjutan.

## 7. Kebutuhan Fungsional

| ID | Kebutuhan | Deskripsi | Prioritas |
|---|---|---|---|
| FR-01 | Ringkasan IPK | Menampilkan IPK kumulatif mahasiswa | Must |
| FR-02 | IP semester | Menampilkan IP untuk semester terpilih | Must |
| FR-03 | SKS lulus | Menampilkan jumlah SKS yang dinyatakan lulus | Must |
| FR-04 | Grafik tren IP | Menampilkan perubahan IP per semester | Must |
| FR-05 | Grafik nilai/SKS | Membandingkan nilai mata kuliah atau SKS per semester | Must |
| FR-06 | Kehadiran | Menampilkan persentase kehadiran | Must |
| FR-07 | Mata kuliah mengulang | Menampilkan mata kuliah yang belum lulus atau perlu diulang | Must |
| FR-08 | Jadwal ujian | Menampilkan mata kuliah, tanggal, waktu, dan lokasi ujian | Must |
| FR-09 | Filter semester | Memperbarui informasi yang relevan berdasarkan semester | Must |
| FR-10 | Label grafik | Menampilkan judul, legenda, satuan, dan keterangan | Must |
| FR-11 | Audio | Memutar audio untuk pengingat atau peringatan sesuai pengaturan | Should |
| FR-12 | Mute audio | Memberikan kontrol untuk mematikan seluruh audio | Must |
| FR-13 | Agent akademik | Menjawab minimal lima jenis pertanyaan akademik | Must |
| FR-14 | Jawaban tidak diketahui | Agent menyampaikan keterbatasan jika data tidak tersedia | Must |
| FR-15 | Data simulasi | Menyediakan data minimal 10 mahasiswa atau satu mahasiswa lintas semester | Must |

## 8. Kebutuhan Nonfungsional

- Antarmuka responsif pada desktop, tablet, dan ponsel.
- Bahasa antarmuka menggunakan Bahasa Indonesia yang jelas.
- Informasi penting tidak hanya dibedakan melalui warna.
- Grafik memiliki label, legenda, dan penjelasan.
- Tombol dan kontrol memiliki nama yang mudah dikenali.
- Kontras teks dan latar belakang harus mendukung keterbacaan.
- Audio tidak boleh berjalan otomatis saat halaman pertama kali dibuka.
- Pengguna dapat mematikan audio kapan saja.
- Agent hanya menggunakan data yang tersedia dan tidak boleh mengarang jawaban.
- Data simulasi harus konsisten antarbagian dashboard dan jawaban agent.
- Tampilan menyediakan kondisi kosong, data tidak tersedia, dan kesalahan pemuatan data.
- Implementasi mengikuti struktur dan standar proyek Laravel/Rust yang telah dimiliki.

## 9. Aturan Bisnis dan Definisi Data

### 9.1 IP semester

IP semester dihitung dari total bobot nilai mata kuliah pada semester terkait dibagi total SKS mata kuliah yang diperhitungkan.

### 9.2 IPK

IPK merupakan nilai kumulatif berdasarkan seluruh mata kuliah yang diperhitungkan sampai semester yang dipilih atau sampai data akademik terakhir.

Jika data simulasi hanya menyediakan IP per semester, IPK tidak boleh dihitung dengan rata-rata sederhana antar-IP semester. Perhitungan harus mempertimbangkan bobot SKS.

### 9.3 SKS ditempuh dan SKS lulus

- SKS ditempuh: total SKS dari mata kuliah yang pernah diambil.
- SKS lulus: total SKS dari mata kuliah yang memenuhi ketentuan kelulusan.
- SKS belum lulus: SKS mata kuliah yang belum memenuhi ketentuan kelulusan.
- Pengambilan ulang mata kuliah tidak boleh membuat total SKS lulus terhitung ganda.

### 9.4 Status mata kuliah

Status yang digunakan:

- Lulus: nilai memenuhi batas kelulusan simulasi.
- Belum lulus: nilai belum memenuhi batas kelulusan.
- Mengulang: mata kuliah perlu diambil kembali.
- Sedang ditempuh: mata kuliah masih berjalan.
- Belum diambil: mata kuliah belum ditempuh.

Batas nilai kelulusan harus ditetapkan secara konsisten pada data simulasi dan ditampilkan dalam dokumentasi. Untuk prototipe, gunakan aturan contoh nilai minimal C, kecuali dataset menentukan aturan lain.

### 9.5 Kehadiran

Persentase kehadiran dihitung dengan rumus:

`(Jumlah kehadiran / Jumlah pertemuan yang telah berlangsung) x 100%`

Pertemuan yang belum berlangsung tidak masuk penyebut.

### 9.6 Jadwal ujian

Setiap jadwal ujian minimal memiliki:

- Nama mata kuliah.
- Jenis ujian.
- Tanggal.
- Waktu mulai dan selesai.
- Ruang atau lokasi.
- Status jadwal.

Waktu harus ditampilkan dengan zona waktu yang sesuai dengan konteks data simulasi.

## 10. Ketentuan Visualisasi

Minimal tiga bentuk visualisasi wajib tersedia.

| Visualisasi | Data | Alasan pemilihan |
|---|---|---|
| Grafik garis | IP setiap semester | Memudahkan pengguna melihat tren naik, turun, atau stabil dari waktu ke waktu |
| Diagram batang | SKS atau nilai mata kuliah | Memudahkan perbandingan antarsemester atau antarmata kuliah |
| Kartu indikator | IPK, SKS lulus, kehadiran | Menampilkan angka utama secara cepat tanpa pengguna harus membaca grafik |

Ketentuan:
- Grafik garis memiliki sumbu semester dan nilai IP.
- Diagram batang memiliki kategori dan satuan yang jelas.
- Kartu indikator memiliki label, angka, dan konteks.
- Filter semester harus memengaruhi grafik atau daftar yang relevan.
- Jika suatu visualisasi tetap menampilkan data kumulatif, berikan label bahwa data tersebut bersifat kumulatif.
- Tooltip dapat digunakan untuk menampilkan nilai rinci.

## 11. Rancangan Audio

Audio berfungsi sebagai umpan balik tambahan, bukan satu-satunya media penyampaian informasi.

### 11.1 Audio digunakan ketika

- Pengguna menekan tombol untuk menguji audio.
- Pengguna mengaktifkan pengingat jadwal ujian dan memilih menerima audio.
- Aplikasi menampilkan peringatan akademik penting, dengan syarat pengguna telah mengaktifkan audio dan interaksi pengguna mengizinkan pemutaran.

### 11.2 Audio harus diam ketika

- Halaman pertama kali dibuka.
- Pengguna mengaktifkan mode mute.
- Pengguna sedang mengetik atau menggunakan agent, kecuali pengguna meminta audio.
- Tidak ada peristiwa yang membutuhkan pengingat.
- Browser menolak pemutaran audio sebelum ada interaksi pengguna.

### 11.3 Prinsip audio

- Sediakan tombol mute/unmute yang selalu mudah ditemukan.
- Gunakan suara singkat dan tidak mengganggu.
- Jangan mengulang audio secara terus-menerus.
- Tampilkan pesan visual yang setara dengan setiap audio.
- Hormati preferensi mute selama sesi berjalan atau sesuai mekanisme penyimpanan yang telah disetujui dalam proyek.

## 12. Agent Akademik

Agent akademik merupakan fitur tanya jawab sederhana yang mengambil jawaban dari data simulasi mahasiswa yang sedang aktif.

### 12.1 Kemampuan minimal

- Menjawab IPK.
- Menjawab jumlah SKS yang telah ditempuh.
- Menjawab jumlah SKS yang telah lulus.
- Menyebutkan mata kuliah yang belum lulus atau harus diulang.
- Menampilkan jadwal ujian.
- Menjawab pertanyaan tentang kehadiran.
- Menyatakan tidak mengetahui jawaban jika data tidak tersedia.

### 12.2 Contoh dialog

| No. | Pertanyaan pengguna | Jawaban agent yang diharapkan |
|---|---|---|
| 1 | Berapa IPK saya? | IPK Anda saat ini 3,42 berdasarkan data simulasi. |
| 2 | Berapa SKS yang sudah saya tempuh? | Anda telah menempuh 96 SKS. Sebanyak 84 SKS sudah dinyatakan lulus. |
| 3 | Mata kuliah apa yang belum lulus? | Mata kuliah yang perlu diulang adalah Basis Data Lanjut dan Jaringan Komputer. |
| 4 | Kapan ujian berikutnya? | Ujian berikutnya adalah Interaksi Manusia dan Komputer pada 12 Desember 2026 pukul 09.00. |
| 5 | Bagaimana kehadiran saya? | Kehadiran Anda pada semester ini sebesar 92%. |
| 6 | Siapa dosen penguji saya? | Maaf, informasi dosen penguji tidak tersedia pada data akademik simulasi. |

Angka dan nama pada contoh di atas merupakan ilustrasi. Jawaban aktual harus mengambil nilai dari dataset yang digunakan.

### 12.3 Aturan agent

- Agent hanya boleh menjawab berdasarkan data yang tersedia.
- Agent harus memahami variasi pertanyaan sederhana dengan maksud yang sama.
- Agent tidak boleh mengarang nilai, jadwal, dosen, atau status mata kuliah.
- Jika pertanyaan ambigu, agent meminta pengguna memperjelas semester atau mata kuliah.
- Jika data tidak tersedia, agent menjelaskan bahwa informasi tersebut belum tersedia.
- Agent tidak berwenang mengubah nilai, KRS, kehadiran, atau jadwal resmi.

## 13. Data Simulasi

Pilih salah satu pendekatan berikut:

### Opsi A: Satu profil lintas semester

Satu mahasiswa fiktif dengan data minimal empat semester. Pendekatan ini direkomendasikan untuk pengujian tren IP, IPK, dan perubahan SKS dari waktu ke waktu.

### Opsi B: Minimal 10 mahasiswa

Sepuluh profil fiktif dengan data akademik yang cukup untuk membandingkan indikator. Jika dashboard hanya digunakan oleh mahasiswa, setiap pengguna simulasi harus melihat data profil yang sesuai.

Data minimal:
- ID simulasi.
- Nama samaran atau kode mahasiswa.
- Semester.
- Daftar mata kuliah.
- SKS mata kuliah.
- Nilai.
- Status kelulusan.
- Kehadiran.
- Jadwal ujian.
- IP semester.
- IPK.

Semua data harus saling konsisten. Hindari penggunaan NIM, nama, atau data akademik mahasiswa nyata.

## 14. Kriteria Keberhasilan Produk

Produk dinyatakan memenuhi kebutuhan praktik apabila:

1. Dashboard menampilkan IP semester dan IPK.
2. Dashboard menampilkan SKS lulus dan kehadiran.
3. Tersedia minimal tiga jenis visualisasi.
4. Filter semester bekerja sesuai data.
5. Grafik memiliki label dan penjelasan yang dapat dipahami.
6. Daftar mata kuliah mengulang dapat ditemukan.
7. Jadwal ujian dapat ditemukan.
8. Audio bersifat opsional dan memiliki kontrol mute.
9. Agent dapat menjawab minimal lima jenis pertanyaan.
10. Agent memberikan respons aman ketika tidak mengetahui jawaban.
11. Data yang ditampilkan agent sesuai dengan data dashboard.
12. Pengujian usability mencatat keberhasilan pengguna menemukan IPK, mata kuliah mengulang, dan jadwal ujian.

## 15. Metrik Usability

Gunakan minimal tiga tugas inti:

| Tugas | Ukuran keberhasilan |
|---|---|
| Menemukan IPK | Pengguna menemukan angka IPK yang benar tanpa bantuan |
| Menemukan mata kuliah mengulang | Pengguna dapat menyebutkan mata kuliah yang perlu diulang |
| Menemukan jadwal ujian | Pengguna dapat menyebutkan mata kuliah dan waktu ujian yang benar |

Catat:
- Jumlah peserta.
- Jumlah peserta yang berhasil.
- Waktu penyelesaian setiap tugas.
- Kesalahan atau klik yang tidak sesuai.
- Permintaan bantuan.
- Komentar pengguna setelah menyelesaikan tugas.

Target awal prototipe: minimal 80% peserta menyelesaikan setiap tugas inti tanpa bantuan. Target ini merupakan kriteria evaluasi proyek, bukan klaim hasil pengujian.

## 16. Risiko dan Mitigasi

| Risiko | Mitigasi |
|---|---|
| Data simulasi tidak konsisten | Gunakan satu sumber data untuk dashboard dan agent |
| Grafik sulit dipahami | Tambahkan label, legenda, satuan, dan tooltip |
| Audio mengganggu | Nonaktifkan audio secara default dan sediakan mute |
| Agent memberikan jawaban keliru | Batasi jawaban pada data yang tersedia |
| Informasi penting sulit ditemukan | Tempatkan IPK, SKS, mata kuliah mengulang, dan ujian pada area yang mudah terlihat |
| Tampilan tidak nyaman di ponsel | Uji tata letak pada beberapa ukuran layar |

## 17. Asumsi dan Batasan

- Data akademik yang digunakan merupakan data simulasi.
- Aplikasi dibuat untuk kebutuhan praktik IMK.
- Tidak ada klaim bahwa data prototipe merupakan data resmi kampus.
- Integrasi dan konfigurasi Laravel/Rust mengikuti proyek yang telah dimiliki pengembang.
- Dokumen ini menetapkan kebutuhan produk, bukan memaksa perubahan pada struktur backend yang sudah tersedia.

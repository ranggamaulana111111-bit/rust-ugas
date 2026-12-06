# DESIGN.md
# UI/UX Design Specification
## Dashboard Pemantauan Akademik Mahasiswa

| Informasi | Detail |
|---|---|
| Nama produk | Academia |
| Jenis antarmuka | Web dashboard |
| Pengguna utama | Mahasiswa |
| Tujuan desain | Membantu mahasiswa memahami kondisi akademik dan menentukan tindak lanjut |
| Versi | 1.0 |

---

## 1. Prinsip Desain

Desain dashboard harus mengikuti prinsip berikut:

1. **Clarity**: angka, status, dan jadwal mudah dibaca.
2. **Hierarchy**: informasi paling penting muncul lebih dahulu.
3. **Consistency**: warna, ukuran, istilah, dan pola interaksi digunakan secara konsisten.
4. **Feedback**: setiap tindakan pengguna mendapat respons visual atau audio opsional.
5. **Accessibility**: informasi tidak disampaikan melalui warna saja.
6. **Efficiency**: pengguna dapat menemukan informasi inti dengan langkah sesedikit mungkin.

Dashboard harus terasa seperti alat pemantauan akademik yang praktis. Hindari dekorasi berlebihan, grafik tanpa konteks, dan animasi yang menghambat pekerjaan pengguna.

## 2. Arah Visual

### 2.1 Karakter antarmuka

- Modern.
- Bersih.
- Terstruktur.
- Akademik.
- Ringan dan mudah dipahami.

### 2.2 Palet warna

| Token | Warna | Penggunaan |
|---|---|---|
| Primary | `#2563EB` | Tombol utama, tautan, elemen aktif |
| Primary dark | `#1D4ED8` | Hover dan penekanan |
| Background | `#F8FAFC` | Latar utama |
| Surface | `#FFFFFF` | Kartu dan panel |
| Text primary | `#0F172A` | Judul dan teks utama |
| Text secondary | `#64748B` | Keterangan dan label |
| Border | `#E2E8F0` | Garis pemisah |
| Success | `#16A34A` | Status lulus atau kondisi baik |
| Warning | `#D97706` | Perlu perhatian |
| Danger | `#DC2626` | Belum lulus atau peringatan penting |
| Info | `#0891B2` | Informasi tambahan |

Warna status wajib disertai teks atau ikon. Contoh: ikon peringatan dan label "Perlu diulang", bukan warna merah saja.

### 2.3 Tipografi

Gunakan font sans-serif yang mudah dibaca, misalnya Inter atau font sans-serif sistem.

Hierarki yang disarankan:
- Page title: 24–28 px, semibold.
- Section title: 16–20 px, semibold.
- Angka indikator utama: 26–32 px, bold.
- Body: 14–16 px.
- Label dan helper text: 12–13 px.

Gunakan panjang baris yang wajar dan hindari teks penjelasan yang terlalu padat.

## 3. Struktur Navigasi

Navigasi utama yang disarankan:

- Dashboard
- Riwayat Akademik
- Mata Kuliah
- Jadwal Ujian
- Agent Akademik
- Pengaturan

Untuk prototipe satu halaman, navigasi dapat menggunakan anchor atau bagian halaman. Jangan membuat halaman yang tidak memiliki fungsi nyata hanya untuk memenuhi tampilan navigasi.

## 4. Struktur Halaman Dashboard

### 4.1 Header

Komponen:
- Logo atau nama Academia.
- Judul halaman.
- Nama/kode profil simulasi.
- Kontrol audio.
- Menu profil atau pilihan profil simulasi jika menggunakan lebih dari satu mahasiswa.

Informasi profil harus jelas menunjukkan bahwa data bersifat simulasi.

### 4.2 Filter semester

Tempatkan filter semester di dekat judul dashboard dan sebelum kartu indikator.

Komponen:
- Label "Pilih semester".
- Dropdown pilihan semester.
- Opsi "Semua semester" jika konteks visualisasi mendukung agregasi.

Perilaku:
- Saat semester dipilih, bagian yang bersifat per semester diperbarui.
- IPK kumulatif harus diberi label bahwa nilainya merupakan akumulasi sampai semester terpilih.
- SKS lulus kumulatif tidak boleh ditampilkan seolah-olah hanya milik semester aktif.
- Jika pengguna memilih semua semester, tampilkan tren lintas semester dan ringkasan kumulatif.

### 4.3 Kartu indikator akademik

Tampilkan empat kartu utama:

1. IPK
2. IP semester
3. SKS lulus
4. Kehadiran

Setiap kartu memuat:
- Label.
- Nilai utama.
- Keterangan periode atau sifat kumulatif.
- Ikon sederhana yang relevan.

Contoh tampilan:

| IPK | IP Semester |
|---|---|
| 3,42 | 3,60 |
| Kumulatif sampai semester terpilih | Semester aktif |

| SKS Lulus | Kehadiran |
|---|---|
| 84 SKS | 92% |
| Dari total kurikulum simulasi | Semester aktif |

Angka di atas hanya contoh visual. Nilai sebenarnya harus berasal dari dataset.

## 5. Rancangan Visualisasi

Minimal tiga bentuk visualisasi harus tersedia.

### 5.1 Grafik garis: Tren IP semester

Tujuan:
Memperlihatkan perubahan IP dari semester ke semester.

Elemen:
- Judul: "Tren Indeks Prestasi".
- Sumbu X: semester.
- Sumbu Y: IP.
- Rentang sumbu Y: 0,00 sampai 4,00.
- Titik data untuk setiap semester.
- Tooltip berisi semester dan nilai IP.
- Keterangan bahwa IP merupakan nilai per semester, bukan IPK.

Alasan:
Grafik garis cocok untuk data berurutan berdasarkan waktu. Pengguna dapat melihat pola kenaikan, penurunan, atau kestabilan IP.

Interaksi:
- Filter semester dapat menyorot atau membatasi periode.
- Hover atau tap pada titik menampilkan nilai rinci.
- Pada layar kecil, tooltip harus tetap mudah dibaca.

### 5.2 Diagram batang: Perbandingan SKS atau nilai

Pilihan yang direkomendasikan: diagram batang SKS per semester dengan dua seri:
- SKS ditempuh.
- SKS lulus.

Elemen:
- Judul: "Perbandingan SKS per Semester".
- Sumbu X: semester.
- Sumbu Y: jumlah SKS.
- Legenda dua seri.
- Tooltip untuk nilai masing-masing seri.

Alasan:
Diagram batang memudahkan perbandingan jumlah SKS antara semester dan memperlihatkan selisih antara SKS yang ditempuh dengan SKS yang lulus.

Alternatif:
Jika data nilai mata kuliah lebih lengkap, diagram batang dapat digunakan untuk membandingkan nilai beberapa mata kuliah. Jangan menampilkan dua metrik berbeda dalam satu grafik tanpa label dan skala yang jelas.

### 5.3 Kartu indikator: IPK, SKS lulus, dan kehadiran

Tujuan:
Memberikan ringkasan cepat untuk angka yang paling sering dicari.

Alasan:
Kartu indikator memudahkan pemindaian informasi. Pengguna tidak perlu menafsirkan grafik untuk mengetahui angka utama.

### 5.4 Aturan umum grafik

- Setiap grafik memiliki judul yang menjelaskan isi.
- Cantumkan label sumbu dan satuan.
- Gunakan legenda jika terdapat lebih dari satu seri.
- Gunakan tooltip untuk detail, bukan sebagai satu-satunya sumber informasi.
- Sediakan teks ringkasan di bawah grafik.
- Tampilkan empty state jika data belum tersedia.
- Hindari efek 3D dan dekorasi yang tidak menambah informasi.
- Jangan memotong skala secara menyesatkan.

## 6. Bagian Mata Kuliah yang Perlu Ditindaklanjuti

Bagian ini harus mudah ditemukan karena berisi informasi yang membutuhkan tindakan.

Judul yang disarankan: "Perlu Ditindaklanjuti".

Kolom tabel:
- Mata kuliah.
- Kode mata kuliah.
- SKS.
- Nilai terakhir.
- Status.
- Semester pengambilan.
- Tindakan atau keterangan.

Status ditampilkan sebagai label:
- Lulus.
- Belum lulus.
- Mengulang.
- Sedang ditempuh.

Prioritaskan mata kuliah berstatus "Mengulang" dan "Belum lulus". Jika tidak ada, tampilkan pesan positif seperti "Tidak ada mata kuliah yang perlu diulang pada data ini".

## 7. Bagian Kehadiran

Tampilkan:
- Persentase kehadiran.
- Jumlah hadir.
- Jumlah pertemuan yang telah berlangsung.
- Keterangan periode.
- Status berdasarkan aturan simulasi.

Contoh:
"11 dari 12 pertemuan, 92% kehadiran."

Gunakan progress bar sebagai elemen pendukung. Angka dan teks tetap harus tersedia agar informasi tidak bergantung pada warna atau panjang bar.

## 8. Bagian Jadwal Ujian

Judul: "Jadwal Ujian Terdekat".

Setiap item menampilkan:
- Nama mata kuliah.
- Jenis ujian.
- Hari dan tanggal.
- Waktu.
- Ruang atau lokasi.
- Penanda waktu, misalnya "Besok" atau "3 hari lagi", jika dapat dihitung dari tanggal sistem.

Urutkan berdasarkan waktu ujian terdekat.

Jika tidak ada jadwal, tampilkan empty state yang jelas. Jangan menampilkan jadwal yang sudah lewat sebagai jadwal mendatang.

## 9. Agent Akademik

### 9.1 Bentuk antarmuka

Gunakan panel percakapan atau floating panel yang dapat dibuka dan ditutup.

Komponen:
- Judul "Agent Akademik".
- Deskripsi singkat tentang kemampuan agent.
- Area riwayat percakapan.
- Input pertanyaan.
- Tombol kirim.
- Contoh pertanyaan cepat.
- Indikator proses saat agent menyiapkan jawaban.

### 9.2 Contoh pertanyaan cepat

- "Berapa IPK saya?"
- "Berapa SKS yang sudah saya tempuh?"
- "Mata kuliah apa yang perlu diulang?"
- "Kapan ujian saya berikutnya?"
- "Bagaimana kehadiran saya?"

### 9.3 Desain respons

Jawaban agent harus:
- Ringkas dan langsung menjawab pertanyaan.
- Menyebutkan periode jika relevan.
- Menampilkan daftar jika jawabannya lebih dari satu.
- Menjelaskan ketika data tidak tersedia.
- Tidak mengklaim melakukan perubahan data akademik.

Contoh respons tidak tersedia:
"Informasi dosen penguji belum tersedia pada data simulasi. Silakan periksa informasi resmi dari program studi."

## 10. Rancangan Audio dan Kontrol Mute

Komponen:
- Tombol audio on/off.
- Label status "Audio aktif" atau "Audio nonaktif".
- Tombol uji suara jika dibutuhkan.
- Indikator visual untuk pengingat.

Perilaku:
- Audio nonaktif secara default.
- Tidak ada autoplay saat halaman dibuka.
- Audio hanya diputar setelah pengguna mengaktifkan fitur dan terjadi peristiwa yang relevan.
- Tombol mute dapat digunakan kapan saja.
- Audio tidak mengulang terus-menerus.
- Pesan visual selalu menyertai audio.

Contoh suara:
"Pengingat, ujian Interaksi Manusia dan Komputer dijadwalkan besok pukul sembilan."

Hindari membacakan seluruh isi dashboard. Audio hanya untuk informasi yang membutuhkan perhatian.

## 11. Alur Pengguna

### 11.1 Melihat kondisi akademik

1. Pengguna membuka dashboard.
2. Pengguna melihat profil simulasi.
3. Pengguna memilih semester.
4. Pengguna membaca IPK dan IP semester.
5. Pengguna memeriksa tren IP dan SKS.
6. Pengguna melihat mata kuliah yang perlu ditindaklanjuti.

### 11.2 Memeriksa jadwal ujian

1. Pengguna membuka bagian jadwal ujian.
2. Pengguna melihat daftar jadwal terdekat.
3. Pengguna memeriksa tanggal, waktu, dan lokasi.
4. Jika audio aktif, aplikasi dapat memberikan pengingat sesuai ketentuan.

### 11.3 Bertanya kepada agent

1. Pengguna membuka panel agent.
2. Pengguna memilih contoh pertanyaan atau mengetik pertanyaan.
3. Pengguna mengirim pertanyaan.
4. Agent menampilkan jawaban berdasarkan data simulasi.
5. Jika data tidak tersedia, agent menjelaskan keterbatasannya.

## 12. Responsivitas

### Desktop: lebar 1024 px ke atas

- Gunakan sidebar atau navigasi horizontal.
- Kartu indikator dapat ditampilkan dalam empat kolom.
- Grafik dapat ditampilkan dua kolom.
- Tabel mata kuliah memiliki seluruh kolom penting.
- Agent dapat tampil sebagai panel samping atau floating panel.

### Tablet: lebar 768–1023 px

- Kartu indikator dua kolom.
- Grafik dua kolom jika ruang cukup, jika tidak gunakan satu kolom.
- Tabel dapat menggunakan horizontal scroll yang jelas.
- Agent menggunakan panel yang tidak menutupi konten utama.

### Mobile: lebar di bawah 768 px

- Gunakan satu kolom.
- Kartu indikator dua kolom jika masih terbaca, atau satu kolom pada layar sangat sempit.
- Grafik menggunakan tinggi yang cukup dan label yang tidak bertumpuk.
- Tabel dapat berubah menjadi daftar kartu atau horizontal scroll.
- Jadwal ujian disusun vertikal.
- Tombol agent tidak menutupi tombol atau informasi penting.
- Area sentuh tombol cukup besar.

## 13. Aksesibilitas dan Usability

- Gunakan kontras teks yang memadai.
- Sediakan focus state untuk navigasi keyboard.
- Gunakan label yang jelas pada input dan tombol.
- Ikon dekoratif tidak boleh menggantikan teks penting.
- Jangan menggunakan warna sebagai satu-satunya penanda status.
- Berikan pesan kesalahan yang menjelaskan cara memperbaiki input.
- Pastikan grafik memiliki ringkasan teks atau tabel data alternatif.
- Jangan memulai audio tanpa persetujuan atau interaksi pengguna.

## 14. Komponen UI yang Dibutuhkan

| Komponen | Fungsi |
|---|---|
| AppHeader | Identitas aplikasi dan kontrol global |
| SemesterFilter | Memilih semester |
| MetricCard | Menampilkan indikator akademik |
| GPATrendChart | Grafik tren IP |
| CreditComparisonChart | Grafik perbandingan SKS |
| CourseStatusTable | Daftar status mata kuliah |
| AttendanceSummary | Ringkasan kehadiran |
| ExamScheduleList | Daftar jadwal ujian |
| AcademicAgentPanel | Percakapan dengan agent |
| AudioPreferenceControl | Kontrol audio dan mute |
| EmptyState | Tampilan saat data tidak tersedia |
| LoadingState | Tampilan saat data sedang dimuat |
| ErrorState | Tampilan ketika terjadi kesalahan |

## 15. Microcopy

Gunakan bahasa yang sederhana dan konsisten.

| Kondisi | Teks |
|---|---|
| Tidak ada mata kuliah mengulang | "Tidak ada mata kuliah yang perlu diulang." |
| Jadwal kosong | "Belum ada jadwal ujian untuk periode ini." |
| Data grafik kosong | "Data belum tersedia untuk semester yang dipilih." |
| Audio mati | "Audio nonaktif." |
| Audio aktif | "Audio aktif." |
| Agent tidak mengetahui jawaban | "Informasi tersebut belum tersedia pada data akademik simulasi." |
| Gagal memuat data | "Data belum dapat dimuat. Coba lagi." |

## 16. Checklist Review Desain

- [ ] IPK terlihat tanpa perlu membuka halaman lain.
- [ ] IP semester dibedakan dari IPK.
- [ ] SKS lulus memiliki keterangan kumulatif atau periode.
- [ ] Tiga bentuk visualisasi tersedia.
- [ ] Grafik memiliki label dan penjelasan.
- [ ] Filter semester mudah ditemukan.
- [ ] Mata kuliah mengulang terlihat jelas.
- [ ] Jadwal ujian menampilkan tanggal, waktu, dan lokasi.
- [ ] Audio nonaktif secara default.
- [ ] Tombol mute mudah ditemukan.
- [ ] Agent memiliki contoh pertanyaan.
- [ ] Agent memiliki respons ketika data tidak tersedia.
- [ ] Tampilan dapat digunakan pada desktop dan ponsel.
- [ ] Informasi status tidak bergantung pada warna saja.

# ERD — Dashboard Pemantauan Akademik Mahasiswa

Dokumen ini adalah **model data logis** yang dipakai dashboard dan agent akademik.
Aplikasi saat ini **tidak memakai database fisik**: seluruh data simulasi didefinisikan sebagai
konstanta di `src/academic/mod.rs` (`STUDENT`, `SEMESTERS`, `RESULTS`, `ATTENDANCE`, `EXAMS`).
ERD ini menjadi rujukan jika data tersebut nanti dipindahkan ke tabel SQL.

```mermaid
erDiagram
    PROGRAM ||--o{ STUDENT : "menaungi"
    STUDENT ||--o{ RESULT : "memperoleh"
    COURSE ||--o{ RESULT : "dinilai pada"
    SEMESTER ||--o{ RESULT : "berlangsung pada"
    STUDENT ||--o{ ATTENDANCE : "memiliki"
    SEMESTER ||--o{ ATTENDANCE : "mencatat"
    COURSE ||--o{ EXAM : "diujikan"

    PROGRAM {
        string program_name PK "Nama program studi"
        int total_credits "Total SKS kelulusan (144)"
    }

    STUDENT {
        string simulation_code PK "Kode simulasi, mis. SIM-001"
        string display_name "Nama tampilan mahasiswa"
        string program_name FK "Program studi"
        int cohort_year "Tahun angkatan"
    }

    SEMESTER {
        string code PK "SEM-1 s.d. SEM-4"
        string label "Semester 1 s.d. Semester 4"
        string academic_year "Tahun akademik, mis. 2024/2025"
        int number "Urutan semester"
        string status "Selesai / Aktif"
    }

    COURSE {
        string code PK "Kode mata kuliah"
        string name "Nama mata kuliah"
        int credits "Bobot SKS"
    }

    RESULT {
        string id PK "Surrogate key"
        string simulation_code FK "Mahasiswa"
        string course_code FK "Mata kuliah"
        string semester_code FK "Semester tempuh"
        string grade "Nilai huruf (A, B+, D, ...)"
        float grade_point "Poin nilai (0-4)"
        string status "Lulus / Belum lulus / Mengulang"
        int attempt_number "Percobaan ke-n untuk mata kuliah yang sama"
    }

    ATTENDANCE {
        string simulation_code FK "Mahasiswa"
        string semester_code FK "Semester"
        int total_meetings "Total pertemuan"
        int attended_meetings "Jumlah kehadiran"
    }

    EXAM {
        string id PK "Surrogate key"
        string course_code FK "Mata kuliah"
        string exam_type "Ujian Akhir Semester / Ujian Susulan"
        int offset_days "Jarak hari dari hari ini"
        time start_time "Jam mulai"
        time end_time "Jam selesai"
        string room "Ruang ujian"
        string status "Terjadwal / Dibatalkan"
    }
```

## Entitas

| Entitas | Sumber di kode | Keterangan |
| --- | --- | --- |
| `PROGRAM` | `STUDENT.program_name`, `PROGRAM_TOTAL_CREDITS` | Program studi mahasiswa dan total SKS kelulusan. |
| `STUDENT` | `StudentProfile` / `STUDENT` | Profil mahasiswa simulasi (satu profil lintas semester). |
| `SEMESTER` | `SemesterInfo` / `SEMESTERS` | Semester yang ditempuh, termasuk status aktif. |
| `COURSE` | Diturunkan dari `ResultInfo.course_code`, `course_name`, `credits` | Master mata kuliah. Di kode, nama dan SKS masih didenormalisasi di setiap hasil. |
| `RESULT` | `ResultInfo` / `RESULTS` | Hasil studi per percobaan. Satu mata kuliah bisa punya beberapa baris (mengulang). |
| `ATTENDANCE` | `AttendanceInfo` / `ATTENDANCE` | Rekap kehadiran per mahasiswa per semester. |
| `EXAM` | `ExamInfo` / `EXAMS` | Jadwal ujian. Tanggal disimpan sebagai `offset_days` relatif terhadap hari ini. |

## Kardinalitas dan Aturan

- **PROGRAM 1 — N STUDENT**: satu program studi menaungi banyak mahasiswa.
- **STUDENT 1 — N RESULT**, **COURSE 1 — N RESULT**, **SEMESTER 1 — N RESULT**: satu hasil selalu milik satu mahasiswa, satu mata kuliah, dan satu semester.
- `RESULT` unik pada kombinasi **(simulation_code, course_code, attempt_number)**. Contoh: `MK101` punya attempt 1 (SEM-1, D) dan attempt 2 (SEM-2, B).
- **STUDENT 1 — N ATTENDANCE**, **SEMESTER 1 — N ATTENDANCE**, dengan primary key gabungan **(simulation_code, semester_code)**: satu rekap kehadiran per mahasiswa per semester.
- **COURSE 1 — N EXAM**: satu mata kuliah dapat memiliki beberapa jenis ujian.
- `EXAM` belum menyimpan `semester_code`; semester mengikuti penawaran mata kuliah. Jika data diperluas ke banyak angkatan, tambahkan `semester_code` (FK) ke `EXAM`.

## Atribut Turunan (tidak disimpan)

Nilai berikut dihitung saat runtime oleh `src/academic/mod.rs`, bukan kolom tabel:

| Nilai | Rumus / aturan |
| --- | --- |
| `Semester.gpa` | Rata-rata `grade_point` berbobot `credits` dari `RESULT` pada semester itu. |
| `Semester.cumulative_gpa` | Sama, tetapi memakai attempt terbaru per `course_code` sampai semester tersebut. |
| `credits_taken` / `cumulative_credits_taken` | Jumlah `credits` per semester / kumulatif sampai semester itu. |
| `credits_passed` / `cumulative_credits_passed` | Jumlah `credits` dengan `grade_point >= 2.0`. |
| `focus_courses` | Attempt terbaru yang belum lulus (`grade_point < 2.0`). |
| `Attendance.percentage` | `attended_meetings / total_meetings * 100`. |
| `Attendance.status` | Baik / Perlu perhatian berdasarkan persentase. |
| `Exam.exam_date`, `Exam.days_until` | Dihitung dari `offset_days` terhadap tanggal hari ini. |

## Lampiran: DDL Referensi (SQLite)

Hanya referensi logis; aplikasi belum menjalankan migrasi ini.

```sql
CREATE TABLE programs (
    program_name  TEXT PRIMARY KEY,
    total_credits INTEGER NOT NULL
);

CREATE TABLE students (
    simulation_code TEXT PRIMARY KEY,
    display_name    TEXT NOT NULL,
    program_name    TEXT NOT NULL REFERENCES programs(program_name),
    cohort_year     INTEGER NOT NULL
);

CREATE TABLE semesters (
    code          TEXT PRIMARY KEY,
    label         TEXT NOT NULL,
    academic_year TEXT NOT NULL,
    number        INTEGER NOT NULL,
    status        TEXT NOT NULL
);

CREATE TABLE courses (
    code    TEXT PRIMARY KEY,
    name    TEXT NOT NULL,
    credits INTEGER NOT NULL
);

CREATE TABLE results (
    id              TEXT PRIMARY KEY,
    simulation_code TEXT NOT NULL REFERENCES students(simulation_code),
    course_code     TEXT NOT NULL REFERENCES courses(code),
    semester_code   TEXT NOT NULL REFERENCES semesters(code),
    grade           TEXT NOT NULL,
    grade_point     REAL NOT NULL,
    status          TEXT NOT NULL,
    attempt_number  INTEGER NOT NULL,
    UNIQUE (simulation_code, course_code, attempt_number)
);

CREATE TABLE attendance (
    simulation_code   TEXT NOT NULL REFERENCES students(simulation_code),
    semester_code     TEXT NOT NULL REFERENCES semesters(code),
    total_meetings    INTEGER NOT NULL,
    attended_meetings INTEGER NOT NULL,
    PRIMARY KEY (simulation_code, semester_code)
);

CREATE TABLE exams (
    id          TEXT PRIMARY KEY,
    course_code TEXT NOT NULL REFERENCES courses(code),
    exam_type   TEXT NOT NULL,
    offset_days INTEGER NOT NULL,
    start_time  TEXT NOT NULL,
    end_time    TEXT NOT NULL,
    room        TEXT NOT NULL,
    status      TEXT NOT NULL
);
```

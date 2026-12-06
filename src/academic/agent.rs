use serde::Serialize;

use super::{CourseView, Overview, SemesterView, format_number, overview};

#[derive(Debug, Serialize)]
pub struct AgentReply {
    pub intent: String,
    pub answer: String,
}

pub fn answer(question: &str, semester_code: &str) -> AgentReply {
    let overview = overview();
    let normalized = normalize(question);
    let target = target_semester(&overview, &normalized, semester_code);

    let intent = detect_intent(&normalized);
    let reply = match intent {
        Intent::Lecturer => lecturer_reply(),
        Intent::Gpa => gpa_reply(target),
        Intent::SemesterGpa => semester_gpa_reply(target),
        Intent::CreditsTaken => credits_taken_reply(target),
        Intent::CreditsPassed => credits_passed_reply(target),
        Intent::CreditsSummary => credits_summary_reply(target),
        Intent::Retake => course_status_reply(target, true),
        Intent::NotPassed => course_status_reply(target, false),
        Intent::Attendance => attendance_reply(target),
        Intent::Exam => exam_reply(&overview),
        Intent::Unknown => unknown_reply(),
    };

    AgentReply {
        intent: intent.name().to_owned(),
        answer: reply,
    }
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum Intent {
    Lecturer,
    Gpa,
    SemesterGpa,
    CreditsTaken,
    CreditsPassed,
    CreditsSummary,
    Retake,
    NotPassed,
    Attendance,
    Exam,
    Unknown,
}

impl Intent {
    fn name(self) -> &'static str {
        match self {
            Intent::Lecturer => "lecturer",
            Intent::Gpa => "gpa",
            Intent::SemesterGpa => "semester_gpa",
            Intent::CreditsTaken => "credits_taken",
            Intent::CreditsPassed => "credits_passed",
            Intent::CreditsSummary => "credits_summary",
            Intent::Retake => "retake",
            Intent::NotPassed => "not_passed",
            Intent::Attendance => "attendance",
            Intent::Exam => "exam",
            Intent::Unknown => "unknown",
        }
    }
}

fn detect_intent(question: &str) -> Intent {
    if question.contains("dosen") || question.contains("penguji") || question.contains("pembimbing") {
        return Intent::Lecturer;
    }

    if question.contains("ipk") || question.contains("indeks prestasi kumulatif") {
        return Intent::Gpa;
    }

    if question.contains("hadir") || question.contains("kehadiran") || question.contains("absensi") || has_word(question, "absen") {
        return Intent::Attendance;
    }

    if question.contains("sks") && question.contains("lulus") {
        return Intent::CreditsPassed;
    }

    if question.contains("sks")
        && (question.contains("tempuh")
            || question.contains("ditempuh")
            || question.contains("ambil")
            || question.contains("sudah"))
    {
        return Intent::CreditsTaken;
    }

    if question.contains("sks") {
        return Intent::CreditsSummary;
    }

    if has_word(question, "ip") || question.contains("indeks prestasi semester") {
        return Intent::SemesterGpa;
    }

    if question.contains("ulang") {
        return Intent::Retake;
    }

    if question.contains("belum lulus") || question.contains("tidak lulus") || question.contains("gagal") {
        return Intent::NotPassed;
    }

    if question.contains("ujian") || has_word(question, "jadwal") {
        return Intent::Exam;
    }

    Intent::Unknown
}

fn target_semester<'a>(overview: &'a Overview, question: &str, semester_code: &str) -> &'a SemesterView {
    let default = overview
        .semesters
        .iter()
        .position(|semester| semester.code == semester_code)
        .unwrap_or(overview.semesters.len().saturating_sub(1));

    let index = detected_semester_number(question)
        .and_then(|number| overview.semesters.iter().position(|semester| semester.number == number))
        .unwrap_or(default);

    &overview.semesters[index]
}

fn detected_semester_number(question: &str) -> Option<u32> {
    let tokens: Vec<&str> = question.split(' ').collect();

    for (index, token) in tokens.iter().enumerate() {
        if *token == "semester" {
            if let Some(next) = tokens.get(index + 1) {
                if let Some(number) = semester_word(next) {
                    return Some(number);
                }
            }
        }
    }

    None
}

fn semester_word(token: &str) -> Option<u32> {
    match token {
        "1" | "satu" | "i" => Some(1),
        "2" | "dua" | "ii" => Some(2),
        "3" | "tiga" | "iii" => Some(3),
        "4" | "empat" | "iv" => Some(4),
        _ => None,
    }
}

fn gpa_reply(semester: &SemesterView) -> String {
    format!(
        "IPK Anda saat ini {} berdasarkan data simulasi, dihitung kumulatif sampai {}.",
        format_number(semester.cumulative_gpa),
        semester.label
    )
}

fn semester_gpa_reply(semester: &SemesterView) -> String {
    format!(
        "IP Anda pada {} adalah {}. IPK kumulatif sampai semester ini {}.",
        semester.label,
        format_number(semester.gpa),
        format_number(semester.cumulative_gpa)
    )
}

fn credits_taken_reply(semester: &SemesterView) -> String {
    format!(
        "Anda telah menempuh {} SKS kumulatif sampai {}. Sebanyak {} SKS sudah dinyatakan lulus.",
        semester.cumulative_credits_taken, semester.label, semester.cumulative_credits_passed
    )
}

fn credits_passed_reply(semester: &SemesterView) -> String {
    format!(
        "Anda telah lulus {} SKS dari {} SKS yang ditempuh sampai {}.",
        semester.cumulative_credits_passed, semester.cumulative_credits_taken, semester.label
    )
}

fn credits_summary_reply(semester: &SemesterView) -> String {
    format!(
        "Sampai {}, Anda menempuh {} SKS dan {} SKS di antaranya sudah lulus.",
        semester.label, semester.cumulative_credits_taken, semester.cumulative_credits_passed
    )
}

fn course_status_reply(semester: &SemesterView, retake_only: bool) -> String {
    let courses: Vec<&CourseView> = semester
        .focus_courses
        .iter()
        .filter(|course| !retake_only || course.status == "Mengulang")
        .collect();

    if courses.is_empty() {
        if retake_only {
            return format!("Tidak ada mata kuliah berstatus mengulang sampai {}.", semester.label);
        }

        return format!("Tidak ada mata kuliah yang belum lulus sampai {}.", semester.label);
    }

    let phrases = human_list(&summarize_courses(&courses));

    if retake_only {
        format!("Mata kuliah yang perlu diulang sampai {}: {}.", semester.label, phrases)
    } else {
        format!(
            "Mata kuliah yang belum lulus atau perlu ditindaklanjuti sampai {}: {}.",
            semester.label, phrases
        )
    }
}

fn summarize_courses(courses: &[&CourseView]) -> Vec<String> {
    courses
        .iter()
        .map(|course| format!("{} (nilai {}, status {})", course.name, course.grade, course.status))
        .collect()
}

fn attendance_reply(semester: &SemesterView) -> String {
    let attendance = &semester.attendance;

    if attendance.total_meetings == 0 {
        return format!("Data kehadiran untuk {} belum tersedia.", semester.label);
    }

    format!(
        "Kehadiran Anda pada {} sebesar {}% ({} dari {} pertemuan), status {}.",
        semester.label,
        format_number(attendance.percentage),
        attendance.attended,
        attendance.total_meetings,
        attendance.status
    )
}

fn exam_reply(overview: &Overview) -> String {
    let next = overview
        .exams
        .iter()
        .filter(|exam| exam.days_until >= 0 && exam.status != "Dibatalkan")
        .min_by_key(|exam| exam.days_until);

    let Some(exam) = next else {
        return "Belum ada jadwal ujian mendatang pada data akademik simulasi.".to_owned();
    };

    format!(
        "Ujian berikutnya adalah {} ({}) pada {} pukul {}–{} di {}.",
        exam.course_name,
        exam.exam_type,
        exam.date_label,
        exam.start_time.replace(':', "."),
        exam.end_time.replace(':', "."),
        exam.room
    )
}

fn lecturer_reply() -> String {
    "Informasi dosen penguji belum tersedia pada data akademik simulasi. Saya dapat membantu memeriksa IPK, SKS, mata kuliah yang perlu diulang, kehadiran, dan jadwal ujian.".to_owned()
}

fn unknown_reply() -> String {
    "Maaf, saya belum memahami pertanyaan tersebut. Saya dapat membantu tentang IPK, IP semester, SKS ditempuh atau lulus, mata kuliah yang perlu diulang, kehadiran, dan jadwal ujian.".to_owned()
}

fn human_list(items: &[String]) -> String {
    match items {
        [] => String::new(),
        [only] => only.clone(),
        _ => {
            let last = items.len() - 1;
            format!("{} dan {}", items[..last].join(", "), items[last])
        }
    }
}

fn has_word(question: &str, word: &str) -> bool {
    question.split(' ').any(|token| token == word)
}

fn normalize(question: &str) -> String {
    let cleaned: String = question
        .chars()
        .map(|character| {
            if character.is_alphanumeric() {
                character.to_ascii_lowercase()
            } else {
                ' '
            }
        })
        .collect();

    cleaned.split_whitespace().collect::<Vec<_>>().join(" ")
}

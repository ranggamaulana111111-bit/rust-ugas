use laravel::time::{Dates, ToSpan};
use serde::Serialize;

pub mod agent;

const PASSING_POINT: f64 = 2.0;

const STUDENT: StudentProfile = StudentProfile {
    simulation_code: "SIM-001",
    display_name: "Mahasiswa Simulasi 01",
    program_name: "Sistem Informasi",
    cohort_year: 2024,
};

const PROGRAM_TOTAL_CREDITS: u32 = 144;

const SEMESTERS: &[SemesterInfo] = &[
    SemesterInfo {
        code: "SEM-1",
        label: "Semester 1",
        academic_year: "2024/2025",
        number: 1,
        status: "Selesai",
    },
    SemesterInfo {
        code: "SEM-2",
        label: "Semester 2",
        academic_year: "2024/2025",
        number: 2,
        status: "Selesai",
    },
    SemesterInfo {
        code: "SEM-3",
        label: "Semester 3",
        academic_year: "2025/2026",
        number: 3,
        status: "Selesai",
    },
    SemesterInfo {
        code: "SEM-4",
        label: "Semester 4",
        academic_year: "2025/2026",
        number: 4,
        status: "Aktif",
    },
];

const RESULTS: &[ResultInfo] = &[
    ResultInfo {
        course_code: "SI101",
        course_name: "Pengantar Sistem Informasi",
        credits: 3,
        semester_code: "SEM-1",
        grade: "A",
        grade_point: 4.0,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "SI102",
        course_name: "Algoritma dan Pemrograman",
        credits: 3,
        semester_code: "SEM-1",
        grade: "B+",
        grade_point: 3.3,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "MK101",
        course_name: "Matematika Diskrit",
        credits: 3,
        semester_code: "SEM-1",
        grade: "D",
        grade_point: 1.0,
        status: "Belum lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "SI103",
        course_name: "Logika Informatika",
        credits: 3,
        semester_code: "SEM-1",
        grade: "A-",
        grade_point: 3.7,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "UN101",
        course_name: "Pendidikan Pancasila",
        credits: 2,
        semester_code: "SEM-1",
        grade: "A",
        grade_point: 4.0,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "MK101",
        course_name: "Matematika Diskrit",
        credits: 3,
        semester_code: "SEM-2",
        grade: "B",
        grade_point: 3.0,
        status: "Lulus",
        attempt_number: 2,
    },
    ResultInfo {
        course_code: "SI104",
        course_name: "Struktur Data",
        credits: 3,
        semester_code: "SEM-2",
        grade: "B+",
        grade_point: 3.3,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "SI105",
        course_name: "Sistem Basis Data",
        credits: 3,
        semester_code: "SEM-2",
        grade: "A-",
        grade_point: 3.7,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "SI106",
        course_name: "Pemrograman Web",
        credits: 3,
        semester_code: "SEM-2",
        grade: "A",
        grade_point: 4.0,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "UN102",
        course_name: "Bahasa Indonesia",
        credits: 2,
        semester_code: "SEM-2",
        grade: "A",
        grade_point: 4.0,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "SI201",
        course_name: "Basis Data Lanjut",
        credits: 3,
        semester_code: "SEM-3",
        grade: "D",
        grade_point: 1.0,
        status: "Mengulang",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "SI202",
        course_name: "Jaringan Komputer",
        credits: 3,
        semester_code: "SEM-3",
        grade: "D",
        grade_point: 1.0,
        status: "Belum lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "SI203",
        course_name: "Interaksi Manusia dan Komputer",
        credits: 3,
        semester_code: "SEM-3",
        grade: "A",
        grade_point: 4.0,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "SI204",
        course_name: "Analisis Proses Bisnis",
        credits: 3,
        semester_code: "SEM-3",
        grade: "A-",
        grade_point: 3.7,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "SI205",
        course_name: "Pemrograman Berorientasi Objek",
        credits: 3,
        semester_code: "SEM-3",
        grade: "A-",
        grade_point: 3.7,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "SI206",
        course_name: "Keamanan Informasi",
        credits: 3,
        semester_code: "SEM-4",
        grade: "A-",
        grade_point: 3.7,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "SI207",
        course_name: "Manajemen Proyek Sistem Informasi",
        credits: 3,
        semester_code: "SEM-4",
        grade: "A-",
        grade_point: 3.7,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "SI208",
        course_name: "Data Mining",
        credits: 3,
        semester_code: "SEM-4",
        grade: "A",
        grade_point: 4.0,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "SI209",
        course_name: "Pengembangan Aplikasi Mobile",
        credits: 3,
        semester_code: "SEM-4",
        grade: "B+",
        grade_point: 3.3,
        status: "Lulus",
        attempt_number: 1,
    },
    ResultInfo {
        course_code: "SI210",
        course_name: "Etika Profesi",
        credits: 3,
        semester_code: "SEM-4",
        grade: "A-",
        grade_point: 3.7,
        status: "Lulus",
        attempt_number: 1,
    },
];

const ATTENDANCE: &[AttendanceInfo] = &[
    AttendanceInfo {
        semester_code: "SEM-1",
        total_meetings: 16,
        attended_meetings: 15,
    },
    AttendanceInfo {
        semester_code: "SEM-2",
        total_meetings: 16,
        attended_meetings: 16,
    },
    AttendanceInfo {
        semester_code: "SEM-3",
        total_meetings: 16,
        attended_meetings: 13,
    },
    AttendanceInfo {
        semester_code: "SEM-4",
        total_meetings: 12,
        attended_meetings: 11,
    },
];

const EXAMS: &[ExamInfo] = &[
    ExamInfo {
        course_code: "SI203",
        course_name: "Interaksi Manusia dan Komputer",
        exam_type: "Ujian Akhir Semester",
        offset_days: 6,
        start_time: "09:00",
        end_time: "11:00",
        room: "Lab Komputer 1",
        status: "Terjadwal",
    },
    ExamInfo {
        course_code: "SI201",
        course_name: "Basis Data Lanjut",
        exam_type: "Ujian Akhir Semester",
        offset_days: 8,
        start_time: "13:00",
        end_time: "15:00",
        room: "Ruang 2.3",
        status: "Terjadwal",
    },
    ExamInfo {
        course_code: "SI202",
        course_name: "Jaringan Komputer",
        exam_type: "Ujian Akhir Semester",
        offset_days: 10,
        start_time: "08:00",
        end_time: "10:00",
        room: "Lab Jaringan",
        status: "Terjadwal",
    },
    ExamInfo {
        course_code: "SI204",
        course_name: "Analisis Proses Bisnis",
        exam_type: "Ujian Susulan",
        offset_days: 5,
        start_time: "15:30",
        end_time: "17:00",
        room: "Ruang 1.1",
        status: "Dibatalkan",
    },
    ExamInfo {
        course_code: "SI101",
        course_name: "Pengantar Sistem Informasi",
        exam_type: "Ujian Akhir Semester",
        offset_days: -3,
        start_time: "09:00",
        end_time: "11:00",
        room: "Lab Komputer 1",
        status: "Terjadwal",
    },
];

#[derive(Clone, Copy)]
struct StudentProfile {
    simulation_code: &'static str,
    display_name: &'static str,
    program_name: &'static str,
    cohort_year: u32,
}

#[derive(Clone, Copy)]
struct SemesterInfo {
    code: &'static str,
    label: &'static str,
    academic_year: &'static str,
    number: u32,
    status: &'static str,
}

#[derive(Clone, Copy)]
struct ResultInfo {
    course_code: &'static str,
    course_name: &'static str,
    credits: u32,
    semester_code: &'static str,
    grade: &'static str,
    grade_point: f64,
    status: &'static str,
    attempt_number: u32,
}

#[derive(Clone, Copy)]
struct AttendanceInfo {
    semester_code: &'static str,
    total_meetings: u32,
    attended_meetings: u32,
}

#[derive(Clone, Copy)]
struct ExamInfo {
    course_code: &'static str,
    course_name: &'static str,
    exam_type: &'static str,
    offset_days: i64,
    start_time: &'static str,
    end_time: &'static str,
    room: &'static str,
    status: &'static str,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Overview {
    pub student: Student,
    pub active_semester: String,
    pub program_total_credits: u32,
    pub semesters: Vec<SemesterView>,
    pub exams: Vec<ExamView>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Student {
    pub simulation_code: String,
    pub display_name: String,
    pub program_name: String,
    pub cohort_year: u32,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SemesterView {
    pub code: String,
    pub label: String,
    pub academic_year: String,
    pub number: u32,
    pub status: String,
    pub gpa: f64,
    pub credits_taken: u32,
    pub credits_passed: u32,
    pub cumulative_gpa: f64,
    pub cumulative_credits_taken: u32,
    pub cumulative_credits_passed: u32,
    pub attendance: Attendance,
    pub courses: Vec<CourseView>,
    pub focus_courses: Vec<CourseView>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Attendance {
    pub total_meetings: u32,
    pub attended: u32,
    pub percentage: f64,
    pub status: String,
}

#[derive(Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct CourseView {
    pub code: String,
    pub name: String,
    pub credits: u32,
    pub semester_code: String,
    pub semester_label: String,
    pub grade: String,
    pub grade_point: Option<f64>,
    pub status: String,
    pub attempt_number: u32,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ExamView {
    pub course_name: String,
    pub course_code: String,
    pub exam_type: String,
    pub exam_date: String,
    pub date_label: String,
    pub start_time: String,
    pub end_time: String,
    pub room: String,
    pub status: String,
    pub days_until: i64,
}

pub fn overview() -> Overview {
    overview_on(laravel::time::today())
}

fn overview_on(today: laravel::time::civil::Date) -> Overview {
    let semesters: Vec<SemesterView> = SEMESTERS
        .iter()
        .enumerate()
        .map(|(index, semester)| semester_view(semester, index))
        .collect();

    let active_semester = SEMESTERS
        .last()
        .map(|semester| semester.code.to_owned())
        .unwrap_or_default();

    Overview {
        student: Student {
            simulation_code: STUDENT.simulation_code.to_owned(),
            display_name: STUDENT.display_name.to_owned(),
            program_name: STUDENT.program_name.to_owned(),
            cohort_year: STUDENT.cohort_year,
        },
        active_semester,
        program_total_credits: PROGRAM_TOTAL_CREDITS,
        semesters,
        exams: exam_views(today),
    }
}

fn semester_by_code(code: &str) -> Option<&'static SemesterInfo> {
    SEMESTERS.iter().find(|semester| semester.code == code)
}

fn semester_view(semester: &SemesterInfo, index: usize) -> SemesterView {
    let results: Vec<&ResultInfo> = RESULTS
        .iter()
        .filter(|result| result.semester_code == semester.code)
        .collect();

    let credits_taken: u32 = results.iter().map(|result| result.credits).sum();
    let credits_passed: u32 = results
        .iter()
        .filter(|result| is_passing(result.grade_point))
        .map(|result| result.credits)
        .sum();

    let latest = latest_attempts(index);
    let cumulative_credits_taken: u32 = latest.iter().map(|result| result.credits).sum();
    let cumulative_credits_passed: u32 = latest
        .iter()
        .filter(|result| is_passing(result.grade_point))
        .map(|result| result.credits)
        .sum();

    SemesterView {
        code: semester.code.to_owned(),
        label: semester.label.to_owned(),
        academic_year: semester.academic_year.to_owned(),
        number: semester.number,
        status: semester.status.to_owned(),
        gpa: weighted_gpa(&results),
        credits_taken,
        credits_passed,
        cumulative_gpa: weighted_gpa(&latest),
        cumulative_credits_taken,
        cumulative_credits_passed,
        attendance: attendance_view(semester.code),
        courses: results.iter().map(|result| course_view(result)).collect(),
        focus_courses: focus_views(&latest),
    }
}

fn latest_attempts(through_index: usize) -> Vec<&'static ResultInfo> {
    let through = SEMESTERS[through_index].number;
    let mut latest: std::collections::BTreeMap<&'static str, &'static ResultInfo> = std::collections::BTreeMap::new();

    for result in RESULTS {
        let Some(semester) = semester_by_code(result.semester_code) else {
            continue;
        };

        if semester.number <= through {
            latest.insert(result.course_code, result);
        }
    }

    latest.into_values().collect()
}

fn focus_views(latest: &[&'static ResultInfo]) -> Vec<CourseView> {
    let mut focus: Vec<&ResultInfo> = latest
        .iter()
        .copied()
        .filter(|result| !is_passing(result.grade_point))
        .filter(|result| result.status != "Sedang ditempuh")
        .collect();

    focus.sort_by(|a, b| {
        let a_semester = semester_by_code(a.semester_code).map(|s| s.number).unwrap_or(0);
        let b_semester = semester_by_code(b.semester_code).map(|s| s.number).unwrap_or(0);
        a_semester.cmp(&b_semester).then(a.course_name.cmp(b.course_name))
    });

    focus.iter().map(|result| course_view(result)).collect()
}

fn weighted_gpa(results: &[&ResultInfo]) -> f64 {
    let total_credits: u32 = results.iter().map(|result| result.credits).sum();
    if total_credits == 0 {
        return 0.0;
    }

    let total_points: f64 = results
        .iter()
        .map(|result| result.grade_point * f64::from(result.credits))
        .sum();

    total_points / f64::from(total_credits)
}

fn course_view(result: &ResultInfo) -> CourseView {
    let semester = semester_by_code(result.semester_code);

    CourseView {
        code: result.course_code.to_owned(),
        name: result.course_name.to_owned(),
        credits: result.credits,
        semester_code: result.semester_code.to_owned(),
        semester_label: semester.map(|s| s.label.to_owned()).unwrap_or_default(),
        grade: result.grade.to_owned(),
        grade_point: Some(result.grade_point),
        status: result.status.to_owned(),
        attempt_number: result.attempt_number,
    }
}

fn attendance_view(code: &str) -> Attendance {
    let record = ATTENDANCE.iter().find(|item| item.semester_code == code);

    let (total_meetings, attended) = record
        .map(|item| (item.total_meetings, item.attended_meetings))
        .unwrap_or((0, 0));

    let percentage = if total_meetings == 0 {
        0.0
    } else {
        (f64::from(attended) / f64::from(total_meetings)) * 100.0
    };

    Attendance {
        total_meetings,
        attended,
        percentage,
        status: attendance_status(percentage, total_meetings),
    }
}

fn attendance_status(percentage: f64, total_meetings: u32) -> String {
    if total_meetings == 0 {
        return "Data belum tersedia".to_owned();
    }

    if percentage >= 85.0 {
        "Baik".to_owned()
    } else if percentage >= 75.0 {
        "Cukup".to_owned()
    } else {
        "Perlu perhatian".to_owned()
    }
}

fn exam_views(today: laravel::time::civil::Date) -> Vec<ExamView> {
    let mut exams: Vec<ExamView> = EXAMS
        .iter()
        .map(|exam| {
            let date = today.plus(exam.offset_days.days());

            ExamView {
                course_name: exam.course_name.to_owned(),
                course_code: exam.course_code.to_owned(),
                exam_type: exam.exam_type.to_owned(),
                exam_date: date.format("%Y-%m-%d").to_string(),
                date_label: indonesian_date(date),
                start_time: exam.start_time.to_owned(),
                end_time: exam.end_time.to_owned(),
                room: exam.room.to_owned(),
                status: exam.status.to_owned(),
                days_until: exam.offset_days,
            }
        })
        .collect();

    exams.sort_by_key(|exam| exam.days_until);
    exams
}

fn indonesian_date(date: laravel::time::civil::Date) -> String {
    const MONTHS: [&str; 12] = [
        "Januari",
        "Februari",
        "Maret",
        "April",
        "Mei",
        "Juni",
        "Juli",
        "Agustus",
        "September",
        "Oktober",
        "November",
        "Desember",
    ];

    let month = usize::try_from(date.month()).unwrap_or(1);
    let name = MONTHS.get(month.saturating_sub(1)).copied().unwrap_or("");

    format!("{} {} {}", date.day(), name, date.year())
}

fn is_passing(grade_point: f64) -> bool {
    grade_point >= PASSING_POINT
}

pub fn format_number(value: f64) -> String {
    format!("{value:.2}").replace('.', ",")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn overview_has_expected_totals() {
        let overview = overview_on(laravel::time::civil::date(2026, 6, 12));
        let active = overview.semesters.last().expect("active semester");

        assert_eq!(overview.student.simulation_code, "SIM-001");
        assert_eq!(overview.active_semester, "SEM-4");
        assert_eq!(active.cumulative_credits_taken, 55);
        assert_eq!(active.cumulative_credits_passed, 49);
        assert_eq!(format_number(active.cumulative_gpa), "3,39");
    }

    #[test]
    fn semester_gpa_and_retake_are_computed() {
        let overview = overview_on(laravel::time::civil::date(2026, 6, 12));
        let sem3 = &overview.semesters[2];
        let sem2 = &overview.semesters[1];

        assert_eq!(format_number(sem3.gpa), "2,68");
        assert_eq!(format_number(sem2.gpa), "3,57");
        assert_eq!(sem3.focus_courses.len(), 2);
        assert!(
            sem3.focus_courses
                .iter()
                .any(|c| c.name == "Basis Data Lanjut" && c.status == "Mengulang")
        );
        assert!(
            sem3.focus_courses
                .iter()
                .any(|c| c.name == "Jaringan Komputer" && c.status == "Belum lulus")
        );
    }

    #[test]
    fn exams_are_sorted_and_relative() {
        let exams = exam_views(laravel::time::civil::date(2026, 6, 12));
        assert!(exams.windows(2).all(|pair| pair[0].days_until <= pair[1].days_until));
        assert!(
            exams
                .iter()
                .any(|exam| exam.course_name == "Pengantar Sistem Informasi" && exam.days_until == -3)
        );
    }
}

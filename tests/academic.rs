use laravel::testing::prelude::*;

#[laravel::test]
async fn dashboard_renders_academic_overview(app: Application) {
    app.get("/")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Dashboard")
        .has("overview");
}

#[laravel::test]
async fn agent_reports_gpa(app: Application) {
    app.get("/api/agent?q=Berapa%20IPK%20saya%3F&semester=SEM-4")
        .await
        .assert_ok()
        .assert_json(json!({
            "intent": "gpa",
            "answer": "IPK Anda saat ini 3,39 berdasarkan data simulasi, dihitung kumulatif sampai Semester 4."
        }));
}

#[laravel::test]
async fn agent_reports_semester_gpa(app: Application) {
    app.get("/api/agent?q=Berapa%20IP%20semester%203%3F&semester=SEM-4")
        .await
        .assert_ok()
        .assert_json(json!({
            "intent": "semester_gpa",
            "answer": "IP Anda pada Semester 3 adalah 2,68. IPK kumulatif sampai semester ini 3,28."
        }));
}

#[laravel::test]
async fn agent_reports_passed_credits(app: Application) {
    app.get("/api/agent?q=Berapa%20SKS%20yang%20sudah%20saya%20lulus%3F&semester=SEM-4")
        .await
        .assert_ok()
        .assert_json(json!({
            "intent": "credits_passed",
            "answer": "Anda telah lulus 49 SKS dari 55 SKS yang ditempuh sampai Semester 4."
        }));
}

#[laravel::test]
async fn agent_reports_retake_courses(app: Application) {
    app.get("/api/agent?q=Mata%20kuliah%20apa%20yang%20perlu%20diulang%3F&semester=SEM-4")
        .await
        .assert_ok()
        .assert_json(json!({
            "intent": "retake",
            "answer": "Mata kuliah yang perlu diulang sampai Semester 4: Basis Data Lanjut (nilai D, status Mengulang)."
        }));
}

#[laravel::test]
async fn agent_reports_attendance(app: Application) {
    app.get("/api/agent?q=Bagaimana%20kehadiran%20saya%3F&semester=SEM-4")
        .await
        .assert_ok()
        .assert_json(json!({
            "intent": "attendance",
            "answer": "Kehadiran Anda pada Semester 4 sebesar 91,67% (11 dari 12 pertemuan), status Baik."
        }));
}

#[laravel::test]
async fn agent_reports_next_exam(app: Application) {
    let response = app
        .get("/api/agent?q=Kapan%20ujian%20saya%20berikutnya%3F&semester=SEM-4")
        .await
        .assert_ok()
        .json();

    assert_eq!(response["intent"], "exam");
    let answer = response["answer"].as_str().unwrap();
    assert!(answer.contains("Interaksi Manusia dan Komputer"));
    assert!(answer.contains("09.00"));
    assert!(answer.contains("Lab Komputer 1"));
}

#[laravel::test]
async fn agent_handles_unknown_question(app: Application) {
    app.get("/api/agent?q=Siapa%20dosen%20penguji%20saya%3F&semester=SEM-4")
        .await
        .assert_ok()
        .assert_json(json!({
            "intent": "lecturer",
            "answer": "Informasi dosen penguji belum tersedia pada data akademik simulasi. Saya dapat membantu memeriksa IPK, SKS, mata kuliah yang perlu diulang, kehadiran, dan jadwal ujian."
        }));
}

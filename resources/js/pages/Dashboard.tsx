import { useState } from 'react';
import type { ReactNode } from 'react';

import { AgentPanel } from '@/components/academia/AgentPanel';
import { CreditComparisonChart, GpaTrendChart } from '@/components/academia/charts';
import { formatGpa, formatPercent, relativeDay } from '@/components/academia/format';
import type { Course, Exam, Overview } from '@/components/academia/types';

const STATUS_TONES: Record<string, { className: string; dot: string }> = {
    Lulus: { className: 'bg-green-50 text-green-700 ring-1 ring-green-200', dot: 'bg-green-600' },
    Baik: { className: 'bg-green-50 text-green-700 ring-1 ring-green-200', dot: 'bg-green-600' },
    Mengulang: { className: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200', dot: 'bg-amber-600' },
    Cukup: { className: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200', dot: 'bg-amber-600' },
    'Belum lulus': { className: 'bg-red-50 text-red-700 ring-1 ring-red-200', dot: 'bg-red-600' },
    'Perlu perhatian': { className: 'bg-red-50 text-red-700 ring-1 ring-red-200', dot: 'bg-red-600' },
    'Sedang ditempuh': { className: 'bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200', dot: 'bg-cyan-600' },
    Terjadwal: { className: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200', dot: 'bg-blue-600' },
    Aktif: { className: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200', dot: 'bg-blue-600' },
    Selesai: { className: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200', dot: 'bg-slate-400' },
    Dibatalkan: { className: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200', dot: 'bg-slate-400' },
};

function statusTone(status: string) {
    return STATUS_TONES[status] ?? {
        className: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200',
        dot: 'bg-slate-400',
    };
}

function StatusBadge({ status }: { status: string }) {
    const tone = statusTone(status);

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${tone.className}`}
        >
            <span className={`size-1.5 rounded-full ${tone.dot}`} aria-hidden />
            {status}
        </span>
    );
}

function MetricCard({
    label,
    value,
    note,
    icon,
}: {
    label: string;
    value: string;
    note: string;
    icon: ReactNode;
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
                <span className="text-blue-600">{icon}</span>
            </div>
            <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">{note}</p>
        </div>
    );
}

function IconGpa() {
    return (
        <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
            <path d="M4 19a8 8 0 1 1 16 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="m12 15 4-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="12" cy="15" r="1.5" fill="currentColor" />
        </svg>
    );
}

function IconSemester() {
    return (
        <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
            <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.8" />
            <path d="M8 3v4M16 3v4M4 10h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
    );
}

function IconCredits() {
    return (
        <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
            <path d="m4 6.5 8-3.5 8 3.5-8 3.5-8-3.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="m4 12 8 3.5L20 12M4 17.5 12 21l8-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
    );
}

function IconAttendance() {
    return (
        <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
            <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
            <path d="m8.5 12 2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function playChime() {
    if (typeof window === 'undefined' || typeof window.AudioContext === 'undefined') {
        return;
    }

    try {
        const context = new window.AudioContext();
        const now = context.currentTime;

        [660, 880].forEach((frequency, index) => {
            const oscillator = context.createOscillator();
            const gain = context.createGain();
            const start = now + index * 0.18;

            oscillator.type = 'sine';
            oscillator.frequency.value = frequency;

            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.exponentialRampToValueAtTime(0.08, start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);

            oscillator.connect(gain);
            gain.connect(context.destination);
            oscillator.start(start);
            oscillator.stop(start + 0.2);
        });

        window.setTimeout(() => {
            void context.close();
        }, 900);
    } catch {
        return;
    }
}

function ExamList({ exams }: { exams: Exam[] }) {
    if (exams.length === 0) {
        return (
            <p className="mt-4 rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
                Belum ada jadwal ujian untuk periode ini.
            </p>
        );
    }

    return (
        <ul className="mt-4 space-y-3">
            {exams.map((exam) => {
                const cancelled = exam.status === 'Dibatalkan';

                return (
                    <li
                        key={`${exam.courseCode}-${exam.examDate}-${exam.examType}`}
                        className={`rounded-xl border p-3 ${
                            cancelled ? 'border-slate-200 bg-slate-50' : 'border-slate-200 bg-white'
                        }`}
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                <p className={`font-medium ${cancelled ? 'text-slate-500' : 'text-slate-900'}`}>
                                    {exam.courseName}
                                </p>
                                <p className="text-xs text-slate-500">
                                    {exam.examType} · {exam.room}
                                </p>
                            </div>
                            {cancelled ? (
                                <StatusBadge status="Dibatalkan" />
                            ) : (
                                <span className="shrink-0 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
                                    {relativeDay(exam.daysUntil)}
                                </span>
                            )}
                        </div>
                        <p className="mt-2 text-sm text-slate-700">
                            {exam.dateLabel} · {exam.startTime.replace(':', '.')}–{exam.endTime.replace(':', '.')}
                        </p>
                    </li>
                );
            })}
        </ul>
    );
}

function FocusTable({ courses }: { courses: Course[] }) {
    if (courses.length === 0) {
        return (
            <p className="p-6 text-center text-sm text-slate-600">
                Tidak ada mata kuliah yang perlu diulang pada data ini.
            </p>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                        <th className="px-4 py-3 font-medium">Mata kuliah</th>
                        <th className="px-4 py-3 font-medium">Kode</th>
                        <th className="px-4 py-3 font-medium">SKS</th>
                        <th className="px-4 py-3 font-medium">Nilai terakhir</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                        <th className="px-4 py-3 font-medium">Semester</th>
                        <th className="px-4 py-3 font-medium">Tindakan</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {courses.map((course) => (
                        <tr key={`${course.code}-${course.semesterCode}`} className="hover:bg-slate-50">
                            <td className="px-4 py-3 font-medium text-slate-900">{course.name}</td>
                            <td className="px-4 py-3 text-slate-600">{course.code}</td>
                            <td className="px-4 py-3 text-slate-600">{course.credits}</td>
                            <td className="px-4 py-3">
                                <span
                                    className={`font-semibold ${
                                        course.gradePoint !== null && course.gradePoint < 2
                                            ? 'text-red-600'
                                            : 'text-slate-900'
                                    }`}
                                >
                                    {course.grade}
                                </span>
                            </td>
                            <td className="px-4 py-3">
                                <StatusBadge status={course.status} />
                            </td>
                            <td className="px-4 py-3 text-slate-600">{course.semesterLabel}</td>
                            <td className="px-4 py-3 text-slate-600">
                                {course.status === 'Mengulang'
                                    ? 'Rencanakan ulang bersama pembimbing'
                                    : 'Ambil kembali pada semester berikutnya'}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function CourseTable({ courses }: { courses: Course[] }) {
    if (courses.length === 0) {
        return (
            <p className="p-6 text-center text-sm text-slate-500">
                Data belum tersedia untuk semester yang dipilih.
            </p>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                        <th className="px-4 py-3 font-medium">Mata kuliah</th>
                        <th className="px-4 py-3 font-medium">Kode</th>
                        <th className="px-4 py-3 font-medium">SKS</th>
                        <th className="px-4 py-3 font-medium">Nilai</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                        <th className="px-4 py-3 font-medium">Semester</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {courses.map((course) => (
                        <tr key={`${course.code}-${course.semesterCode}`} className="hover:bg-slate-50">
                            <td className="px-4 py-3 font-medium text-slate-900">{course.name}</td>
                            <td className="px-4 py-3 text-slate-600">{course.code}</td>
                            <td className="px-4 py-3 text-slate-600">{course.credits}</td>
                            <td className="px-4 py-3">
                                <span
                                    className={`font-semibold ${
                                        course.gradePoint !== null && course.gradePoint < 2
                                            ? 'text-red-600'
                                            : 'text-slate-900'
                                    }`}
                                >
                                    {course.grade}
                                </span>
                            </td>
                            <td className="px-4 py-3">
                                <StatusBadge status={course.status} />
                            </td>
                            <td className="px-4 py-3 text-slate-600">{course.semesterLabel}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function Dashboard({ overview }: { overview: Overview }) {
    const semesters = overview.semesters;
    const [selectedCode, setSelectedCode] = useState(overview.activeSemester);
    const [agentOpen, setAgentOpen] = useState(false);
    const [audioEnabled, setAudioEnabled] = useState(false);
    const [reminderVisible, setReminderVisible] = useState(false);

    const isAll = selectedCode === 'all';
    const view =
        (isAll ? semesters[semesters.length - 1] : semesters.find((semester) => semester.code === selectedCode)) ??
        semesters[semesters.length - 1];

    const selectedIndex = isAll ? -1 : semesters.findIndex((semester) => semester.code === view.code);
    const courses = isAll ? semesters.flatMap((semester) => semester.courses) : view.courses;
    const upcomingExams = overview.exams.filter((exam) => exam.daysUntil >= 0);
    const nextExam = upcomingExams.find((exam) => exam.status !== 'Dibatalkan');

    const attendancePercentage = Math.round(view.attendance.percentage);
    const attendanceBar =
        attendancePercentage >= 85 ? 'bg-green-600' : attendancePercentage >= 75 ? 'bg-amber-500' : 'bg-red-600';

    const toggleAudio = () => {
        const next = !audioEnabled;
        setAudioEnabled(next);
        setReminderVisible(next);

        if (next) {
            playChime();
        }
    };

    const playReminder = () => {
        playChime();
        setReminderVisible(true);
    };

    const navLinks = [
        { href: '#ringkasan', label: 'Ringkasan' },
        { href: '#tren', label: 'Tren' },
        { href: '#tindak-lanjut', label: 'Tindak Lanjut' },
        { href: '#kehadiran', label: 'Kehadiran' },
        { href: '#ujian', label: 'Ujian' },
    ];

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
                    <div className="flex items-center gap-2.5">
                        <span className="flex size-9 items-center justify-center rounded-xl bg-blue-600 font-serif text-lg font-bold text-white">
                            A
                        </span>
                        <div className="leading-tight">
                            <p className="font-serif text-lg font-semibold text-slate-900">Academia</p>
                            <p className="text-[11px] text-slate-500">Pemantauan akademik</p>
                        </div>
                    </div>

                    <nav aria-label="Navigasi utama" className="hidden items-center gap-1 text-sm lg:flex">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="rounded-lg px-2.5 py-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                            >
                                {link.label}
                            </a>
                        ))}
                        <button
                            type="button"
                            onClick={() => setAgentOpen(true)}
                            className="rounded-lg px-2.5 py-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                        >
                            Agent
                        </button>
                    </nav>

                    <div className="ml-auto flex items-center gap-2">
                        <button
                            type="button"
                            onClick={toggleAudio}
                            aria-pressed={audioEnabled}
                            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
                                audioEnabled
                                    ? 'bg-blue-50 text-blue-700 ring-blue-200 hover:bg-blue-100'
                                    : 'bg-white text-slate-600 ring-slate-200 hover:bg-slate-50'
                            }`}
                        >
                            {audioEnabled ? (
                                <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden>
                                    <path d="M4 9v6h4l5 4V5L8 9H4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                                    <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden>
                                    <path d="M4 9v6h4l5 4V5L8 9H4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                                    <path d="m17 9 4 6M21 9l-4 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                </svg>
                            )}
                            <span className="hidden sm:inline">{audioEnabled ? 'Audio aktif' : 'Audio nonaktif'}</span>
                        </button>

                        <div className="hidden text-right sm:block">
                            <p className="text-sm font-medium text-slate-900">{overview.student.displayName}</p>
                            <p className="text-xs text-slate-500">
                                {overview.student.simulationCode} · {overview.student.programName}
                            </p>
                        </div>
                        <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">
                            Data simulasi
                        </span>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
                <section id="ringkasan" aria-labelledby="ringkasan-title" className="scroll-mt-24">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">Dashboard</p>
                            <h1 id="ringkasan-title" className="mt-1 font-serif text-3xl text-slate-900 sm:text-4xl">
                                Ringkasan Akademik
                            </h1>
                            <p className="mt-2 max-w-2xl text-sm text-slate-600">
                                Pantau IP, IPK, SKS, kehadiran, dan jadwal ujian dari satu tempat. Semua angka berasal
                                dari data akademik simulasi.
                            </p>
                        </div>

                        <div>
                            <label htmlFor="semester" className="mb-1 block text-xs font-medium text-slate-500">
                                Pilih semester
                            </label>
                            <select
                                id="semester"
                                value={selectedCode}
                                onChange={(event) => setSelectedCode(event.target.value)}
                                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 sm:w-64"
                            >
                                <option value="all">Semua semester</option>
                                {semesters.map((semester) => (
                                    <option key={semester.code} value={semester.code}>
                                        {semester.label} · {semester.academicYear}
                                        {semester.status === 'Aktif' ? ' (Aktif)' : ''}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                        <MetricCard
                            label="IPK"
                            value={formatGpa(view.cumulativeGpa)}
                            note={`Kumulatif sampai ${view.label}`}
                            icon={<IconGpa />}
                        />
                        <MetricCard
                            label="IP Semester"
                            value={formatGpa(view.gpa)}
                            note={`${view.label} · status ${view.status}`}
                            icon={<IconSemester />}
                        />
                        <MetricCard
                            label="SKS Lulus"
                            value={`${view.cumulativeCreditsPassed}`}
                            note={`Dari ${view.cumulativeCreditsTaken} SKS ditempuh · kurikulum ${overview.programTotalCredits} SKS`}
                            icon={<IconCredits />}
                        />
                        <MetricCard
                            label="Kehadiran"
                            value={formatPercent(view.attendance.percentage)}
                            note={`${view.attendance.attended} dari ${view.attendance.totalMeetings} pertemuan · ${view.label}`}
                            icon={<IconAttendance />}
                        />
                    </div>

                    <p className="mt-3 text-xs text-slate-500">
                        Menampilkan{' '}
                        {isAll
                            ? 'ringkasan kumulatif seluruh semester dan tren lintas semester'
                            : `${view.label} · ${view.academicYear}`}
                        . IPK dan SKS lulus bersifat kumulatif sampai semester terpilih.
                    </p>
                </section>

                <section id="tren" aria-labelledby="tren-title" className="mt-8 scroll-mt-24">
                    <div className="mb-3">
                        <h2 id="tren-title" className="font-serif text-2xl text-slate-900">
                            Tren & Perbandingan
                        </h2>
                        <p className="text-sm text-slate-600">
                            Grafik menyorot semester yang dipilih. Tabel data tersedia di bawah setiap grafik.
                        </p>
                    </div>

                    <div className="grid gap-4 lg:grid-cols-2">
                        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                            <h3 className="text-base font-semibold text-slate-900">Tren Indeks Prestasi</h3>
                            <p className="mb-4 text-xs text-slate-500">IP per semester, skala 0,00–4,00.</p>
                            <GpaTrendChart semesters={semesters} selectedIndex={selectedIndex} />
                        </article>

                        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                            <h3 className="text-base font-semibold text-slate-900">Perbandingan SKS per Semester</h3>
                            <p className="mb-4 text-xs text-slate-500">Dua seri: SKS ditempuh dan SKS lulus.</p>
                            <CreditComparisonChart semesters={semesters} selectedIndex={selectedIndex} />
                        </article>
                    </div>
                </section>

                <section id="tindak-lanjut" aria-labelledby="tindak-title" className="mt-8 scroll-mt-24">
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex flex-wrap items-start gap-3 border-b border-slate-200 p-4 sm:p-5">
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                                <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
                                    <path d="M12 4 3 20h18L12 4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                                    <path d="M12 10v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                    <circle cx="12" cy="17" r="1" fill="currentColor" />
                                </svg>
                            </span>
                            <div className="min-w-0">
                                <h2 id="tindak-title" className="font-serif text-2xl text-slate-900">
                                    Perlu Ditindaklanjuti
                                </h2>
                                <p className="text-sm text-slate-600">
                                    Mata kuliah berstatus mengulang atau belum lulus sampai {view.label}.
                                </p>
                            </div>
                            <span className="ml-auto rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
                                {view.focusCourses.length} mata kuliah
                            </span>
                        </div>

                        <FocusTable courses={view.focusCourses} />
                    </div>
                </section>

                <div className="mt-8 grid gap-4 lg:grid-cols-2">
                    <section
                        id="kehadiran"
                        aria-labelledby="kehadiran-title"
                        className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <h2 id="kehadiran-title" className="font-serif text-2xl text-slate-900">
                                Kehadiran
                            </h2>
                            <StatusBadge status={view.attendance.status} />
                        </div>
                        <p className="mt-1 text-sm text-slate-600">
                            {view.label} · {view.academicYear}
                        </p>

                        <div className="mt-5 flex flex-wrap items-end gap-2">
                            <p className="text-4xl font-bold text-slate-900">{formatPercent(view.attendance.percentage)}</p>
                            <p className="pb-1 text-sm text-slate-500">
                                {view.attendance.attended} dari {view.attendance.totalMeetings} pertemuan
                            </p>
                        </div>

                        <div
                            role="progressbar"
                            aria-label={`Kehadiran ${formatPercent(view.attendance.percentage)} pada ${view.label}`}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={attendancePercentage}
                            className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
                        >
                            <div
                                className={`h-full rounded-full ${attendanceBar}`}
                                style={{ width: `${Math.min(100, Math.max(0, attendancePercentage))}%` }}
                            />
                        </div>

                        <p className="mt-3 text-sm text-slate-600">
                            Persentase dihitung dari pertemuan yang telah berlangsung. Angka dan teks tetap menjadi
                            acuan, bukan warna bar.
                        </p>
                    </section>

                    <section
                        id="ujian"
                        aria-labelledby="ujian-title"
                        className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                                <h2 id="ujian-title" className="font-serif text-2xl text-slate-900">
                                    Jadwal Ujian Terdekat
                                </h2>
                                <p className="text-sm text-slate-600">Diurutkan dari waktu terdekat.</p>
                            </div>
                            <span
                                className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
                                    audioEnabled
                                        ? 'bg-blue-50 text-blue-700 ring-blue-200'
                                        : 'bg-slate-100 text-slate-600 ring-slate-200'
                                }`}
                            >
                                {audioEnabled ? 'Audio aktif' : 'Audio nonaktif'}
                            </span>
                        </div>

                        {audioEnabled && nextExam && (
                            <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-blue-900">
                                <p>
                                    Pengingat audio siap untuk {nextExam.courseName} ({relativeDay(nextExam.daysUntil)}).
                                </p>
                                <button
                                    type="button"
                                    onClick={playReminder}
                                    className="mt-2 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                                >
                                    Putar pengingat
                                </button>
                            </div>
                        )}

                        {audioEnabled && reminderVisible && nextExam && (
                            <p role="status" className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                                Pengingat: {nextExam.examType} {nextExam.courseName} pada {nextExam.dateLabel} pukul{' '}
                                {nextExam.startTime.replace(':', '.')} di {nextExam.room}.
                            </p>
                        )}

                        <ExamList exams={upcomingExams} />
                    </section>
                </div>

                <section id="mata-kuliah" aria-labelledby="mata-kuliah-title" className="mt-8 scroll-mt-24">
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="border-b border-slate-200 p-4 sm:p-5">
                            <h2 id="mata-kuliah-title" className="font-serif text-2xl text-slate-900">
                                Riwayat Mata Kuliah
                            </h2>
                            <p className="text-sm text-slate-600">
                                {isAll
                                    ? 'Seluruh mata kuliah dari semua semester, termasuk percobaan ulang.'
                                    : `Mata kuliah pada ${view.label} · ${view.academicYear}.`}
                            </p>
                        </div>

                        <CourseTable courses={courses} />
                    </div>
                </section>

                <footer className="mt-10 border-t border-slate-200 pt-4 text-xs text-slate-500">
                    Academia · Data akademik simulasi, bukan data akademik resmi. Nilai dan jadwal hanya untuk
                    demonstrasi.
                </footer>
            </main>

            <AgentPanel
                open={agentOpen}
                onOpenChange={setAgentOpen}
                semesterCode={view.code}
                semesterLabel={isAll ? `${view.label} (semua semester)` : view.label}
            />
        </div>
    );
}

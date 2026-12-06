export interface Attendance {
    totalMeetings: number;
    attended: number;
    percentage: number;
    status: string;
}

export interface Course {
    code: string;
    name: string;
    credits: number;
    semesterCode: string;
    semesterLabel: string;
    grade: string;
    gradePoint: number | null;
    status: string;
    attemptNumber: number;
}

export interface Semester {
    code: string;
    label: string;
    academicYear: string;
    number: number;
    status: string;
    gpa: number;
    creditsTaken: number;
    creditsPassed: number;
    cumulativeGpa: number;
    cumulativeCreditsTaken: number;
    cumulativeCreditsPassed: number;
    attendance: Attendance;
    courses: Course[];
    focusCourses: Course[];
}

export interface Exam {
    courseName: string;
    courseCode: string;
    examType: string;
    examDate: string;
    dateLabel: string;
    startTime: string;
    endTime: string;
    room: string;
    status: string;
    daysUntil: number;
}

export interface Student {
    simulationCode: string;
    displayName: string;
    programName: string;
    cohortYear: number;
}

export interface Overview {
    student: Student;
    activeSemester: string;
    programTotalCredits: number;
    semesters: Semester[];
    exams: Exam[];
}

export interface AgentReply {
    intent: string;
    answer: string;
}

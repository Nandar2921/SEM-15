export type UserRole = 'siswa' | 'guru' | 'admin' | 'kepala_sekolah';

export interface StudentProfile {
  id: string;
  name: string;
  nisn: string;
  classRoom: string;
  avatarUrl: string;
  schoolName: string;
  violationCount: number;
  email?: string;
  status?: 'active' | 'inactive';
}

export interface TeacherProfile {
  id: string;
  name: string;
  nip: string;
  subject: string;
  avatarUrl: string;
  schoolName: string;
  email?: string;
  status?: 'active' | 'inactive';
}

export interface AdminProfile {
  id: string;
  name: string;
  username: string;
  roleTitle: string;
  avatarUrl: string;
  schoolName: string;
}

export interface PrincipalProfile {
  id: string;
  name: string;
  nip: string;
  title: string;
  avatarUrl: string;
  schoolName: string;
}

export interface ClassRoomItem {
  id: string;
  code: string;
  name: string;
  gradeLevel: 'X' | 'XI' | 'XII';
  homeroomTeacher: string;
  studentCount: number;
}

export interface SubjectItem {
  id: string;
  code: string;
  name: string;
  category: 'MIPA' | 'IPS' | 'Umum';
  teacherInCharge: string;
}

export interface QuestionChoice {
  id: string;
  text: string;
}

export interface Question {
  id: number;
  type: 'multiple_choice' | 'essay';
  text: string;
  codeSnippet?: string;
  imageUrl?: string;
  options?: QuestionChoice[];
  correctAnswer?: string;
}

export interface ExamSchedule {
  id: string;
  title: string;
  subject: string;
  teacherName: string;
  date: string;
  timeStart: string;
  timeEnd: string;
  durationMinutes: number;
  totalQuestions: number;
  status: 'upcoming' | 'active' | 'completed';
  tokenRequired: boolean;
  activeToken?: string;
  classTarget: string[];
}

export interface ExamAnswer {
  questionId: number;
  selectedOptionId?: string;
  essayText?: string;
  isBookmarked: boolean; // ragu-ragu
}

export interface StudentExamSession {
  examId: string;
  studentId: string;
  studentName: string;
  classRoom: string;
  status: 'not_started' | 'mengerjakan' | 'warning' | 'terkunci' | 'selesai';
  violations: ViolationRecord[];
  progressPercent: number;
  answersCount: number;
  totalQuestions: number;
  startTime?: string;
  deviceInfo: string;
  batteryLevel: number;
}

export interface ViolationRecord {
  id: string;
  timestamp: string;
  studentName: string;
  classRoom: string;
  type: 'app_exit' | 'screen_switch' | 'split_screen' | 'screenshot_attempt';
  severity: 'low' | 'medium' | 'high';
  description: string;
}

export interface ExamResult {
  id: string;
  examTitle: string;
  subject: string;
  dateCompleted: string;
  score: number;
  maxScore: number;
  gradeLabel: string;
  correctAnswers: number;
  totalQuestions: number;
  violationsOccurred: number;
  teacherFeedback?: string;
}

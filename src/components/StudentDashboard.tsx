import React from 'react';
import { StudentProfile, ExamSchedule } from '../types';
import { ShieldCheck, Calendar, QrCode, Award, Clock, ArrowRight, AlertCircle, FileText, Lock, ChevronRight, CheckCircle2 } from 'lucide-react';
import sman15Logo from '../assets/images/sman15_logo_1785496194666.jpg';

interface StudentDashboardProps {
  student: StudentProfile;
  activeExam: ExamSchedule;
  onNavigate: (screen: string) => void;
  onOpenTokenModal: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  student,
  activeExam,
  onNavigate,
  onOpenTokenModal,
}) => {
  return (
    <div className="min-h-full flex-1 flex flex-col bg-slate-50 dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      
      {/* Top Profile Header Card */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 rounded-3xl p-4 sm:p-5 text-white shadow-xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl"></div>

        <div className="flex items-start justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={student.avatarUrl}
                alt={student.name}
                className="w-13 h-13 rounded-2xl object-cover ring-2 ring-white/30 shadow-md"
                referrerPolicy="no-referrer"
              />
              <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-blue-900 flex items-center justify-center">
                <CheckCircle2 className="w-3 h-3 text-white" />
              </span>
            </div>
            <div>
              <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-blue-200 bg-white/10 px-2 py-0.5 rounded-full mb-1">
                <span>{student.schoolName}</span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white leading-tight">
                {student.name}
              </h2>
              <div className="flex items-center gap-2 text-xs text-blue-200 mt-0.5 font-medium">
                <span>NISN: {student.nisn}</span>
                <span>•</span>
                <span className="font-bold text-white bg-blue-700/80 px-2 py-0.5 rounded-md border border-blue-500/40">
                  {student.classRoom}
                </span>
              </div>
            </div>
          </div>

          <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md p-1.5 flex items-center justify-center border border-white/20 shrink-0">
            <img
              src={sman15Logo}
              alt="Logo SMAN 15"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Status Security Badge */}
        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-blue-100">
          <div className="flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Status Keamanan SEM: <strong className="text-emerald-300">Aman / Tidak Ada Pelanggaran</strong></span>
          </div>
          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold border border-emerald-400/30">
            Ready
          </span>
        </div>
      </div>

      {/* Quick Action Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <button
          onClick={onOpenTokenModal}
          className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-blue-300 transition-all text-left flex flex-col justify-between group"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-xs text-slate-800 dark:text-white">Masukan Token</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Scan QR / PIN Token</div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('schedule')}
          className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-blue-300 transition-all text-left flex flex-col justify-between group"
        >
          <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-xs text-slate-800 dark:text-white">Jadwal Ujian</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Daftar Matpel</div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('history')}
          className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-blue-300 transition-all text-left flex flex-col justify-between group"
        >
          <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-xs text-slate-800 dark:text-white">Hasil Ujian</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Riwayat & Nilai</div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('instructions')}
          className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-blue-300 transition-all text-left flex flex-col justify-between group"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-xs text-slate-800 dark:text-white">Tata Tertib</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Aturan Ujian SEM</div>
          </div>
        </button>
      </div>

      {/* Active Exam Prompt Banner */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border-2 border-blue-500/40 dark:border-blue-500/30 shadow-lg shadow-blue-500/5 relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 font-bold text-[11px]">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping"></span>
            UJIAN SEDANG BERLANGSUNG
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-semibold">
            {activeExam.date}
          </span>
        </div>

        <div className="space-y-1.5">
          <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
            {activeExam.title}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
            Pengawas: {activeExam.teacherName}
          </p>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-xs bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700/60">
          <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <Clock className="w-3.5 h-3.5 text-blue-500" />
            <span>Durasi: <strong>{activeExam.durationMinutes} Menit</strong></span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <FileText className="w-3.5 h-3.5 text-indigo-500" />
            <span>Soal: <strong>{activeExam.totalQuestions} Butir</strong></span>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => onNavigate('instructions')}
            className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl text-xs shadow-md shadow-blue-600/30 flex items-center justify-center gap-2 transition-all active:scale-98"
          >
            <span>Kerjakan Ujian Sekarang</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenTokenModal}
            className="px-3 py-3 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold rounded-2xl text-xs border border-slate-300 dark:border-slate-600 transition-all"
            title="Masukan Token Manual"
          >
            <Lock className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stats Summary Widget */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700/80 shadow-sm">
        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-3 flex items-center justify-between">
          <span>Ringkasan Aktivitas Semester Ini</span>
          <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold cursor-pointer hover:underline">
            Lihat Detail
          </span>
        </h4>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2.5 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40">
            <div className="text-base font-black text-blue-600 dark:text-blue-400">4</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium mt-0.5">Ujian Selesai</div>
          </div>

          <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/40">
            <div className="text-base font-black text-emerald-600 dark:text-emerald-400">88.5</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium mt-0.5">Rata-rata Nilai</div>
          </div>

          <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/60">
            <div className="text-base font-black text-slate-700 dark:text-slate-200">0</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium mt-0.5">Pelanggaran</div>
          </div>
        </div>
      </div>

      {/* Security Rule Warning Footer */}
      <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="text-[11px] leading-relaxed">
          <strong>Perhatian:</strong> Pastikan Anda menggunakan koneksi WiFi sekolah SMAN 15 Semarang dan tidak meminimalkan aplikasi selama ujian berlangsung.
        </p>
      </div>
    </div>
  );
};

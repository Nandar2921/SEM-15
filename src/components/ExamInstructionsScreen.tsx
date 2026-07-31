import React, { useState } from 'react';
import { ExamSchedule } from '../types';
import { ShieldCheck, Clock, FileText, Lock, AlertTriangle, ArrowRight, ArrowLeft, CheckCircle2, UserCheck } from 'lucide-react';

interface ExamInstructionsScreenProps {
  exam: ExamSchedule;
  onStartExam: () => void;
  onBack: () => void;
}

export const ExamInstructionsScreen: React.FC<ExamInstructionsScreenProps> = ({
  exam,
  onStartExam,
  onBack,
}) => {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="min-h-full flex-1 flex flex-col bg-slate-50 dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={onBack}
          className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 transition-all flex items-center gap-1.5 text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali</span>
        </button>
        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-800">
          Petunjuk Mengerjakan
        </span>
        <div className="w-8"></div>
      </div>

      {/* Exam Title Card */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 rounded-3xl p-4 sm:p-5 text-white shadow-lg space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200 bg-white/10 px-2.5 py-0.5 rounded-full">
            {exam.subject}
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-400/30">
            <Lock className="w-3 h-3" />
            Token Terverifikasi
          </span>
        </div>

        <h1 className="text-base sm:text-lg font-bold leading-tight">
          {exam.title}
        </h1>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-blue-100">
          <div className="flex items-center gap-1.5">
            <UserCheck className="w-3.5 h-3.5 text-blue-300" />
            <span>Pengawas: <strong>{exam.teacherName}</strong></span>
          </div>
          <span>SMAN 15</span>
        </div>
      </div>

      {/* Exam Parameters Grid */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Durasi Waktu</div>
            <div className="font-bold text-slate-800 dark:text-white">{exam.durationMinutes} Menit</div>
          </div>
        </div>

        <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">Total Soal</div>
            <div className="font-bold text-slate-800 dark:text-white">{exam.totalQuestions} Soal (PG + Essay)</div>
          </div>
        </div>
      </div>

      {/* Rules Checklist Card */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-3">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-700/60">
          <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-xs font-bold text-slate-900 dark:text-white">
            Tata Tertib Keamanan Ujian SEM SMAN 15
          </h3>
        </div>

        <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <span>Fokus pada layar pengerjaan soal. Dilarang meminimalkan atau menekan tombol Home/Back HP.</span>
          </li>
          <li className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>Sistem akan secara otomatis mendeteksi jika siswa berpindah aplikasi atau membuka pemberitahuan.</span>
          </li>
          <li className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <span>Setiap keluar aplikasi dicatat sebagai <strong>Pelanggaran</strong>. Maksimal 3x pelanggaran akan mengunci lembar ujian secara permanen.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <span>Pengambilan tangkapan layar (screenshot) dan perekaman layar otomatis diblokir demi kerahasiaan soal.</span>
          </li>
        </ul>
      </div>

      {/* Agreement Checkbox */}
      <div className="p-3 bg-blue-50/80 dark:bg-blue-950/40 rounded-2xl border border-blue-200 dark:border-blue-800/60">
        <label className="flex items-start gap-2.5 cursor-pointer text-xs text-blue-950 dark:text-blue-200 font-medium leading-relaxed">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
          />
          <span>Saya telah membaca, memahami, dan bersedia mematuhi seluruh tata tertib ujian digital SMAN 15 Semarang.</span>
        </label>
      </div>

      {/* Start Button */}
      <button
        onClick={onStartExam}
        disabled={!agreed}
        className={`w-full py-3.5 px-4 font-bold rounded-2xl text-xs shadow-lg transition-all flex items-center justify-center gap-2 active:scale-98 ${
          agreed
            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/30'
            : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed border border-slate-300 dark:border-slate-700'
        }`}
      >
        <span>Mulai Mengerjakan Ujian</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};

import React, { useState } from 'react';
import { ExamSchedule } from '../types';
import {
  Calendar,
  Clock,
  Plus,
  ArrowLeft,
  KeyRound,
  Users,
  CheckCircle2,
  Sparkles,
  X,
  BookOpen,
} from 'lucide-react';

interface AdminExamManagerScreenProps {
  schedules: ExamSchedule[];
  onBack: () => void;
}

export const AdminExamManagerScreen: React.FC<AdminExamManagerScreenProps> = ({
  schedules: initialSchedules = [],
  onBack,
}) => {
  const [schedules, setSchedules] = useState<ExamSchedule[]>(initialSchedules);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Exam Form State
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Fisika Utama');
  const [teacherName, setTeacherName] = useState('Drs. Bambang Supriadi, M.Pd.');
  const [durationMinutes, setDurationMinutes] = useState(90);
  const [totalQuestions, setTotalQuestions] = useState(20);
  const [tokenRequired, setTokenRequired] = useState(true);
  const [tokenCode, setTokenCode] = useState('SEM15X');

  const handleGenerateToken = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let res = '';
    for (let i = 0; i < 6; i++) {
      res += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setTokenCode(res);
  };

  const handleCreateSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newSchedule: ExamSchedule = {
      id: `EXAM-${Math.floor(100 + Math.random() * 900)}`,
      title,
      subject,
      teacherName,
      date: '31 Juli 2026',
      timeStart: '08:00 WIB',
      timeEnd: '09:30 WIB',
      durationMinutes,
      totalQuestions,
      status: 'active',
      tokenRequired,
      activeToken: tokenRequired ? tokenCode : undefined,
      classTarget: ['XI MIPA 1', 'XI MIPA 2'],
    };

    setSchedules([newSchedule, ...schedules]);
    setIsAddModalOpen(false);
    alert(`Jadwal Ujian "${title}" berhasil diterbitkan untuk siswa SMAN 15 Semarang!`);
  };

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
        <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>Kelola Jadwal Ujian SMAN 15</span>
        </h2>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs flex items-center gap-1 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Buat Jadwal</span>
        </button>
      </div>

      {/* Schedule List */}
      <div className="space-y-3">
        {schedules.map((schedule) => (
          <div
            key={schedule.id}
            className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-3"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-md">
                  {schedule.subject}
                </span>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white mt-1">
                  {schedule.title}
                </h3>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Pengampu: {schedule.teacherName}
                </p>
              </div>

              <span
                className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                  schedule.status === 'active'
                    ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border-emerald-300'
                    : schedule.status === 'upcoming'
                    ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 border-blue-300'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-500 border-slate-300'
                }`}
              >
                {schedule.status === 'active'
                  ? '• SEDANG BERLANGSUNG'
                  : schedule.status === 'upcoming'
                  ? 'MENDATANG'
                  : 'SELESAI'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-2xl border border-slate-100 dark:border-slate-700/40">
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <Clock className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span>Durasi: {schedule.durationMinutes} Menit ({schedule.totalQuestions} Soal)</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <Users className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <span className="truncate">Target: {schedule.classTarget.join(', ')}</span>
              </div>
            </div>

            {schedule.tokenRequired && (
              <div className="flex items-center justify-between pt-1 text-xs">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <KeyRound className="w-3.5 h-3.5 text-amber-500" />
                  Token Keamanan Ujian:
                </span>
                <span className="font-mono font-black text-xs text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-1 rounded-xl border border-blue-200 dark:border-blue-800 tracking-wider">
                  {schedule.activeToken || 'SEM15X'}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add Schedule Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 w-full max-w-sm rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Buat Jadwal Ujian Baru
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSchedule} className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Judul Ujian / Asesmen
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Penilaian Akhir Semester Fisika"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Mata Pelajaran & Guru Pengampu
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium"
                  />
                  <input
                    type="text"
                    required
                    value={teacherName}
                    onChange={(e) => setTeacherName(e.target.value)}
                    className="p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Durasi (Menit)
                  </label>
                  <input
                    type="number"
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Jumlah Soal
                  </label>
                  <input
                    type="number"
                    value={totalQuestions}
                    onChange={(e) => setTotalQuestions(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium"
                  />
                </div>
              </div>

              <div className="p-3 bg-blue-50/50 dark:bg-blue-950/40 rounded-2xl border border-blue-200 dark:border-blue-900/60 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 dark:text-slate-200 text-[11px]">
                    Wajib Token Keamanan?
                  </span>
                  <input
                    type="checkbox"
                    checked={tokenRequired}
                    onChange={(e) => setTokenRequired(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
                  />
                </div>

                {tokenRequired && (
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={tokenCode}
                      onChange={(e) => setTokenCode(e.target.value.toUpperCase())}
                      className="flex-1 p-2 font-mono font-bold text-center bg-white dark:bg-slate-900 border border-blue-300 rounded-xl text-blue-600 dark:text-blue-400 text-xs tracking-wider"
                    />
                    <button
                      type="button"
                      onClick={handleGenerateToken}
                      className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center gap-1 text-[11px]"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Acak
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md"
                >
                  Terbitkan Ujian
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { ExamSchedule } from '../types';
import { Calendar, Clock, FileText, Lock, CheckCircle2, Search, ArrowRight, ArrowLeft, ShieldAlert } from 'lucide-react';

interface ExamScheduleScreenProps {
  schedules: ExamSchedule[];
  onSelectExam: (exam: ExamSchedule) => void;
  onOpenTokenModal: () => void;
  onBackToDashboard: () => void;
}

export const ExamScheduleScreen: React.FC<ExamScheduleScreenProps> = ({
  schedules = [],
  onSelectExam,
  onOpenTokenModal,
  onBackToDashboard,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'upcoming' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSchedules = schedules.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.teacherName.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeTab === 'all') return matchesSearch;
    return matchesSearch && s.status === activeTab;
  });

  return (
    <div className="min-h-full flex-1 flex flex-col bg-slate-50 dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      {/* Top Bar Header */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={onBackToDashboard}
          className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 transition-all flex items-center gap-1.5 text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali</span>
        </button>
        <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
          Daftar Jadwal Ujian
        </h2>
        <div className="w-8"></div>
      </div>

      {/* Search Input Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari mata pelajaran atau pengawas..."
          className="w-full pl-9 pr-3 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 ${
            activeTab === 'all'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
          }`}
        >
          Semua Ujian
        </button>
        <button
          onClick={() => setActiveTab('active')}
          className={`px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 flex items-center gap-1 ${
            activeTab === 'active'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Berlangsung</span>
        </button>
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 ${
            activeTab === 'upcoming'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
          }`}
        >
          Akan Datang
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 ${
            activeTab === 'completed'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
          }`}
        >
          Selesai
        </button>
      </div>

      {/* Schedule Items List */}
      <div className="space-y-3">
        {filteredSchedules.map((schedule) => (
          <div
            key={schedule.id}
            className={`bg-white dark:bg-slate-800 rounded-3xl p-4 border transition-all ${
              schedule.status === 'active'
                ? 'border-blue-500 shadow-md shadow-blue-500/10'
                : 'border-slate-200 dark:border-slate-700/80 shadow-sm'
            }`}
          >
            {/* Top Status & Subject Tag */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {schedule.subject}
              </span>

              {schedule.status === 'active' && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  Sedang Berlangsung
                </span>
              )}
              {schedule.status === 'upcoming' && (
                <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-0.5 rounded-full border border-amber-300">
                  Akan Datang
                </span>
              )}
              {schedule.status === 'completed' && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  Selesai
                </span>
              )}
            </div>

            {/* Title & Teacher */}
            <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
              {schedule.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
              Pengawas: {schedule.teacherName}
            </p>

            {/* Details Grid */}
            <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700/60">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-blue-500" />
                <span>{schedule.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-indigo-500" />
                <span>{schedule.timeStart} - {schedule.timeEnd}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-amber-500" />
                <span>{schedule.totalQuestions} Soal ({schedule.durationMinutes} Menit)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-500" />
                <span>{schedule.tokenRequired ? 'Token Diperlukan' : 'Bebas Token'}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-3.5">
              {schedule.status === 'active' && (
                <div className="flex gap-2">
                  <button
                    onClick={() => onSelectExam(schedule)}
                    className="flex-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 transition-all active:scale-98"
                  >
                    <span>Masuk Ujian</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={onOpenTokenModal}
                    className="px-3 py-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-xs border border-slate-300 dark:border-slate-600 transition-all flex items-center gap-1"
                  >
                    <Lock className="w-3.5 h-3.5 text-blue-600" />
                    <span>Token</span>
                  </button>
                </div>
              )}

              {schedule.status === 'upcoming' && (
                <button
                  disabled
                  className="w-full py-2.5 px-4 bg-slate-100 dark:bg-slate-700/60 text-slate-400 dark:text-slate-500 font-bold rounded-xl text-xs border border-slate-200 dark:border-slate-700 cursor-not-allowed text-center"
                >
                  Belum Dimulai (Menunggu Jadwal)
                </button>
              )}

              {schedule.status === 'completed' && (
                <button
                  onClick={() => onSelectExam(schedule)}
                  className="w-full py-2.5 px-4 bg-slate-100 dark:bg-slate-700/80 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-xs border border-slate-300 dark:border-slate-600 transition-all text-center flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Lihat Ringkasan & Hasil</span>
                </button>
              )}
            </div>
          </div>
        ))}

        {filteredSchedules.length === 0 && (
          <div className="py-8 text-center bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-xs">
            Tidak ditemukan jadwal ujian yang sesuai filter.
          </div>
        )}
      </div>
    </div>
  );
};

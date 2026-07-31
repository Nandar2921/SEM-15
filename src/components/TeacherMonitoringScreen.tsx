import React, { useState } from 'react';
import { StudentExamSession } from '../types';
import { Search, Filter, Lock, ShieldAlert, CheckCircle2, RefreshCw, Battery, Smartphone, Clock, ArrowLeft, Unlock, MoreVertical } from 'lucide-react';

interface TeacherMonitoringScreenProps {
  sessions: StudentExamSession[];
  onUnlockStudent: (studentId: string) => void;
  onResetStudentDevice: (studentId: string) => void;
  onBack: () => void;
}

export const TeacherMonitoringScreen: React.FC<TeacherMonitoringScreenProps> = ({
  sessions: initialSessions = [],
  onUnlockStudent,
  onResetStudentDevice,
  onBack,
}) => {
  const [sessions, setSessions] = useState<StudentExamSession[]>(initialSessions);
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredSessions = sessions.filter((s) => {
    const matchesSearch = s.studentName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = selectedClass === 'all' || s.classRoom === selectedClass;
    const matchesStatus = selectedStatus === 'all' || s.status === selectedStatus;
    return matchesSearch && matchesClass && matchesStatus;
  });

  const handleUnlock = (studentId: string) => {
    setSessions((prev) =>
      prev.map((s) => (s.studentId === studentId ? { ...s, status: 'mengerjakan', violations: [] } : s))
    );
    onUnlockStudent(studentId);
  };

  const handleForceFinish = (studentId: string) => {
    setSessions((prev) =>
      prev.map((s) => (s.studentId === studentId ? { ...s, status: 'selesai', progressPercent: 100 } : s))
    );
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
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span>Monitoring Real-Time Ujian</span>
        </h2>
        <div className="w-8"></div>
      </div>

      {/* Filter Controls */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama siswa..."
            className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div className="flex gap-2 text-xs">
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="flex-1 py-2 px-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="all">Semua Kelas</option>
            <option value="XI MIPA 1">XI MIPA 1</option>
            <option value="XI MIPA 2">XI MIPA 2</option>
            <option value="XI MIPA 3">XI MIPA 3</option>
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="flex-1 py-2 px-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="all">Semua Status</option>
            <option value="mengerjakan">Mengerjakan</option>
            <option value="warning">Peringatan (1x)</option>
            <option value="terkunci">Terkunci (Locked)</option>
            <option value="selesai">Selesai</option>
          </select>
        </div>
      </div>

      {/* Students Live List */}
      <div className="space-y-2.5">
        {filteredSessions.map((session) => (
          <div
            key={session.studentId}
            className={`bg-white dark:bg-slate-800 rounded-2xl p-3.5 border transition-all ${
              session.status === 'terkunci'
                ? 'border-rose-500 bg-rose-50/20 dark:bg-rose-950/20'
                : session.status === 'warning'
                ? 'border-amber-400 bg-amber-50/20 dark:bg-amber-950/20'
                : 'border-slate-200 dark:border-slate-700/80'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    {session.studentName}
                  </h4>
                  <span className="text-[10px] font-bold bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-md text-slate-600 dark:text-slate-300">
                    {session.classRoom}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                  <span className="flex items-center gap-0.5">
                    <Smartphone className="w-3 h-3 text-slate-400" />
                    {session.deviceInfo}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-0.5">
                    <Battery className="w-3 h-3 text-emerald-500" />
                    {session.batteryLevel}%
                  </span>
                </div>
              </div>

              {/* Status Badge */}
              <div>
                {session.status === 'mengerjakan' && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    Mengerjakan
                  </span>
                )}
                {session.status === 'warning' && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 rounded-full border border-amber-300">
                    <ShieldAlert className="w-3 h-3" />
                    Peringatan (1x)
                  </span>
                )}
                {session.status === 'terkunci' && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2.5 py-1 rounded-full border border-rose-400 animate-pulse">
                    <Lock className="w-3 h-3" />
                    Ujian Terkunci
                  </span>
                )}
                {session.status === 'selesai' && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-2.5 py-1 rounded-full">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    Selesai
                  </span>
                )}
              </div>
            </div>

            {/* Live Progress Bar */}
            <div className="mt-3 space-y-1">
              <div className="flex justify-between text-[10px] font-semibold text-slate-600 dark:text-slate-400">
                <span>Progres: {session.answersCount}/{session.totalQuestions} Soal ({session.progressPercent}%)</span>
                <span>Mulai: {session.startTime}</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    session.status === 'terkunci'
                      ? 'bg-rose-500'
                      : session.status === 'warning'
                      ? 'bg-amber-500'
                      : 'bg-blue-600'
                  }`}
                  style={{ width: `${session.progressPercent}%` }}
                />
              </div>
            </div>

            {/* Quick Management Action Buttons */}
            <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
              {session.status === 'terkunci' ? (
                <button
                  onClick={() => handleUnlock(session.studentId)}
                  className="w-full py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs shadow-sm flex items-center justify-center gap-1.5 transition-all"
                >
                  <Unlock className="w-3.5 h-3.5" />
                  <span>Buka Kunci Ujian Siswa Ini</span>
                </button>
              ) : (
                <div className="flex gap-2 w-full justify-end">
                  <button
                    onClick={() => onResetStudentDevice(session.studentId)}
                    className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold rounded-lg text-[11px] transition-all"
                  >
                    Reset Perangkat
                  </button>
                  {session.status !== 'selesai' && (
                    <button
                      onClick={() => handleForceFinish(session.studentId)}
                      className="px-2.5 py-1 bg-slate-200 dark:bg-slate-700/80 hover:bg-slate-300 text-slate-800 dark:text-slate-200 font-semibold rounded-lg text-[11px] transition-all"
                    >
                      Paksa Kumpulkan
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

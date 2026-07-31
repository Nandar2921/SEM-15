import React, { useState } from 'react';
import { ViolationRecord } from '../types';
import { AlertOctagon, ShieldAlert, ArrowLeft, Clock, Filter, AlertTriangle, User } from 'lucide-react';

interface TeacherViolationsScreenProps {
  logs: ViolationRecord[];
  onBack: () => void;
}

export const TeacherViolationsScreen: React.FC<TeacherViolationsScreenProps> = ({
  logs = [],
  onBack,
}) => {
  const [severityFilter, setSeverityFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  const filteredLogs = logs.filter((log) => {
    if (severityFilter === 'all') return true;
    return log.severity === severityFilter;
  });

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
          <AlertOctagon className="w-4 h-4 text-amber-500" />
          <span>Riwayat Pelanggaran Siswa</span>
        </h2>
        <div className="w-8"></div>
      </div>

      {/* Filter severity tabs */}
      <div className="flex gap-1.5 text-xs">
        <button
          onClick={() => setSeverityFilter('all')}
          className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
            severityFilter === 'all'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
          }`}
        >
          Semua Log
        </button>
        <button
          onClick={() => setSeverityFilter('high')}
          className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
            severityFilter === 'high'
              ? 'bg-rose-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
          }`}
        >
          Berat (Terkunci)
        </button>
        <button
          onClick={() => setSeverityFilter('medium')}
          className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
            severityFilter === 'medium'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
          }`}
        >
          Sedang (Peringatan)
        </button>
      </div>

      {/* Violation Timeline List */}
      <div className="space-y-3">
        {filteredLogs.map((log) => (
          <div
            key={log.id}
            className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                  log.severity === 'high'
                    ? 'bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400'
                    : 'bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400'
                }`}>
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                    {log.studentName}
                  </h4>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                    Kelas: {log.classRoom}
                  </span>
                </div>
              </div>

              <span className="text-[10px] font-mono font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-lg">
                {log.timestamp}
              </span>
            </div>

            <p className="text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-2xl border border-slate-100 dark:border-slate-700/40 leading-relaxed">
              {log.description}
            </p>

            <div className="flex justify-end">
              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                log.severity === 'high'
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 border border-rose-300'
                  : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border border-amber-300'
              }`}>
                Tingkat: {log.severity.toUpperCase()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { TeacherProfile, StudentExamSession } from '../types';
import { Users, AlertTriangle, Lock, ShieldCheck, Key, RefreshCw, BarChart3, Clock, CheckCircle2, QrCode, ArrowRight } from 'lucide-react';
import sman15Logo from '../assets/images/sman15_logo_1785496194666.jpg';

interface TeacherDashboardProps {
  teacher: TeacherProfile;
  sessions: StudentExamSession[];
  onNavigate: (screen: string) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  teacher,
  sessions,
  onNavigate,
}) => {
  const [generatedToken, setGeneratedToken] = useState('SEM15X');

  const activeCount = sessions.filter((s) => s.status === 'mengerjakan').length;
  const warningCount = sessions.filter((s) => s.status === 'warning').length;
  const lockedCount = sessions.filter((s) => s.status === 'terkunci').length;
  const completedCount = sessions.filter((s) => s.status === 'selesai').length;

  const handleGenerateNewToken = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let newToken = 'SEM';
    for (let i = 0; i < 3; i++) {
      newToken += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setGeneratedToken(newToken);
  };

  return (
    <div className="min-h-full flex-1 flex flex-col bg-slate-50 dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      {/* Teacher Profile Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-blue-900 rounded-3xl p-4 sm:p-5 text-white shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={teacher.avatarUrl}
            alt={teacher.name}
            className="w-13 h-13 rounded-2xl object-cover ring-2 ring-white/30 shadow-md"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-indigo-200 bg-white/10 px-2 py-0.5 rounded-full mb-1">
              <span>Portal Pengawas Ujian Digital</span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-white leading-tight">
              {teacher.name}
            </h2>
            <div className="text-xs text-indigo-200 mt-0.5 font-medium">
              NIP: {teacher.nip} • {teacher.subject}
            </div>
          </div>
        </div>

        <div className="w-10 h-10 rounded-2xl bg-white/10 p-1.5 flex items-center justify-center border border-white/20 shrink-0">
          <img
            src={sman15Logo}
            alt="Logo SMAN 15"
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Live Exam Overview Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <button
          onClick={() => onNavigate('teacher_monitoring')}
          className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm hover:border-blue-500 transition-all text-left"
        >
          <div className="flex items-center justify-between text-blue-600 dark:text-blue-400 mb-1">
            <Users className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-full">Active</span>
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">{activeCount}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Siswa Mengerjakan</div>
        </button>

        <button
          onClick={() => onNavigate('teacher_violations')}
          className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm hover:border-amber-500 transition-all text-left"
        >
          <div className="flex items-center justify-between text-amber-600 dark:text-amber-400 mb-1">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-full">Warning</span>
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">{warningCount}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Terdeteksi Keluar App</div>
        </button>

        <button
          onClick={() => onNavigate('teacher_monitoring')}
          className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm hover:border-rose-500 transition-all text-left"
        >
          <div className="flex items-center justify-between text-rose-600 dark:text-rose-400 mb-1">
            <Lock className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded-full">Locked</span>
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">{lockedCount}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Ujian Terkunci (Butuh PIN)</div>
        </button>

        <button
          onClick={() => onNavigate('teacher_results')}
          className="p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm hover:border-emerald-500 transition-all text-left"
        >
          <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 mb-1">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">Submitted</span>
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">{completedCount}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Siswa Selesai</div>
        </button>
      </div>

      {/* Token Generator Card */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 sm:p-5 border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Key className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Token Ujian Aktif</h3>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">PAS Fisika Utama Kelas XI MIPA</p>
            </div>
          </div>

          <button
            onClick={handleGenerateNewToken}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center gap-1 transition-all"
            title="Acak Token Baru"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Acak Token</span>
          </button>
        </div>

        <div className="bg-slate-900 text-white rounded-2xl p-3.5 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest block">Kode PIN Token Siswa</span>
            <span className="text-2xl font-black font-mono tracking-widest text-blue-400">{generatedToken}</span>
          </div>

          <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md flex items-center gap-2">
            <QrCode className="w-8 h-8 text-blue-300" />
            <div className="text-[10px] text-slate-300 hidden sm:block">
              Tampilkan di Proyektor Kelas
            </div>
          </div>
        </div>
      </div>

      {/* Quick Access Menu Cards */}
      <div className="space-y-2">
        <button
          onClick={() => onNavigate('teacher_builder')}
          className="w-full p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm hover:border-indigo-500 transition-all text-left flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">Buat Bank Soal & Jadwal Ujian</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Susun soal PG / Essay, atur waktu & kunci token ujian</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
        </button>

        <button
          onClick={() => onNavigate('teacher_monitoring')}
          className="w-full p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm hover:border-blue-500 transition-all text-left flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">Monitoring Real-Time Peserta</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Pantau status pengerjaan & buka kunci peserta terdeteksi curang</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
        </button>

        <button
          onClick={() => onNavigate('teacher_violations')}
          className="w-full p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm hover:border-amber-500 transition-all text-left flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:scale-105 transition-transform">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">Log Riwayat Pelanggaran Siswa</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Rincian waktu dan jenis percobaan keluar aplikasi</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
        </button>

        <button
          onClick={() => onNavigate('teacher_results')}
          className="w-full p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm hover:border-emerald-500 transition-all text-left flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-105 transition-transform">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">Hasil & Analisis Ujian</h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Rekap nilai, statistik kelas, dan ekspor laporan PDF/Excel</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
        </button>
      </div>
    </div>
  );
};

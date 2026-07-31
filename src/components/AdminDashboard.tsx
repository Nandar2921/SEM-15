import React from 'react';
import { AdminProfile } from '../types';
import {
  Users,
  UserCheck,
  Building2,
  BookOpen,
  Calendar,
  ShieldCheck,
  Plus,
  ChevronRight,
  Settings,
  Database,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

interface AdminDashboardProps {
  admin: AdminProfile;
  totalStudents: number;
  totalTeachers: number;
  totalClasses: number;
  totalSubjects: number;
  totalSchedules: number;
  onNavigate: (screen: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  admin,
  totalStudents,
  totalTeachers,
  totalClasses,
  totalSubjects,
  totalSchedules,
  onNavigate,
}) => {
  return (
    <div className="min-h-full flex-1 flex flex-col bg-slate-50 dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      {/* Admin Profile Banner */}
      <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-4 sm:p-5 text-white shadow-xl space-y-3 relative overflow-hidden border border-blue-800/40">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={admin.avatarUrl}
              alt={admin.name}
              className="w-11 h-11 rounded-2xl border-2 border-white/20 object-cover shadow-sm"
            />
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-blue-200 bg-blue-800/60 px-2 py-0.5 rounded-md border border-blue-600/40">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                {admin.roleTitle}
              </span>
              <h2 className="text-sm font-bold text-white mt-0.5">{admin.name}</h2>
              <p className="text-[10px] text-blue-200/80 font-medium">{admin.schoolName}</p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-1 rounded-lg font-bold">
              SYSTEM ONLINE
            </span>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-white/10 text-center">
          <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
            <div className="text-[10px] text-blue-200">Siswa Terdaftar</div>
            <div className="text-base font-black text-white">{totalStudents}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
            <div className="text-[10px] text-blue-200">Guru Pengampu</div>
            <div className="text-base font-black text-white">{totalTeachers}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
            <div className="text-[10px] text-blue-200">Total Kelas</div>
            <div className="text-base font-black text-white">{totalClasses}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
            <div className="text-[10px] text-blue-200">Jadwal Ujian</div>
            <div className="text-base font-black text-white">{totalSchedules}</div>
          </div>
        </div>
      </div>

      {/* Main Admin Feature Navigation Cards */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-1.5 px-1">
          <Database className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          <span>Manajemen Master Data Sekolah</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Card 1: Kelola Akun Siswa & Guru */}
          <button
            onClick={() => onNavigate('admin_accounts')}
            className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700/80 hover:border-blue-500 text-left transition-all shadow-sm hover:shadow-md group flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  Kelola Akun Siswa & Guru
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Tambah, edit, reset password & status akun SMAN 15
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Card 2: Kelola Kelas & Matpel */}
          <button
            onClick={() => onNavigate('admin_master_data')}
            className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700/80 hover:border-blue-500 text-left transition-all shadow-sm hover:shadow-md group flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  Kelola Kelas & Mata Pelajaran
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Pengaturan Rombel (X, XI, XII) & Wali Kelas
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Card 3: Kelola Jadwal Ujian */}
          <button
            onClick={() => onNavigate('admin_exam_manager')}
            className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700/80 hover:border-blue-500 text-left transition-all shadow-sm hover:shadow-md group flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  Kelola Jadwal & Sesi Ujian
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Atur jam, alokasi kelas target, token & durasi
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Card 4: Monitoring Keamanan Sistem */}
          <button
            onClick={() => onNavigate('teacher_monitoring')}
            className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700/80 hover:border-blue-500 text-left transition-all shadow-sm hover:shadow-md group flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  Monitoring Sesi Real-Time
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Pantau koneksi, gawai siswa & kunci ujian
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Quick Action Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-4 text-white shadow-md flex items-center justify-between">
        <div className="space-y-0.5">
          <div className="text-xs font-bold flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Generate Token Ujian Otomatis</span>
          </div>
          <p className="text-[10px] text-blue-100">
            Perbarui token keamanan untuk semua ujian aktif hari ini
          </p>
        </div>
        <button
          onClick={() => alert('Token Ujian Hari Ini Berhasil Diperbarui: "SEM15X"')}
          className="px-3 py-2 bg-white text-blue-700 hover:bg-blue-50 font-bold rounded-xl text-xs transition-all shadow-sm active:scale-95 whitespace-nowrap"
        >
          Reset Token
        </button>
      </div>
    </div>
  );
};

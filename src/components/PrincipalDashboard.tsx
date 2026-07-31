import React from 'react';
import { PrincipalProfile } from '../types';
import {
  Award,
  ShieldCheck,
  TrendingUp,
  Users,
  CheckCircle2,
  FileSpreadsheet,
  Download,
  AlertTriangle,
  BarChart3,
  Building2,
  Sparkles,
} from 'lucide-react';

interface PrincipalDashboardProps {
  principal: PrincipalProfile;
  onNavigate?: (screen: string) => void;
}

export const PrincipalDashboard: React.FC<PrincipalDashboardProps> = ({
  principal,
  onNavigate,
}) => {
  return (
    <div className="min-h-full flex-1 flex flex-col bg-slate-50 dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      {/* Principal Welcome Banner */}
      <div className="bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-900 rounded-3xl p-5 text-white shadow-xl space-y-3 border border-blue-800/40 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={principal.avatarUrl}
              alt={principal.name}
              className="w-12 h-12 rounded-2xl border-2 border-white/20 object-cover shadow-md"
            />
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded-md border border-amber-500/30">
                <Award className="w-3 h-3 text-amber-400" />
                {principal.title}
              </span>
              <h2 className="text-sm font-bold text-white mt-0.5">{principal.name}</h2>
              <p className="text-[10px] text-blue-200/80 font-mono">NIP: {principal.nip}</p>
            </div>
          </div>

          <div className="hidden sm:block text-right">
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-1 rounded-xl">
              SMAN 15 SEMARANG AUDIT VERIFIED
            </span>
          </div>
        </div>

        {/* High-level School Metrics */}
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-center">
          <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
            <div className="text-[10px] text-blue-200">Tingkat Kejujuran</div>
            <div className="text-lg font-black text-emerald-400 mt-0.5">98.4%</div>
            <div className="text-[9px] text-emerald-300">Bebas Pelanggaran</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
            <div className="text-[10px] text-blue-200">Partisipasi Siswa</div>
            <div className="text-lg font-black text-white mt-0.5">1,080</div>
            <div className="text-[9px] text-blue-200">99.2% Dari Total Siswa</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
            <div className="text-[10px] text-blue-200">Rata-rata Nilai</div>
            <div className="text-lg font-black text-amber-300 mt-0.5">83.8</div>
            <div className="text-[9px] text-amber-200">+3.2 vs Semester Lalu</div>
          </div>
        </div>
      </div>

      {/* Grade Level Breakdown for Principal */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-3">
        <h3 className="text-xs font-bold text-slate-900 dark:text-white flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <BarChart3 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Performa & Integritas Per Tingkat Angkatan</span>
          </span>
          <span className="text-[10px] text-slate-400 font-normal">Semester Genap 2026</span>
        </h3>

        <div className="space-y-3 text-xs">
          {/* Kelas X */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-slate-700 dark:text-slate-300">
              <span>Kelas X (360 Siswa)</span>
              <span className="text-emerald-600 dark:text-emerald-400">Integritas 99.1% • Rata-Rata: 82.5</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: '99%' }}></div>
            </div>
          </div>

          {/* Kelas XI */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-slate-700 dark:text-slate-300">
              <span>Kelas XI (360 Siswa)</span>
              <span className="text-blue-600 dark:text-blue-400">Integritas 98.0% • Rata-Rata: 84.2</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full rounded-full" style={{ width: '98%' }}></div>
            </div>
          </div>

          {/* Kelas XII */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-slate-700 dark:text-slate-300">
              <span>Kelas XII (360 Siswa)</span>
              <span className="text-indigo-600 dark:text-indigo-400">Integritas 98.2% • Rata-Rata: 85.0</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full rounded-full" style={{ width: '98%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Security Audit & Executive Actions */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-3">
        <h3 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Audit Sistem Kiosk Anti-Kecurangan</span>
        </h3>

        <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-100 dark:border-slate-700/40 text-xs space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Sistem Fullscreen & Lock Task:</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">AKTIF 100%</span>
          </div>
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Deteksi Pindah Background:</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">AKTIF (Auto-Log)</span>
          </div>
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Siswa Terkunci Pelanggaran:</span>
            <span className="font-bold text-rose-500">2 Siswa (Sudah Ditangani)</span>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <button
            onClick={() => alert('Laporan Eksekutif Hasil Ujian & Audit Keamanan SMAN 15 Semarang berhasil diunduh (PDF)!')}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl text-xs shadow-md shadow-blue-600/30 flex items-center justify-center gap-2 transition-all active:scale-98"
          >
            <Download className="w-4 h-4" />
            <span>Unduh Laporan Audit Kepala Sekolah (PDF)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

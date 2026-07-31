import React from 'react';
import { BarChart3, Download, Award, CheckCircle2, ArrowLeft, TrendingUp, Users, FileSpreadsheet } from 'lucide-react';

interface TeacherResultsScreenProps {
  onBack: () => void;
}

export const TeacherResultsScreen: React.FC<TeacherResultsScreenProps> = ({ onBack }) => {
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
          <BarChart3 className="w-4 h-4 text-emerald-500" />
          <span>Analisis Hasil & Rekap Nilai</span>
        </h2>
        <div className="w-8"></div>
      </div>

      {/* Summary Stats Cards */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-4 sm:p-5 text-white shadow-xl space-y-3">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-[10px] uppercase font-semibold text-blue-200">PAS Fisika Utama</span>
            <h3 className="text-base font-bold text-white">Ringkasan Statistik Kelas XI MIPA</h3>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs border border-emerald-400/30">
            Tuntas KKM: 96%
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center pt-2">
          <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
            <div className="text-xs text-blue-200">Rata-rata</div>
            <div className="text-lg font-black text-white mt-0.5">84.2</div>
          </div>
          <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
            <div className="text-xs text-emerald-300">Nilai Tertinggi</div>
            <div className="text-lg font-black text-emerald-400 mt-0.5">98.0</div>
          </div>
          <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
            <div className="text-xs text-amber-300">Nilai Terendah</div>
            <div className="text-lg font-black text-amber-300 mt-0.5">68.0</div>
          </div>
        </div>
      </div>

      {/* Grade Distribution Breakdown Visual */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-3">
        <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center justify-between">
          <span>Distribusi Sebaran Nilai</span>
          <span className="text-[10px] text-slate-400">Total 36 Siswa</span>
        </h4>

        <div className="space-y-2 text-xs">
          <div>
            <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1">
              <span>Sangat Baik (90 - 100)</span>
              <span className="font-bold">14 Siswa (39%)</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: '39%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1">
              <span>Baik (80 - 89)</span>
              <span className="font-bold">18 Siswa (50%)</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full rounded-full" style={{ width: '50%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1">
              <span>Cukup (75 - 79)</span>
              <span className="font-bold">3 Siswa (8%)</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-amber-500 h-full rounded-full" style={{ width: '8%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 mb-1">
              <span>Remidial (&lt; 75)</span>
              <span className="font-bold">1 Siswa (3%)</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-rose-500 h-full rounded-full" style={{ width: '3%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Export Action Buttons */}
      <div className="space-y-2 pt-2">
        <button
          onClick={() => alert('Rekap Nilai Format Excel (.xlsx) SMAN 15 Semarang berhasil diproses dan diunduh!')}
          className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-xs shadow-md shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all active:scale-98"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Ekspor Rekap Nilai Ke Excel (.xlsx)</span>
        </button>

        <button
          onClick={() => alert('Laporan Statistik Ujian Format PDF SMAN 15 Semarang berhasil diunduh!')}
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl text-xs shadow-md shadow-blue-600/30 flex items-center justify-center gap-2 transition-all active:scale-98"
        >
          <Download className="w-4 h-4" />
          <span>Cetak Laporan Hasil Ujian (PDF)</span>
        </button>
      </div>
    </div>
  );
};

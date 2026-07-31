import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Award, ShieldCheck, Clock, Calendar, ArrowRight, FileCheck } from 'lucide-react';
import sman15Logo from '../assets/images/sman15_logo_1785496194666.jpg';

interface ExamFinishModalProps {
  examTitle: string;
  violationsCount: number;
  onGoToHistory: () => void;
  onGoToDashboard: () => void;
}

export const ExamFinishModal: React.FC<ExamFinishModalProps> = ({
  examTitle,
  violationsCount,
  onGoToHistory,
  onGoToDashboard,
}) => {
  useEffect(() => {
    // Fire confetti victory celebration
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#2563eb', '#3b82f6', '#10b981', '#f59e0b'],
    });
  }, []);

  return (
    <div className="min-h-full flex-1 flex flex-col bg-slate-50 dark:bg-slate-900 p-4 sm:p-6 justify-between text-slate-900 dark:text-white">
      
      {/* Top Header Badge */}
      <div className="flex items-center justify-between pt-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
            Ujian Berhasil Dikumpulkan
          </span>
        </div>
        <span className="text-[10px] text-slate-400 font-mono">ID: SUB-15029</span>
      </div>

      {/* Main Success Card */}
      <div className="my-auto space-y-4 py-4 text-center">
        
        {/* Badge & Trophy Graphic */}
        <div className="relative mx-auto w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-500 p-4 shadow-xl shadow-blue-500/20 flex items-center justify-center text-white">
          <Award className="w-10 h-10" />
        </div>

        <div className="space-y-1">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            Tercatat Resmi di Server SMAN 15
          </span>
          <h2 className="text-lg font-black text-slate-900 dark:text-white leading-tight pt-1">
            Selamat, Lembar Jawab Terkirim!
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
            {examTitle}
          </p>
        </div>

        {/* Verification Certificate Receipt Card */}
        <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-sm text-left space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700/60 text-xs">
            <span className="text-slate-500 dark:text-slate-400">Status Validasi Keamanan:</span>
            <span className={`font-bold px-2.5 py-0.5 rounded-full text-[10px] ${
              violationsCount === 0
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300'
                : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border border-amber-300'
            }`}>
              {violationsCount === 0 ? 'Bebas Pelanggaran (Clean)' : `${violationsCount} Catatan Peringatan`}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-100 dark:border-slate-700/40">
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3 text-blue-500" />
                <span>Waktu Pengerjaan</span>
              </div>
              <div className="font-bold text-slate-800 dark:text-white mt-0.5">42 Menit 18 Detik</div>
            </div>

            <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-100 dark:border-slate-700/40">
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-indigo-500" />
                <span>Waktu Kirim</span>
              </div>
              <div className="font-bold text-slate-800 dark:text-white mt-0.5">31 Juli 2026, 08:44</div>
            </div>
          </div>
        </div>

      </div>

      {/* Action Buttons */}
      <div className="space-y-2 pt-2">
        <button
          onClick={onGoToHistory}
          className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl text-xs shadow-md shadow-blue-600/30 flex items-center justify-center gap-2 transition-all active:scale-98"
        >
          <FileCheck className="w-4 h-4" />
          <span>Lihat Riwayat & Hasil Ujian</span>
        </button>

        <button
          onClick={onGoToDashboard}
          className="w-full py-3 px-4 bg-white dark:bg-slate-800 hover:bg-slate-100 text-slate-700 dark:text-slate-200 font-bold rounded-2xl text-xs border border-slate-200 dark:border-slate-700 transition-all text-center"
        >
          Kembali ke Dashboard Utama
        </button>
      </div>

    </div>
  );
};

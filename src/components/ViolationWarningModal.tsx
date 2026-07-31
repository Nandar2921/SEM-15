import React from 'react';
import { AlertOctagon, ShieldAlert, Lock, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';

interface ViolationWarningModalProps {
  isOpen: boolean;
  violationCount: number;
  maxViolations: number;
  onDismiss: () => void;
  onTeacherUnlock?: () => void;
}

export const ViolationWarningModal: React.FC<ViolationWarningModalProps> = ({
  isOpen,
  violationCount,
  maxViolations,
  onDismiss,
  onTeacherUnlock,
}) => {
  if (!isOpen) return null;

  const isLocked = violationCount >= maxViolations;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className={`w-full max-w-sm rounded-3xl p-5 shadow-2xl border text-center space-y-4 animate-in fade-in zoom-in-95 duration-200 ${
        isLocked
          ? 'bg-slate-900 border-rose-500/80 text-white'
          : 'bg-white dark:bg-slate-900 border-amber-500/80 text-slate-900 dark:text-white'
      }`}>
        
        {/* Siren Icon Warning Graphic */}
        <div className="mx-auto w-16 h-16 rounded-full flex items-center justify-center relative">
          <div className={`absolute inset-0 rounded-full animate-ping opacity-30 ${
            isLocked ? 'bg-rose-500' : 'bg-amber-500'
          }`}></div>
          <div className={`relative w-14 h-14 rounded-full flex items-center justify-center ${
            isLocked
              ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/50'
              : 'bg-amber-500 text-white shadow-lg shadow-amber-500/40'
          }`}>
            {isLocked ? <Lock className="w-8 h-8" /> : <AlertOctagon className="w-8 h-8" />}
          </div>
        </div>

        {/* Title */}
        <div>
          <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-1 ${
            isLocked
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
              : 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40'
          }`}>
            {isLocked ? 'AKSES UJIAN TERKUNCI' : 'PERINGATAN DETEKSI PELANGGARAN'}
          </span>
          <h2 className="text-base font-bold leading-snug">
            {isLocked
              ? 'Ujian Dibekukan Oleh Sistem SEM'
              : 'Anda Terdeteksi Meninggalkan Layar Ujian!'}
          </h2>
        </div>

        {/* Violation Count Badge */}
        <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 flex items-center justify-between text-xs">
          <span className="text-slate-600 dark:text-slate-400 font-medium">Jumlah Pelanggaran:</span>
          <span className={`font-black px-2.5 py-0.5 rounded-lg font-mono ${
            isLocked
              ? 'bg-rose-600 text-white'
              : 'bg-amber-500 text-white'
          }`}>
            {violationCount} dari {maxViolations} Batas Maksimal
          </span>
        </div>

        {/* Message Explanation */}
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {isLocked
            ? 'Batas pelanggaran telah terlampaui. Pindah layar atau membuka aplikasi lain terdeteksi oleh server pengawas. Minta pengawas di kelas untuk membuka kembali lembar ujian Anda menggunakan PIN Khusus.'
            : 'Sistem mencatat aktivitas meminimalkan/berpindah aplikasi. Setiap aktivitas keluar aplikasi tercatat langsung pada Dashboard Pengawas.'}
        </p>

        {/* Action Buttons */}
        {isLocked ? (
          <div className="space-y-2 pt-1">
            <button
              onClick={onTeacherUnlock}
              className="w-full py-3 px-4 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-2xl text-xs shadow-md shadow-rose-600/30 flex items-center justify-center gap-2 transition-all"
            >
              <Lock className="w-4 h-4" />
              <span>Buka Kunci (Minta PIN Pengawas)</span>
            </button>
          </div>
        ) : (
          <button
            onClick={onDismiss}
            className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-2xl text-xs shadow-md shadow-amber-500/30 flex items-center justify-center gap-2 transition-all active:scale-98"
          >
            <span>Saya Mengerti & Kembali ke Soal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}

      </div>
    </div>
  );
};

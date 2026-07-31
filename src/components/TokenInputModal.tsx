import React, { useState } from 'react';
import { QrCode, Lock, CheckCircle2, AlertCircle, ArrowRight, X, Camera, RefreshCw } from 'lucide-react';

interface TokenInputModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTokenValid: (token: string) => void;
}

export const TokenInputModal: React.FC<TokenInputModalProps> = ({
  isOpen,
  onClose,
  onTokenValid,
}) => {
  const [activeTab, setActiveTab] = useState<'pin' | 'qr'>('pin');
  const [tokenInput, setTokenInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  if (!isOpen) return null;

  const validDemoToken = 'SEM15X';

  const handleValidateToken = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = tokenInput.trim().toUpperCase();
    if (cleaned === validDemoToken || cleaned.length >= 5) {
      setErrorMessage('');
      onTokenValid(cleaned);
    } else {
      setErrorMessage('Kode Token tidak valid atau belum diaktifkan pengawas.');
    }
  };

  const handleQuickDemoFill = () => {
    setTokenInput(validDemoToken);
    setErrorMessage('');
  };

  const handleSimulateQRScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setTokenInput(validDemoToken);
      onTokenValid(validDemoToken);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white space-y-4 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header Modal */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold leading-tight">Otentikasi Ujian</h3>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">SMA Negeri 15 Semarang</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex gap-1 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('pin')}
            className={`flex-1 py-1.5 font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'pin'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Ketik Token PIN</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('qr')}
            className={`flex-1 py-1.5 font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'qr'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Pindai Kode QR</span>
          </button>
        </div>

        {activeTab === 'pin' ? (
          <form onSubmit={handleValidateToken} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 text-center">
                Masukkan Kode Token (6 Karakter)
              </label>

              {/* Box style input */}
              <div className="relative">
                <input
                  type="text"
                  maxLength={6}
                  value={tokenInput}
                  onChange={(e) => {
                    setTokenInput(e.target.value.toUpperCase());
                    setErrorMessage('');
                  }}
                  placeholder="SEM15X"
                  className="w-full text-center tracking-[0.4em] font-mono text-lg font-black py-3 px-4 bg-slate-50 dark:bg-slate-800 border-2 border-blue-500/50 rounded-2xl focus:border-blue-600 focus:outline-none uppercase text-blue-600 dark:text-blue-400"
                  autoFocus
                />
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 text-center mt-1">
                Dapatkan kode token dari guru/pengawas di dalam kelas.
              </p>
            </div>

            {errorMessage && (
              <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl text-xs shadow-md shadow-blue-600/30 flex items-center justify-center gap-2 transition-all active:scale-98"
            >
              <span>Validasi & Buka Petunjuk Ujian</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-center">
              <button
                type="button"
                onClick={handleQuickDemoFill}
                className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold hover:underline inline-flex items-center gap-1"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Isi Token Demo Auto ({validDemoToken})</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-3 text-center">
            {/* Camera View Simulator */}
            <div className="relative w-full h-44 bg-slate-950 rounded-2xl overflow-hidden border-2 border-blue-500/40 flex flex-col items-center justify-center">
              {/* Scanning Laser Line */}
              <div className="absolute inset-x-0 h-0.5 bg-blue-500 shadow-[0_0_15px_#3b82f6] animate-pulse top-1/2 -translate-y-1/2 z-20"></div>

              {/* Target Square */}
              <div className="w-28 h-28 border-2 border-dashed border-blue-400/80 rounded-xl relative z-10 flex items-center justify-center bg-blue-500/5">
                <QrCode className="w-12 h-12 text-blue-400/60" />
              </div>

              <div className="absolute bottom-2 inset-x-0 text-center z-20">
                <span className="text-[10px] text-blue-200 font-mono bg-slate-900/80 px-2 py-0.5 rounded-full backdrop-blur-md">
                  {isScanning ? 'Membaca Kode QR...' : 'Arahkan Kamera ke Kode QR Pengawas'}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSimulateQRScan}
              disabled={isScanning}
              className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl text-xs shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all"
            >
              <Camera className="w-4 h-4" />
              <span>{isScanning ? 'Mendeteksi...' : 'Simulasikan Scan QR Pengawas'}</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

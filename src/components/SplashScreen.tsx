import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowRight, Lock, Award } from 'lucide-react';
import sman15Logo from '../assets/images/sman15_logo_1785496194666.jpg';

interface SplashScreenProps {
  onStart: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onStart }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      // auto transition or prompt
    }, 2500);
    return () => clearTimeout(timer);
  }, [onStart]);

  return (
    <div className="min-h-full flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-blue-900 via-blue-950 to-slate-950 text-white relative overflow-hidden">
      {/* Background Decorative Rings */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Header Badge */}
      <div className="pt-4 flex justify-between items-center z-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-blue-200 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
          Mobile Exam Security v2.4
        </span>
        <span className="text-[11px] text-blue-300/80 font-mono">SEMARANG</span>
      </div>

      {/* Center Branding Content */}
      <div className="my-auto text-center flex flex-col items-center z-10 py-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative mb-6"
        >
          {/* Logo Glow Ring */}
          <div className="absolute inset-0 bg-blue-500/30 rounded-3xl blur-xl animate-pulse"></div>
          <div className="relative w-28 h-28 rounded-3xl bg-white p-2.5 shadow-2xl border-2 border-blue-400/40 flex items-center justify-center">
            <img
              src={sman15Logo}
              alt="SMA Negeri 15 Semarang"
              className="w-full h-full object-contain rounded-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="space-y-2"
        >
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white font-sans">
            Secure Exam Mobile
          </h1>
          <p className="text-blue-200 font-semibold text-sm tracking-wide">
            (S E M)
          </p>
          <div className="inline-block px-3 py-1 rounded-lg bg-blue-800/60 border border-blue-600/40 text-blue-100 text-xs font-semibold mt-1">
            SMA Negeri 15 Semarang
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.4 }}
          className="text-xs text-slate-300 max-w-xs mt-4 leading-relaxed font-light"
        >
          Sistem Ujian Digital Mandiri Berbasis Anti-Kecurangan Real-Time untuk Lingkungan Pendidikan Modern.
        </motion.p>
      </div>

      {/* Bottom Loading / Action Section */}
      <div className="pb-4 z-10 space-y-4">
        {/* Animated Loading Bar */}
        <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden p-0.5 border border-white/10">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            className="h-full bg-gradient-to-r from-blue-400 to-indigo-300 rounded-full"
          />
        </div>

        <button
          onClick={onStart}
          className="w-full py-3.5 px-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/30 border border-blue-400/30 flex items-center justify-center gap-2 transition-all active:scale-98"
        >
          <span>Masuk ke Aplikasi</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="text-center text-[10px] text-slate-400 flex items-center justify-center gap-1">
          <Lock className="w-3 h-3 text-emerald-400" />
          <span>Sistem Ujian Terenkripsi & Terintegrasi SMAN 15</span>
        </div>
      </div>
    </div>
  );
};

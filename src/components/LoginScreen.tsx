import React, { useState } from 'react';
import { UserRole } from '../types';
import {
  Lock,
  User,
  KeyRound,
  ArrowRight,
  Shield,
  CheckCircle2,
  School,
  ShieldCheck,
  Award,
  HelpCircle,
  X,
  MessageSquare,
  Send,
  RefreshCw,
} from 'lucide-react';
import sman15Logo from '../assets/images/sman15_logo_1785496194666.jpg';
import heroImg from '../assets/images/secure_exam_hero_1785496207190.jpg';

interface LoginScreenProps {
  onLoginSuccess: (role: UserRole) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [role, setRole] = useState<UserRole>('siswa');
  const [nisn, setNisn] = useState('0068492015');
  const [password, setPassword] = useState('••••••••');
  const [selectedClass, setSelectedClass] = useState('XI MIPA 1');
  const [rememberMe, setRememberMe] = useState(true);

  // Forgot Password Modal state
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [resetIdNumber, setResetIdNumber] = useState('');
  const [resetName, setResetName] = useState('');
  const [resetSubmitted, setResetSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess(role);
  };

  const handleRequestPasswordReset = (e: React.FormEvent) => {
    e.preventDefault();
    setResetSubmitted(true);
  };

  const handleQuickDemo = (selectedRole: UserRole) => {
    setRole(selectedRole);
    if (selectedRole === 'siswa') setNisn('0068492015');
    else if (selectedRole === 'guru') setNisn('19750812');
    else if (selectedRole === 'admin') setNisn('admin.sem15');
    else setNisn('19680512');
    setPassword('sman15pass');
    onLoginSuccess(selectedRole);
  };

  return (
    <div className="min-h-full flex-1 flex flex-col bg-slate-50 dark:bg-slate-900 p-4 sm:p-5 justify-between">
      {/* Header Branding */}
      <div className="flex items-center justify-between pt-1 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white shadow-md p-1 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
            <img
              src={sman15Logo}
              alt="SMAN 15 Semarang"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
              SEM SMAN 15
            </h2>
            <p className="text-[10px] text-blue-600 dark:text-blue-400 font-medium">
              Secure Exam Mobile
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80 px-2 py-0.5 rounded-full">
          <Shield className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
          Anti-Cheat v2.4
        </span>
      </div>

      {/* Hero Graphic Card */}
      <div className="my-2 rounded-2xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800 bg-gradient-to-r from-blue-900 to-indigo-900 relative">
        <img
          src={heroImg}
          alt="Digital Exam Illustration"
          className="w-full h-24 object-cover opacity-60 mix-blend-overlay"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 p-3 flex flex-col justify-end bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent text-white">
          <span className="text-[9px] uppercase tracking-wider text-blue-300 font-bold">Portal Resmi Pelaksanaan Ujian</span>
          <p className="text-[11px] font-semibold text-slate-100 leading-snug">
            Sistem Ujian Terkunci Digital SMAN 15 Semarang
          </p>
        </div>
      </div>

      {/* Role Switcher Tabs */}
      <div className="grid grid-cols-4 gap-1 p-1 bg-slate-200/80 dark:bg-slate-800/80 rounded-xl mb-3 text-[11px] font-bold">
        <button
          type="button"
          onClick={() => setRole('siswa')}
          className={`py-1.5 rounded-lg transition-all ${
            role === 'siswa' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Siswa
        </button>
        <button
          type="button"
          onClick={() => setRole('guru')}
          className={`py-1.5 rounded-lg transition-all ${
            role === 'guru' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Guru
        </button>
        <button
          type="button"
          onClick={() => setRole('admin')}
          className={`py-1.5 rounded-lg transition-all ${
            role === 'admin' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Admin
        </button>
        <button
          type="button"
          onClick={() => setRole('kepala_sekolah')}
          className={`py-1.5 rounded-lg transition-all ${
            role === 'kepala_sekolah' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Kepala
        </button>
      </div>

      {/* Form Container */}
      <form onSubmit={handleSubmit} className="space-y-3 my-auto text-xs">
        <div>
          <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {role === 'siswa'
              ? 'NISN Siswa'
              : role === 'guru'
              ? 'NIP Guru'
              : role === 'admin'
              ? 'Username Admin'
              : 'NIP Kepala Sekolah'}
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={nisn}
              onChange={(e) => setNisn(e.target.value)}
              placeholder="Masukkan ID Akun"
              className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>
        </div>

        {role === 'siswa' && (
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Kelas & Rombongan Belajar
            </label>
            <div className="relative">
              <School className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer"
              >
                <option value="XI MIPA 1">XI MIPA 1</option>
                <option value="XI MIPA 2">XI MIPA 2</option>
                <option value="XI MIPA 3">XI MIPA 3</option>
                <option value="XI IPS 1">XI IPS 1</option>
              </select>
            </div>
          </div>
        )}

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              Kata Sandi / Password
            </label>
            <button
              type="button"
              onClick={() => setIsForgotPasswordOpen(true)}
              className="text-[10px] text-blue-600 dark:text-blue-400 font-bold hover:underline"
            >
              Lupa Password?
            </button>
          </div>
          <div className="relative">
            <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className={`w-full py-2.5 px-4 font-bold rounded-xl text-white text-xs shadow-md transition-all flex items-center justify-center gap-2 active:scale-98 ${
            role === 'siswa'
              ? 'bg-blue-600 hover:bg-blue-700'
              : role === 'guru'
              ? 'bg-indigo-600 hover:bg-indigo-700'
              : role === 'admin'
              ? 'bg-emerald-600 hover:bg-emerald-700'
              : 'bg-amber-600 hover:bg-amber-700'
          }`}
        >
          <span>
            Masuk Sebagai{' '}
            {role === 'siswa'
              ? 'Siswa'
              : role === 'guru'
              ? 'Guru'
              : role === 'admin'
              ? 'Admin'
              : 'Kepala Sekolah'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Info Card: Dari Mana Mendapatkan Akun & Password */}
      <div className="mt-3 p-3 bg-blue-50/90 dark:bg-slate-800/90 border border-blue-200/90 dark:border-slate-700/80 rounded-2xl text-xs space-y-1.5 shadow-xs">
        <div className="flex items-center gap-2 font-bold text-blue-900 dark:text-blue-300">
          <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
          <span className="text-xs font-bold">Dari Mana Siswa & Guru Mendapatkan Akun & Password?</span>
        </div>
        <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-normal">
          • <strong className="text-slate-900 dark:text-white">Akun Resmi</strong>: Diterbitkan terpusat oleh <strong className="text-blue-700 dark:text-blue-300">Tim IT / Admin SMAN 15 Semarang</strong> (Username: NISN / NIP).
        </p>
        <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-normal">
          • <strong className="text-slate-900 dark:text-white">Password Awal</strong>: Tercetak pada <strong className="text-blue-700 dark:text-blue-300">Kartu Peserta Ujian</strong>. Jika lupa, klik <em>"Lupa Password?"</em> di atas atau hubungi Proktor.
        </p>
      </div>

      {/* Quick Demo Presets */}
      <div className="mt-3 pt-2.5 border-t border-slate-200 dark:border-slate-800 space-y-2">
        <div className="text-xs text-slate-500 dark:text-slate-400 text-center font-bold tracking-wide">
          Masuk Cepat Demo Role:
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <button
            onClick={() => handleQuickDemo('siswa')}
            type="button"
            className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200/80 dark:border-blue-900 text-blue-700 dark:text-blue-300 font-bold hover:bg-blue-100 transition-all text-center active:scale-98"
          >
            Siswa
          </button>
          <button
            onClick={() => handleQuickDemo('guru')}
            type="button"
            className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200/80 dark:border-indigo-900 text-indigo-700 dark:text-indigo-300 font-bold hover:bg-indigo-100 transition-all text-center active:scale-98"
          >
            Guru
          </button>
          <button
            onClick={() => handleQuickDemo('admin')}
            type="button"
            className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 font-bold hover:bg-emerald-100 transition-all text-center active:scale-98"
          >
            Admin
          </button>
          <button
            onClick={() => handleQuickDemo('kepala_sekolah')}
            type="button"
            className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-900 text-amber-700 dark:text-amber-300 font-bold hover:bg-amber-100 transition-all text-center active:scale-98"
          >
            Kepala
          </button>
        </div>
      </div>

      {/* Modal Lupa Password & Bantuan Akses */}
      {isForgotPasswordOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 w-full max-w-sm rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-2xl space-y-4 animate-fadeIn text-xs">
            <div className="flex items-center justify-between border-b pb-2.5 border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-xl text-blue-600 dark:text-blue-400">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                    Lupa Password / Bantuan Akun
                  </h3>
                  <p className="text-[10px] text-slate-500">SMAN 15 Semarang CBT System</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsForgotPasswordOpen(false);
                  setResetSubmitted(false);
                }}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {resetSubmitted ? (
              <div className="text-center py-4 space-y-3">
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                    Permintaan Reset Berhasil Terkirim!
                  </h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 leading-snug">
                    Tiket reset password untuk ID <strong>{resetIdNumber || 'NISN/NIP'}</strong> atas nama <strong>{resetName || 'User'}</strong> telah masuk ke Dashboard Admin Proktor.
                  </p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-950/50 p-2.5 rounded-2xl border border-blue-200 dark:border-blue-900 text-[10px] text-blue-900 dark:text-blue-200 text-left space-y-1">
                  <span className="font-bold block">Langkah Selanjutnya:</span>
                  <span>1. Hubungi Proktor Ruang Ujian / Wali Kelas Anda.</span><br />
                  <span>2. Admin akan mereset password ke default: <strong>sman15#2026</strong></span>
                </div>
                <button
                  onClick={() => {
                    setIsForgotPasswordOpen(false);
                    setResetSubmitted(false);
                  }}
                  className="w-full py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all"
                >
                  Tutup & Kembali Ke Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleRequestPasswordReset} className="space-y-3">
                <div className="bg-slate-50 dark:bg-slate-900/80 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <span className="font-bold text-slate-900 dark:text-white text-[11px] block">
                    Bagaimana Pengisian Akun Dilakukan?
                  </span>
                  <p className="text-[10px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    Seluruh akun (Siswa, Guru, Staf, & Kepala Sekolah) didaftarkan dan dikelola terpusat oleh <strong>Admin IT SMAN 15 Semarang</strong> melalui fitur <em>Import Master Data Excel</em>.
                  </p>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Masukkan NISN (Siswa) atau NIP (Guru/Staf)
                  </label>
                  <input
                    type="text"
                    required
                    value={resetIdNumber}
                    onChange={(e) => setResetIdNumber(e.target.value)}
                    placeholder="Contoh: 0068492015"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nama Lengkap Anda
                  </label>
                  <input
                    type="text"
                    required
                    value={resetName}
                    onChange={(e) => setResetName(e.target.value)}
                    placeholder="Nama Lengkap Sesuai Absen"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div className="pt-1 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsForgotPasswordOpen(false)}
                    className="w-1/3 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl hover:bg-slate-200 transition-all"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md transition-all"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Kirim Tiket Reset</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};


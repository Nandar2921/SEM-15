import React, { useState } from 'react';
import { UserRole } from '../types';
import { Lock, User, KeyRound, ArrowRight, Shield, CheckCircle2, School, ShieldCheck, Award } from 'lucide-react';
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess(role);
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
          <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Kata Sandi / Password
          </label>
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

      {/* Quick Demo Presets */}
      <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
        <div className="text-[10px] text-slate-500 dark:text-slate-400 text-center font-bold">
          Masuk Cepat Demo Role:
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[10px]">
          <button
            onClick={() => handleQuickDemo('siswa')}
            type="button"
            className="p-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 text-blue-700 dark:text-blue-300 font-bold hover:bg-blue-100 transition-all text-center"
          >
            Siswa
          </button>
          <button
            onClick={() => handleQuickDemo('guru')}
            type="button"
            className="p-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 text-indigo-700 dark:text-indigo-300 font-bold hover:bg-indigo-100 transition-all text-center"
          >
            Guru
          </button>
          <button
            onClick={() => handleQuickDemo('admin')}
            type="button"
            className="p-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 text-emerald-700 dark:text-emerald-300 font-bold hover:bg-emerald-100 transition-all text-center"
          >
            Admin
          </button>
          <button
            onClick={() => handleQuickDemo('kepala_sekolah')}
            type="button"
            className="p-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 text-amber-700 dark:text-amber-300 font-bold hover:bg-amber-100 transition-all text-center"
          >
            Kepala
          </button>
        </div>
      </div>
    </div>
  );
};


import React from 'react';
import { UserRole } from '../types';
import { Smartphone, Monitor, ShieldAlert, GraduationCap, UserCheck, ShieldCheck, Award, Layers, AlertOctagon } from 'lucide-react';

interface AppHeaderProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeScreen: string;
  onScreenChange: (screen: string) => void;
  isMobileFrame: boolean;
  onToggleFrame: () => void;
  onTriggerViolation: () => void;
  violationCount: number;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  currentRole,
  onRoleChange,
  activeScreen,
  onScreenChange,
  isMobileFrame,
  onToggleFrame,
  onTriggerViolation,
  violationCount,
}) => {
  const studentScreens = [
    { id: 'splash', name: '1. Splash Screen' },
    { id: 'login', name: '2. Login Akun' },
    { id: 'dashboard', name: '3. Dashboard Siswa' },
    { id: 'schedule', name: '4. Jadwal Ujian' },
    { id: 'instructions', name: '5. Petunjuk Ujian' },
    { id: 'exam', name: '6. Pengerjaan Soal (Anti-Cheat)' },
    { id: 'history', name: '7. Riwayat Hasil Ujian' },
  ];

  const teacherScreens = [
    { id: 'teacher_dashboard', name: 'Dashboard Guru' },
    { id: 'teacher_builder', name: 'Buat Soal & Token' },
    { id: 'teacher_monitoring', name: 'Real-time Monitoring' },
    { id: 'teacher_violations', name: 'Riwayat Pelanggaran' },
    { id: 'teacher_results', name: 'Analisis Hasil Ujian' },
  ];

  const adminScreens = [
    { id: 'admin_dashboard', name: 'Dashboard Admin' },
    { id: 'admin_accounts', name: 'Kelola Akun Siswa & Guru' },
    { id: 'admin_master_data', name: 'Kelola Kelas & Matpel' },
    { id: 'admin_exam_manager', name: 'Kelola Jadwal Ujian' },
  ];

  const principalScreens = [
    { id: 'principal_dashboard', name: 'Dashboard Kepala Sekolah' },
  ];

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
        
        {/* Brand & School Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-black text-white text-base shadow-sm ring-2 ring-blue-400/30">
            SEM
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-bold text-white tracking-tight text-sm sm:text-base">
              <span>Secure Exam Mobile</span>
              <span className="hidden md:inline px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[11px] font-medium border border-blue-500/30">
                SMA Negeri 15 Semarang
              </span>
            </div>
            <p className="text-[10px] text-slate-400 hidden sm:block">Aplikasi Ujian Digital Berbasis Anti-Curang</p>
          </div>
        </div>

        {/* Quick Nav Dropdown & Role Selector */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Role Switcher */}
          <div className="bg-slate-800 p-1 rounded-xl flex items-center gap-1 border border-slate-700 overflow-x-auto max-w-full no-scrollbar shrink-0">
            <button
              onClick={() => {
                onRoleChange('siswa');
                onScreenChange('dashboard');
              }}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                currentRole === 'siswa'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Siswa</span>
            </button>
            <button
              onClick={() => {
                onRoleChange('guru');
                onScreenChange('teacher_dashboard');
              }}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                currentRole === 'guru'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Guru</span>
            </button>
            <button
              onClick={() => {
                onRoleChange('admin');
                onScreenChange('admin_dashboard');
              }}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                currentRole === 'admin'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
            <button
              onClick={() => {
                onRoleChange('kepala_sekolah');
                onScreenChange('principal_dashboard');
              }}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                currentRole === 'kepala_sekolah'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Kepala Sekolah</span>
            </button>
          </div>

          {/* Screen Jumper Select */}
          <div className="flex items-center gap-1 bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1">
            <Layers className="w-3.5 h-3.5 text-blue-400 hidden sm:inline" />
            <select
              value={activeScreen}
              onChange={(e) => onScreenChange(e.target.value)}
              className="bg-transparent text-slate-200 text-xs font-medium focus:outline-none cursor-pointer py-0.5"
            >
              <optgroup label="📱 Layar Siswa (Student UI)">
                {studentScreens.map((s) => (
                  <option key={s.id} value={s.id} className="bg-slate-900 text-slate-100">
                    {s.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="👨‍🏫 Layar Guru & Pengawas">
                {teacherScreens.map((s) => (
                  <option key={s.id} value={s.id} className="bg-slate-900 text-slate-100">
                    {s.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="🛡️ Layar Admin Sekolah">
                {adminScreens.map((s) => (
                  <option key={s.id} value={s.id} className="bg-slate-900 text-slate-100">
                    {s.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="🎓 Layar Kepala Sekolah">
                {principalScreens.map((s) => (
                  <option key={s.id} value={s.id} className="bg-slate-900 text-slate-100">
                    {s.name}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          {/* Trigger Violation Demo Button */}
          {activeScreen === 'exam' && (
            <button
              onClick={onTriggerViolation}
              className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold hover:bg-amber-500/30 transition-all animate-pulse"
              title="Simulasikan siswa keluar dari aplikasi / pindah tab"
            >
              <AlertOctagon className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden lg:inline">Tes Anti-Curang</span>
            </button>
          )}

          {/* View Mode Toggle (Phone Frame vs Wide Screen) */}
          <button
            onClick={onToggleFrame}
            className={`p-1.5 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 transition-all ${
              isMobileFrame ? 'bg-blue-600/30 text-blue-300 border-blue-500/50' : ''
            }`}
            title={isMobileFrame ? 'Ubah ke Tampilan Luas (Responsive Desktop)' : 'Ubah ke Bingkai Smartphone'}
          >
            {isMobileFrame ? <Smartphone className="w-4 h-4 text-blue-400" /> : <Monitor className="w-4 h-4 text-slate-300" />}
          </button>
        </div>

      </div>
    </header>
  );
};

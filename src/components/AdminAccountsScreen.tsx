import React, { useState } from 'react';
import { StudentProfile, TeacherProfile } from '../types';
import {
  Users,
  Search,
  Plus,
  ArrowLeft,
  UserCheck,
  UserX,
  KeyRound,
  Edit2,
  Trash2,
  CheckCircle2,
  X,
  ShieldAlert,
} from 'lucide-react';

interface AdminAccountsScreenProps {
  students: StudentProfile[];
  teachers: TeacherProfile[];
  onBack: () => void;
}

interface ResetTicket {
  id: string;
  name: string;
  idNumber: string; // NISN or NIP
  role: 'Siswa' | 'Guru' | 'Staf TU' | 'Kepala Sekolah';
  time: string;
  status: 'pending' | 'resolved';
}

export const AdminAccountsScreen: React.FC<AdminAccountsScreenProps> = ({
  students: initialStudents = [],
  teachers: initialTeachers = [],
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<'siswa' | 'guru' | 'tickets'>('guru');
  const [searchQuery, setSearchQuery] = useState('');
  const [students, setStudents] = useState<StudentProfile[]>(initialStudents);
  const [teachers, setTeachers] = useState<TeacherProfile[]>(initialTeachers);

  // Password Reset Tickets State
  const [tickets, setTickets] = useState<ResetTicket[]>([
    {
      id: 'TCK-101',
      name: 'Drs. Supriyanto, M.Pd.',
      idNumber: '19750812 200003 1 002',
      role: 'Guru',
      time: '10 Menit lalu',
      status: 'pending',
    },
    {
      id: 'TCK-102',
      name: 'Siti Aminah, A.Md. (Staf TU)',
      idNumber: '19880415 201201 2 005',
      role: 'Staf TU',
      time: '25 Menit lalu',
      status: 'pending',
    },
    {
      id: 'TCK-103',
      name: 'Budi Santoso',
      idNumber: '0068492015',
      role: 'Siswa',
      time: '1 Jam lalu',
      status: 'pending',
    },
  ]);

  const [notification, setNotification] = useState<string | null>(null);

  // Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newIdNumber, setNewIdNumber] = useState(''); // NISN or NIP
  const [newSubInfo, setNewSubInfo] = useState(''); // Class or Subject
  const [newEmail, setNewEmail] = useState('');

  // Password Reset Modal State
  const [resetModalUser, setResetModalUser] = useState<{ name: string; idNumber: string } | null>(null);
  const [customNewPassword, setCustomNewPassword] = useState('sman15#2026');

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleResolveTicket = (ticketId: string, name: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status: 'resolved' } : t))
    );
    showToast(`Password untuk ${name} berhasil direset ke "sman15#2026" & status tiket diselesaikan.`);
  };

  const handleBatchResetStaff = () => {
    if (
      confirm(
        'APAKAH ANDA YAKIN?\nSistem akan mereset password SELURUH Guru & Staf ke password default: "sman15#2026".'
      )
    ) {
      showToast(`Berhasil mereset password ${teachers.length + 3} akun Guru & Staf TU ke default "sman15#2026".`);
    }
  };

  const handleConfirmResetPassword = () => {
    if (!resetModalUser) return;
    showToast(`Password untuk ${resetModalUser.name} (${resetModalUser.idNumber}) berhasil diubah menjadi "${customNewPassword}".`);
    setResetModalUser(null);
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    if (activeTab === 'siswa') {
      const newStudent: StudentProfile = {
        id: `STU-${Math.floor(10000 + Math.random() * 90000)}`,
        name: newName,
        nisn: newIdNumber || '006849' + Math.floor(1000 + Math.random() * 9000),
        classRoom: newSubInfo || 'XI MIPA 1',
        avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
        schoolName: 'SMA Negeri 15 Semarang',
        violationCount: 0,
        email: newEmail || `${newName.toLowerCase().replace(/\s+/g, '.')}@sman15semarang.sch.id`,
        status: 'active',
      };
      setStudents([newStudent, ...students]);
      alert(`Siswa ${newName} berhasil ditambahkan ke database SMAN 15 Semarang!`);
    } else {
      const newTeacher: TeacherProfile = {
        id: `TCH-${Math.floor(100000 + Math.random() * 900000)}`,
        name: newName,
        nip: newIdNumber || '19800101 200501 1 001',
        subject: newSubInfo || 'Informatika & Sains',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        schoolName: 'SMA Negeri 15 Semarang',
        email: newEmail || `${newName.toLowerCase().replace(/\s+/g, '.')}@sman15semarang.sch.id`,
        status: 'active',
      };
      setTeachers([newTeacher, ...teachers]);
      alert(`Guru ${newName} berhasil ditambahkan ke database SMAN 15 Semarang!`);
    }

    setIsAddModalOpen(false);
    setNewName('');
    setNewIdNumber('');
    setNewSubInfo('');
    setNewEmail('');
  };

  const handleToggleStatus = (id: string, type: 'siswa' | 'guru') => {
    if (type === 'siswa') {
      setStudents((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' } : s))
      );
    } else {
      setTeachers((prev) =>
        prev.map((t) => (t.id === id ? { ...t, status: t.status === 'active' ? 'inactive' : 'active' } : t))
      );
    }
  };

  const handleResetPassword = (name: string, idNumber: string) => {
    setResetModalUser({ name, idNumber });
    setCustomNewPassword('sman15#2026');
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.nisn.includes(searchQuery) ||
      s.classRoom.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTeachers = teachers.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.nip.includes(searchQuery) ||
      t.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pendingTicketCount = tickets.filter((t) => t.status === 'pending').length;

  return (
    <div className="min-h-full flex-1 flex flex-col bg-slate-50 dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      {/* Toast Notification Banner */}
      {notification && (
        <div className="bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-800 p-3 rounded-2xl flex items-center justify-between text-xs text-emerald-800 dark:text-emerald-200 animate-fadeIn shadow-md">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{notification}</span>
          </div>
          <button onClick={() => setNotification(null)} className="p-1 hover:opacity-75">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={onBack}
          className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all flex items-center gap-1.5 text-xs font-bold shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali</span>
        </button>
        <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Users className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400" />
          <span>Kelola Akun & Reset Password SMAN 15</span>
        </h2>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Tambah User</span>
        </button>
      </div>

      {/* Action Bar: Reset Massal Staf */}
      <div className="bg-amber-50/90 dark:bg-amber-950/50 p-3.5 rounded-2xl border border-amber-200/80 dark:border-amber-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-amber-100 dark:bg-amber-900/60 rounded-xl text-amber-700 dark:text-amber-300 shrink-0">
            <KeyRound className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-slate-900 dark:text-white text-xs block">
              Fitur Reset Password Terpusat (Admin Proktor)
            </span>
            <span className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
              Setiap staf, guru, atau siswa yang lupa password dapat direset ke password awal: <strong className="font-mono text-amber-800 dark:text-amber-300">sman15#2026</strong>
            </span>
          </div>
        </div>

        <button
          onClick={handleBatchResetStaff}
          className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm shrink-0 transition-all active:scale-98"
        >
          <KeyRound className="w-3.5 h-3.5" />
          <span>Reset PW Massal (Seluruh Staf)</span>
        </button>
      </div>

      {/* Tabs & Search */}
      <div className="space-y-2.5">
        <div className="flex gap-1.5 p-1 bg-slate-200/80 dark:bg-slate-800 rounded-2xl">
          <button
            onClick={() => setActiveTab('guru')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'guru'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Akun Guru & Staf ({teachers.length})
          </button>
          <button
            onClick={() => setActiveTab('siswa')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'siswa'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Akun Siswa ({students.length})
          </button>
          <button
            onClick={() => setActiveTab('tickets')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
              activeTab === 'tickets'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <span>Tiket Lupa PW</span>
            {pendingTicketCount > 0 && (
              <span className="bg-white text-rose-600 text-[11px] font-extrabold px-2 py-0.5 rounded-full min-w-[20px] h-5 inline-flex items-center justify-center shadow-xs">
                {pendingTicketCount}
              </span>
            )}
          </button>
        </div>

        {activeTab !== 'tickets' && (
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={activeTab === 'siswa' ? 'Cari nama, NISN, atau kelas...' : 'Cari nama, NIP, atau mata pelajaran...'}
              className="w-full pl-9 pr-3.5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-xs"
            />
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="space-y-2.5">
        {activeTab === 'tickets' ? (
          <div className="space-y-2">
            <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-2xl border border-blue-200 dark:border-blue-900/60 text-xs text-blue-900 dark:text-blue-200">
              <span className="font-bold block">Daftar Permintaan Reset Password (Lupa PW)</span>
              <span>Daftar akun di bawah ini telah menekan tombol "Lupa Password" dari layar login:</span>
            </div>

            {tickets.map((t) => (
              <div
                key={t.id}
                className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-md text-slate-600 dark:text-slate-300">
                      {t.id}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{t.name}</h4>
                    <span className="text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded-md border border-indigo-200 dark:border-indigo-800">
                      {t.role}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    ID / NIP / NISN: {t.idNumber} • Masuk: {t.time}
                  </p>
                </div>

                <div className="pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-700/60 flex items-center justify-end">
                  {t.status === 'pending' ? (
                    <button
                      onClick={() => handleResolveTicket(t.id, t.name)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all active:scale-95"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Setujui & Reset PW</span>
                    </button>
                  ) : (
                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-xl border border-emerald-200 dark:border-emerald-800">
                      ✓ Selesai (PW: sman15#2026)
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : activeTab === 'siswa' ? (
          filteredStudents.map((student) => (
            <div
              key={student.id}
              className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                <img
                  src={student.avatarUrl}
                  alt={student.name}
                  className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[160px] sm:max-w-none">{student.name}</h4>
                    <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-800 shrink-0">
                      {student.classRoom}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>NISN: {student.nisn}</span>
                    <span className="hidden sm:inline text-slate-300 dark:text-slate-600">•</span>
                    <span className="truncate max-w-[180px] sm:max-w-none text-slate-600 dark:text-slate-400">{student.email}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2 pt-2.5 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-700/60 shrink-0">
                <button
                  onClick={() => handleResetPassword(student.name, student.nisn)}
                  title="Reset Password Akun Ini"
                  className="px-2.5 py-1.5 bg-amber-100 dark:bg-amber-900/60 hover:bg-amber-200 dark:hover:bg-amber-900 text-amber-800 dark:text-amber-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border border-amber-300/60 dark:border-amber-700/60 shadow-2xs active:scale-95"
                >
                  <KeyRound className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>Reset PW</span>
                </button>
                <button
                  onClick={() => handleToggleStatus(student.id, 'siswa')}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all border shadow-2xs active:scale-95 ${
                    student.status === 'active'
                      ? 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                      : 'bg-rose-50 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800'
                  }`}
                >
                  {student.status === 'active' ? 'Aktif' : 'Non-aktif'}
                </button>
              </div>
            </div>
          ))
        ) : (
          filteredTeachers.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                <img
                  src={teacher.avatarUrl}
                  alt={teacher.name}
                  className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[160px] sm:max-w-none">{teacher.name}</h4>
                    <span className="text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded-md border border-indigo-200 dark:border-indigo-800 shrink-0">
                      {teacher.subject}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>NIP: {teacher.nip}</span>
                    <span className="hidden sm:inline text-slate-300 dark:text-slate-600">•</span>
                    <span className="truncate max-w-[180px] sm:max-w-none text-slate-600 dark:text-slate-400">{teacher.email}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2 pt-2.5 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-700/60 shrink-0">
                <button
                  onClick={() => handleResetPassword(teacher.name, teacher.nip)}
                  title="Reset Password Akun Ini"
                  className="px-2.5 py-1.5 bg-amber-100 dark:bg-amber-900/60 hover:bg-amber-200 dark:hover:bg-amber-900 text-amber-800 dark:text-amber-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border border-amber-300/60 dark:border-amber-700/60 shadow-2xs active:scale-95"
                >
                  <KeyRound className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>Reset PW</span>
                </button>
                <button
                  onClick={() => handleToggleStatus(teacher.id, 'guru')}
                  className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all border shadow-2xs active:scale-95 ${
                    teacher.status === 'active'
                      ? 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                      : 'bg-rose-50 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800'
                  }`}
                >
                  {teacher.status === 'active' ? 'Aktif' : 'Non-aktif'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal Prompt Custom Reset Password */}
      {resetModalUser && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 w-full max-w-sm rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-2xl space-y-4 animate-fadeIn text-xs">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-amber-500" />
                <span>Reset Password Pengguna</span>
              </h3>
              <button onClick={() => setResetModalUser(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1">
              <span className="font-bold text-slate-900 dark:text-white block">{resetModalUser.name}</span>
              <span className="text-[10px] font-mono text-slate-500">ID/NIP/NISN: {resetModalUser.idNumber}</span>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                Masukkan Password Baru
              </label>
              <input
                type="text"
                value={customNewPassword}
                onChange={(e) => setCustomNewPassword(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-bold font-mono text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <span className="text-[9px] text-slate-500 block mt-1">Default sistem: sman15#2026</span>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setResetModalUser(null)}
                className="flex-1 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmResetPassword}
                className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md"
              >
                Simpan Password Baru
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 w-full max-w-sm rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Tambah {activeTab === 'siswa' ? 'Siswa' : 'Guru'} Baru
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddUser} className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nama Lengkap & Gelar
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Ahmad Fauzi, S.Pd."
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {activeTab === 'siswa' ? 'NISN Siswa' : 'NIP Guru'}
                </label>
                <input
                  type="text"
                  required
                  value={newIdNumber}
                  onChange={(e) => setNewIdNumber(e.target.value)}
                  placeholder={activeTab === 'siswa' ? '006849xxxx' : '19820315 xxxx'}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {activeTab === 'siswa' ? 'Kelas Rombel' : 'Mata Pelajaran Pengampu'}
                </label>
                <input
                  type="text"
                  required
                  value={newSubInfo}
                  onChange={(e) => setNewSubInfo(e.target.value)}
                  placeholder={activeTab === 'siswa' ? 'XI MIPA 1' : 'Fisika / Matematika'}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md"
                >
                  Simpan Akun
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

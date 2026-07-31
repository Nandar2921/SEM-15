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

export const AdminAccountsScreen: React.FC<AdminAccountsScreenProps> = ({
  students: initialStudents = [],
  teachers: initialTeachers = [],
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<'siswa' | 'guru'>('siswa');
  const [searchQuery, setSearchQuery] = useState('');
  const [students, setStudents] = useState<StudentProfile[]>(initialStudents);
  const [teachers, setTeachers] = useState<TeacherProfile[]>(initialTeachers);

  // Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newIdNumber, setNewIdNumber] = useState(''); // NISN or NIP
  const [newSubInfo, setNewSubInfo] = useState(''); // Class or Subject
  const [newEmail, setNewEmail] = useState('');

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

  const handleResetPassword = (name: string) => {
    alert(`Password untuk ${name} telah di-reset ke default: "sman15#2026".`);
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
          <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Kelola Pengguna SMAN 15</span>
        </h2>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs flex items-center gap-1 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Tambah User</span>
        </button>
      </div>

      {/* Tabs & Search */}
      <div className="space-y-2">
        <div className="flex gap-2 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-2xl">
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
            onClick={() => setActiveTab('guru')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'guru'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Akun Guru ({teachers.length})
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={activeTab === 'siswa' ? 'Cari nama, NISN, atau kelas...' : 'Cari nama, NIP, atau mata pelajaran...'}
            className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* User Card List */}
      <div className="space-y-2.5">
        {activeTab === 'siswa' ? (
          filteredStudents.map((student) => (
            <div
              key={student.id}
              className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <img
                  src={student.avatarUrl}
                  alt={student.name}
                  className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{student.name}</h4>
                    <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-800">
                      {student.classRoom}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                    NISN: {student.nisn} • {student.email}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleResetPassword(student.name)}
                  title="Reset Password"
                  className="p-1.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-lg text-xs transition-all"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleToggleStatus(student.id, 'siswa')}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all ${
                    student.status === 'active'
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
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
              className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <img
                  src={teacher.avatarUrl}
                  alt={teacher.name}
                  className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{teacher.name}</h4>
                    <span className="text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded-md border border-indigo-200 dark:border-indigo-800">
                      {teacher.subject}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                    NIP: {teacher.nip} • {teacher.email}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleResetPassword(teacher.name)}
                  title="Reset Password"
                  className="p-1.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-lg text-xs transition-all"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleToggleStatus(teacher.id, 'guru')}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all ${
                    teacher.status === 'active'
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {teacher.status === 'active' ? 'Aktif' : 'Non-aktif'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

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

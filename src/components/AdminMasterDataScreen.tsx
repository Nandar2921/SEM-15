import React, { useState } from 'react';
import { ClassRoomItem, SubjectItem } from '../types';
import {
  Building2,
  BookOpen,
  ArrowLeft,
  Plus,
  Users,
  GraduationCap,
  X,
  CheckCircle2,
  Edit2,
  Trash2,
} from 'lucide-react';

interface AdminMasterDataScreenProps {
  classes: ClassRoomItem[];
  subjects: SubjectItem[];
  onBack: () => void;
}

export const AdminMasterDataScreen: React.FC<AdminMasterDataScreenProps> = ({
  classes: initialClasses = [],
  subjects: initialSubjects = [],
  onBack,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'kelas' | 'matpel'>('kelas');
  const [classList, setClassList] = useState<ClassRoomItem[]>(initialClasses);
  const [subjectList, setSubjectList] = useState<SubjectItem[]>(initialSubjects);

  // Modal State for Adding Class or Subject
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputName, setInputName] = useState('');
  const [inputCode, setInputCode] = useState('');
  const [inputDetail, setInputDetail] = useState(''); // Homeroom teacher or Subject category

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputName.trim()) return;

    if (activeSubTab === 'kelas') {
      const newClass: ClassRoomItem = {
        id: `CLS-${Math.floor(100 + Math.random() * 900)}`,
        code: inputCode || 'XI-NEW',
        name: inputName,
        gradeLevel: 'XI',
        homeroomTeacher: inputDetail || 'Wali Kelas SMAN 15',
        studentCount: 36,
      };
      setClassList([...classList, newClass]);
      alert(`Rombel Kelas ${inputName} berhasil ditambahkan!`);
    } else {
      const newSubject: SubjectItem = {
        id: `SBJ-${Math.floor(10 + Math.random() * 90)}`,
        code: inputCode || 'MAT',
        name: inputName,
        category: (inputDetail as 'MIPA' | 'IPS' | 'Umum') || 'MIPA',
        teacherInCharge: 'Guru Pengampu SMAN 15',
      };
      setSubjectList([...subjectList, newSubject]);
      alert(`Mata Pelajaran ${inputName} berhasil ditambahkan!`);
    }

    setIsModalOpen(false);
    setInputName('');
    setInputCode('');
    setInputDetail('');
  };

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
          <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>Kelola Kelas & Mata Pelajaran</span>
        </h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs flex items-center gap-1 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Tambah Data</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-2xl">
        <button
          onClick={() => setActiveSubTab('kelas')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeSubTab === 'kelas'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Master Kelas / Rombel ({classList.length})
        </button>
        <button
          onClick={() => setActiveSubTab('matpel')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeSubTab === 'matpel'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Master Mata Pelajaran ({subjectList.length})
        </button>
      </div>

      {/* Content List */}
      <div className="space-y-2.5">
        {activeSubTab === 'kelas' ? (
          classList.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 font-black text-xs flex items-center justify-center border border-indigo-200 dark:border-indigo-800 shrink-0">
                  {item.code}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{item.name}</h4>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    Wali Kelas: <span className="font-semibold text-slate-700 dark:text-slate-300">{item.homeroomTeacher}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-700/60 flex items-center justify-end">
                <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 px-2.5 py-1 rounded-lg">
                  {item.studentCount} Siswa
                </span>
              </div>
            </div>
          ))
        ) : (
          subjectList.map((subj) => (
            <div
              key={subj.id}
              className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 font-black text-xs flex items-center justify-center border border-blue-200 dark:border-blue-800 shrink-0">
                  {subj.code}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{subj.name}</h4>
                    <span className="text-[9px] font-bold uppercase bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md">
                      {subj.category}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    Pengampu Utama: <span className="font-semibold text-slate-700 dark:text-slate-300">{subj.teacherInCharge}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-700/60 flex items-center justify-end gap-1.5">
                <button
                  onClick={() => alert(`Edit Mata Pelajaran ${subj.name}`)}
                  className="p-1.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-200 transition-all"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 w-full max-w-sm rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-2xl space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Tambah {activeSubTab === 'kelas' ? 'Kelas Rombel Baru' : 'Mata Pelajaran Baru'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {activeSubTab === 'kelas' ? 'Nama Rombel (e.g. XI MIPA 3)' : 'Nama Mata Pelajaran'}
                </label>
                <input
                  type="text"
                  required
                  value={inputName}
                  onChange={(e) => setInputName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Kode Singkat (e.g. XI-3 / FIS)
                </label>
                <input
                  type="text"
                  required
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {activeSubTab === 'kelas' ? 'Nama Wali Kelas' : 'Kategori (MIPA / IPS / Umum)'}
                </label>
                <input
                  type="text"
                  required
                  value={inputDetail}
                  onChange={(e) => setInputDetail(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md"
                >
                  Simpan Master Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

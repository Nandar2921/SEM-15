import React, { useState } from 'react';
import { Question, QuestionChoice } from '../types';
import {
  FilePlus,
  ArrowLeft,
  Plus,
  Trash2,
  CheckCircle2,
  Sparkles,
  KeyRound,
  BookOpen,
  HelpCircle,
  Save,
} from 'lucide-react';

interface TeacherExamBuilderScreenProps {
  onBack: () => void;
}

export const TeacherExamBuilderScreen: React.FC<TeacherExamBuilderScreenProps> = ({ onBack }) => {
  const [examTitle, setExamTitle] = useState('Penilaian Harian Fisika Gelombang');
  const [subjectName, setSubjectName] = useState('Fisika Utama');
  const [duration, setDuration] = useState(90);
  const [tokenCode, setTokenCode] = useState('SEM15X');

  const [questions, setQuestions] = useState<Question[]>([
    {
      id: 1,
      type: 'multiple_choice',
      text: 'Sebuah kawat lurus panjang dialiri arus listrik I sebesar 5 Ampere. Berapakah kuat medan magnet pada jarak 10 cm dari kawat?',
      options: [
        { id: 'A', text: '1 × 10^-5 Tesla' },
        { id: 'B', text: '2 × 10^-5 Tesla' },
        { id: 'C', text: '5 × 10^-5 Tesla' },
        { id: 'D', text: '1 × 10^-6 Tesla' },
        { id: 'E', text: '4 × 10^-5 Tesla' },
      ],
      correctAnswer: 'A',
    },
    {
      id: 2,
      type: 'essay',
      text: 'Jelaskan prinsip kekekalan energi pada hukum Termodinamika I dan berikan contoh penerapannya dalam mesin kalor modern!',
    },
  ]);

  // Question Form
  const [qType, setQType] = useState<'multiple_choice' | 'essay'>('multiple_choice');
  const [qText, setQText] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [optE, setOptE] = useState('');
  const [correctKey, setCorrectKey] = useState('A');

  const handleGenerateToken = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let res = '';
    for (let i = 0; i < 6; i++) {
      res += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setTokenCode(res);
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qText.trim()) return;

    if (qType === 'multiple_choice') {
      const options: QuestionChoice[] = [
        { id: 'A', text: optA || 'Pilihan A' },
        { id: 'B', text: optB || 'Pilihan B' },
        { id: 'C', text: optC || 'Pilihan C' },
        { id: 'D', text: optD || 'Pilihan D' },
        { id: 'E', text: optE || 'Pilihan E' },
      ];
      const newQ: Question = {
        id: questions.length + 1,
        type: 'multiple_choice',
        text: qText,
        options,
        correctAnswer: correctKey,
      };
      setQuestions([...questions, newQ]);
    } else {
      const newQ: Question = {
        id: questions.length + 1,
        type: 'essay',
        text: qText,
      };
      setQuestions([...questions, newQ]);
    }

    setQText('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setOptE('');
    alert('Soal baru berhasil ditambahkan ke Bank Soal SMAN 15!');
  };

  const handleSaveAll = () => {
    alert(`Bank Soal & Jadwal Ujian "${examTitle}" berhasil disimpan dengan Token Active "${tokenCode}"!`);
    onBack();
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
          <FilePlus className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Buat Bank Soal & Jadwal Ujian</span>
        </h2>
        <button
          onClick={handleSaveAll}
          className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs flex items-center gap-1 shadow-sm transition-all"
        >
          <Save className="w-4 h-4" />
          <span className="hidden sm:inline">Simpan Bank Soal</span>
        </button>
      </div>

      {/* Exam Basic Meta Form */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-3 text-xs">
        <h3 className="font-bold text-slate-900 dark:text-white text-xs border-b pb-1.5 border-slate-100 dark:border-slate-700">
          Identitas Ujian & Generator Token
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div>
            <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">
              Judul Ujian
            </label>
            <input
              type="text"
              value={examTitle}
              onChange={(e) => setExamTitle(e.target.value)}
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">
              Mata Pelajaran Pengampu
            </label>
            <input
              type="text"
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none"
            />
          </div>
        </div>

        {/* Token Generator Bar */}
        <div className="bg-blue-50/60 dark:bg-blue-950/40 p-3 rounded-2xl border border-blue-200 dark:border-blue-900/60 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase text-blue-600 dark:text-blue-400 flex items-center gap-1">
              <KeyRound className="w-3.5 h-3.5" />
              Token Akses Ujian Aktif
            </span>
            <div className="font-mono font-black text-sm text-blue-900 dark:text-blue-200 mt-0.5 tracking-wider">
              {tokenCode}
            </div>
          </div>
          <button
            onClick={handleGenerateToken}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs flex items-center gap-1 shadow-sm transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate Token Baru</span>
          </button>
        </div>
      </div>

      {/* Add New Question Section */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-3 text-xs">
        <div className="flex items-center justify-between border-b pb-2 border-slate-100 dark:border-slate-700">
          <h3 className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-emerald-500" />
            <span>Tambah Butir Soal Baru</span>
          </h3>

          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setQType('multiple_choice')}
              className={`px-2.5 py-1 rounded-lg font-bold text-[10px] transition-all ${
                qType === 'multiple_choice'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              Pilihan Ganda
            </button>
            <button
              type="button"
              onClick={() => setQType('essay')}
              className={`px-2.5 py-1 rounded-lg font-bold text-[10px] transition-all ${
                qType === 'essay'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              Uraian / Essay
            </button>
          </div>
        </div>

        <form onSubmit={handleAddQuestion} className="space-y-3">
          <div>
            <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">
              Pertanyaan / Soal
            </label>
            <textarea
              rows={2}
              required
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              placeholder="Tuliskan narasi pertanyaan soal di sini..."
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {qType === 'multiple_choice' && (
            <div className="space-y-2">
              <span className="block text-[10px] font-bold text-slate-600 dark:text-slate-400">
                Pilihan Jawaban (A - E) & Kunci Jawaban Benar
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Pilihan A"
                  value={optA}
                  onChange={(e) => setOptA(e.target.value)}
                  className="p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                />
                <input
                  type="text"
                  placeholder="Pilihan B"
                  value={optB}
                  onChange={(e) => setOptB(e.target.value)}
                  className="p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                />
                <input
                  type="text"
                  placeholder="Pilihan C"
                  value={optC}
                  onChange={(e) => setOptC(e.target.value)}
                  className="p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                />
                <input
                  type="text"
                  placeholder="Pilihan D"
                  value={optD}
                  onChange={(e) => setOptD(e.target.value)}
                  className="p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    Kunci Jawaban Benar:
                  </span>
                  <select
                    value={correctKey}
                    onChange={(e) => setCorrectKey(e.target.value)}
                    className="p-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg font-bold text-blue-600 dark:text-blue-400 focus:outline-none cursor-pointer"
                  >
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                    <option value="E">E</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md transition-all active:scale-95"
                >
                  + Tambahkan Soal
                </button>
              </div>
            </div>
          )}

          {qType === 'essay' && (
            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md transition-all active:scale-95"
              >
                + Tambahkan Soal Essay
              </button>
            </div>
          )}
        </form>
      </div>

      {/* Questions Preview List */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider px-1">
          Daftar Soal Dalam Paket ({questions.length} Soal)
        </h4>

        <div className="space-y-2">
          {questions.map((q, idx) => (
            <div
              key={q.id}
              className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-1.5"
            >
              <div className="flex items-start justify-between">
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-md">
                  Soal No. {idx + 1} ({q.type === 'multiple_choice' ? 'Pilihan Ganda' : 'Essay'})
                </span>
                <button
                  onClick={() => setQuestions(questions.filter((item) => item.id !== q.id))}
                  className="p-1 text-slate-400 hover:text-rose-500 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-xs font-medium text-slate-900 dark:text-white leading-relaxed">
                {q.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

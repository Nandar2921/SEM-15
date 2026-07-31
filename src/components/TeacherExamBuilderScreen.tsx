import React, { useState, useRef } from 'react';
import { Question, QuestionChoice } from '../types';
import {
  FilePlus,
  ArrowLeft,
  Plus,
  Trash2,
  CheckCircle2,
  Sparkles,
  KeyRound,
  FileUp,
  Download,
  FileText,
  AlertCircle,
  Save,
  FileSpreadsheet,
  CopyCheck,
  Edit2,
  X,
  Upload,
} from 'lucide-react';

interface TeacherExamBuilderScreenProps {
  onBack: () => void;
}

export const TeacherExamBuilderScreen: React.FC<TeacherExamBuilderScreenProps> = ({ onBack }) => {
  const [examTitle, setExamTitle] = useState('Penilaian Harian Fisika Gelombang');
  const [subjectName, setSubjectName] = useState('Fisika Utama');
  const [duration, setDuration] = useState(90);
  const [tokenCode, setTokenCode] = useState('SEM15X');

  // Active Creation Method Tab: 'file_upload' | 'quick_paste' | 'manual'
  const [inputTab, setInputTab] = useState<'file_upload' | 'quick_paste' | 'manual'>('file_upload');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importNotification, setImportNotification] = useState<string | null>(null);

  // Raw Text for Bulk Paste
  const [rawText, setRawText] = useState(`1. Berapakah besar frekuensi gelombang jika periode T = 0.02 sekon?
A. 20 Hz
B. 50 Hz
C. 100 Hz
D. 200 Hz
E. 500 Hz
Kunci: B

2. Jelaskan perbedaan antara gelombang transversal dan gelombang longitudinal disertai contoh masing-masing!
Kunci: Essay`);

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

  // Single Question Form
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

  // Download Sample CSV/Excel Template
  const handleDownloadTemplate = () => {
    const csvHeader = 'No,Tipe,Soal,PilihanA,PilihanB,PilihanC,PilihanD,PilihanE,Kunci\n';
    const csvRow1 = '1,PG,"Sebuah gelombang memiliki periode 0.02 sekon. Berapa frekuensinya?","20 Hz","50 Hz","100 Hz","200 Hz","500 Hz",B\n';
    const csvRow2 = '2,Essay,"Jelaskan perbedaan gelombang mekanik dan elektromagnetik!",,,,,,,Essay\n';
    const blob = new Blob([csvHeader + csvRow1 + csvRow2], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Template_Format_Soal_SEM_SMAN15.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handle File Upload Parsing
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (!content) return;

      try {
        if (file.name.endsWith('.json')) {
          const parsed = JSON.parse(content);
          if (Array.isArray(parsed)) {
            setQuestions([...questions, ...parsed]);
            setImportNotification(`Berhasil mengimpor ${parsed.length} soal dari file JSON.`);
          }
        } else if (file.name.endsWith('.csv') || file.name.endsWith('.txt')) {
          const parsedQs = parseCSVOrText(content);
          if (parsedQs.length > 0) {
            setQuestions([...questions, ...parsedQs]);
            setImportNotification(`Berhasil mengimpor ${parsedQs.length} soal dari file ${file.name}.`);
          } else {
            setImportNotification('File berhasil dibaca, namun format baris soal tidak sesuai.');
          }
        } else {
          // Fallback text parsing
          const parsedQs = parseRawText(content);
          if (parsedQs.length > 0) {
            setQuestions([...questions, ...parsedQs]);
            setImportNotification(`Berhasil mengimpor ${parsedQs.length} soal dari dokumen.`);
          } else {
            setImportNotification('Format naskah tidak terdeteksi. Gunakan tombol Download Template.');
          }
        }
      } catch (err) {
        setImportNotification('Gagal memproses file. Pastikan format file sesuai.');
      }
    };
    reader.readAsText(file);
  };

  // CSV Helper Parser
  const parseCSVOrText = (csvContent: string): Question[] => {
    const lines = csvContent.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
    const result: Question[] = [];
    
    // Skip header if line 1 contains "PilihanA" or "Soal"
    const startIdx = lines[0]?.toLowerCase().includes('soal') ? 1 : 0;

    for (let i = startIdx; i < lines.length; i++) {
      const line = lines[i];
      // Regex CSV splitter handling quotes
      const cols = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map((c) => c.replace(/^"|"$/g, '').trim());
      
      if (cols.length >= 3) {
        const typeStr = cols[1]?.toLowerCase();
        const text = cols[2];
        const isEssay = typeStr === 'essay' || cols.length < 8;

        if (isEssay) {
          result.push({
            id: Date.now() + i,
            type: 'essay',
            text: text || 'Soal Uraian',
          });
        } else {
          result.push({
            id: Date.now() + i,
            type: 'multiple_choice',
            text: text || 'Pertanyaan Pilihan Ganda',
            options: [
              { id: 'A', text: cols[3] || 'A' },
              { id: 'B', text: cols[4] || 'B' },
              { id: 'C', text: cols[5] || 'C' },
              { id: 'D', text: cols[6] || 'D' },
              { id: 'E', text: cols[7] || 'E' },
            ],
            correctAnswer: (cols[8] || 'A').trim().toUpperCase(),
          });
        }
      }
    }
    return result;
  };

  // Text Bulk Parser
  const parseRawText = (textInput: string): Question[] => {
    const blocks = textInput.split(/\n(?=\d+[\.\)])/).map((b) => b.trim()).filter(Boolean);
    const newQs: Question[] = [];

    blocks.forEach((block, idx) => {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      if (lines.length === 0) return;

      const firstLine = lines[0].replace(/^\d+[\.\)]\s*/, '');
      const optLines = lines.filter((l) => /^[A-Ea-e][\.\)]/.test(l));
      const keyLine = lines.find((l) => /kunci/i.test(l));

      let key = 'A';
      if (keyLine) {
        const match = keyLine.match(/([A-E])/i);
        if (match) key = match[1].toUpperCase();
      }

      if (optLines.length >= 2) {
        const options: QuestionChoice[] = optLines.map((l) => {
          const optId = l.charAt(0).toUpperCase();
          const optText = l.replace(/^[A-Ea-e][\.\)]\s*/, '');
          return { id: optId, text: optText };
        });

        newQs.push({
          id: Date.now() + idx,
          type: 'multiple_choice',
          text: firstLine,
          options,
          correctAnswer: key,
        });
      } else {
        newQs.push({
          id: Date.now() + idx,
          type: 'essay',
          text: firstLine,
        });
      }
    });

    return newQs;
  };

  const handleProcessBulkPaste = () => {
    if (!rawText.trim()) return;
    const parsed = parseRawText(rawText);
    if (parsed.length > 0) {
      setQuestions([...questions, ...parsed]);
      setImportNotification(`Berhasil memproses & menambahkan ${parsed.length} soal dari naskah teks.`);
    } else {
      setImportNotification('Gagal mendeteksi pola nomor soal. Gunakan format contoh (1. Soal ... A. ... Kunci: A).');
    }
  };

  const handleAddSingleQuestion = (e: React.FormEvent) => {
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
        id: Date.now(),
        type: 'multiple_choice',
        text: qText,
        options,
        correctAnswer: correctKey,
      };
      setQuestions([...questions, newQ]);
    } else {
      const newQ: Question = {
        id: Date.now(),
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
    setImportNotification('1 Soal manual berhasil ditambahkan ke Bank Soal.');
  };

  const handleSaveAll = () => {
    alert(`Bank Soal & Paket Ujian "${examTitle}" (${questions.length} Soal) berhasil disimpan ke Server SMAN 15 Semarang!\nToken Aktif: ${tokenCode}`);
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
        <div className="text-center">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-center gap-1.5">
            <FilePlus className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Bank Soal & Paket Ujian</span>
          </h2>
          <p className="text-[10px] text-slate-500 dark:text-slate-400">SMAN 15 Semarang • SEM v0.2 M3</p>
        </div>
        <button
          onClick={handleSaveAll}
          className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-md hover:shadow-lg transition-all"
        >
          <Save className="w-4 h-4" />
          <span className="hidden sm:inline">Simpan Paket</span>
        </button>
      </div>

      {/* Notification Toast Banner */}
      {importNotification && (
        <div className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 p-3 rounded-2xl flex items-center justify-between text-xs text-emerald-800 dark:text-emerald-200 animate-fadeIn">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{importNotification}</span>
          </div>
          <button
            onClick={() => setImportNotification(null)}
            className="p-1 text-emerald-600 dark:text-emerald-400 hover:opacity-75"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Exam Meta Identitas & Token */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-3 text-xs">
        <div className="flex items-center justify-between border-b pb-2 border-slate-100 dark:border-slate-700">
          <h3 className="font-bold text-slate-900 dark:text-white text-xs">
            Pengaturan Identitas Ujian & Durasi
          </h3>
          <span className="text-[10px] bg-slate-100 dark:bg-slate-700 font-semibold px-2 py-0.5 rounded-full text-slate-600 dark:text-slate-300">
            {questions.length} Soal Terdaftar
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div className="sm:col-span-2">
            <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">
              Judul Paket Ujian
            </label>
            <input
              type="text"
              value={examTitle}
              onChange={(e) => setExamTitle(e.target.value)}
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">
              Mata Pelajaran
            </label>
            <input
              type="text"
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-slate-900 dark:text-white focus:outline-none"
            />
          </div>
        </div>

        {/* Token & Duration Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700">
            <span className="text-[10px] font-bold text-slate-500">Durasi:</span>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-16 p-1 bg-white dark:bg-slate-800 border rounded-lg font-bold text-center text-slate-900 dark:text-white"
            />
            <span className="text-xs text-slate-500">Menit</span>
          </div>

          <div className="bg-blue-50/70 dark:bg-blue-950/40 p-2.5 rounded-2xl border border-blue-200 dark:border-blue-900/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <div>
                <span className="text-[9px] font-bold uppercase text-blue-600 dark:text-blue-400 block">
                  Token Masuk Ujian
                </span>
                <span className="font-mono font-black text-sm text-blue-900 dark:text-blue-200">
                  {tokenCode}
                </span>
              </div>
            </div>
            <button
              onClick={handleGenerateToken}
              className="px-2.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-[10px] flex items-center gap-1 shadow-sm transition-all"
            >
              <Sparkles className="w-3 h-3" />
              <span>Acak Token</span>
            </button>
          </div>
        </div>
      </div>

      {/* Input Mode Selector Card */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-4 text-xs">
        {/* Method Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-xs">
              Metode Input Soal Ujian
            </h3>
            <p className="text-[10px] text-slate-500">Pilih opsi paling efisien untuk memasukkan soal</p>
          </div>

          <div className="flex items-center bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl gap-1 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setInputTab('file_upload')}
              className={`px-3 py-1.5 rounded-xl font-bold text-[11px] flex items-center gap-1.5 transition-all ${
                inputTab === 'file_upload'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <FileUp className="w-3.5 h-3.5" />
              <span>Upload File Excel / CSV</span>
            </button>

            <button
              type="button"
              onClick={() => setInputTab('quick_paste')}
              className={`px-3 py-1.5 rounded-xl font-bold text-[11px] flex items-center gap-1.5 transition-all ${
                inputTab === 'quick_paste'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Paste Teks Naskah</span>
            </button>

            <button
              type="button"
              onClick={() => setInputTab('manual')}
              className={`px-3 py-1.5 rounded-xl font-bold text-[11px] flex items-center gap-1.5 transition-all ${
                inputTab === 'manual'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Manual (1 Per 1)</span>
            </button>
          </div>
        </div>

        {/* TAB 1: FILE UPLOAD (RECOMMENDED) */}
        {inputTab === 'file_upload' && (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-blue-50/50 dark:bg-blue-950/20 p-3 rounded-2xl border border-blue-200/60 dark:border-blue-900/40">
              <div className="flex items-center gap-2.5">
                <FileSpreadsheet className="w-8 h-8 text-blue-600 dark:text-blue-400 shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                    Impor Soal Massal Via Excel / CSV / JSON
                  </h4>
                  <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-snug">
                    Buat naskah soal di Microsoft Excel di laptop Anda, lalu unggah ke sini secara instan.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadTemplate}
                className="px-3 py-2 bg-white dark:bg-slate-800 border border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300 font-bold rounded-xl text-xs flex items-center gap-1.5 hover:bg-blue-50 dark:hover:bg-blue-900/50 transition-all shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh Format Excel/CSV</span>
              </button>
            </div>

            {/* Dropzone Container */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-blue-300 dark:border-blue-700/80 hover:border-blue-500 bg-slate-50/80 dark:bg-slate-900/60 rounded-2xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center space-y-2 group"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.xlsx,.xls,.json,.txt"
                onChange={handleFileUpload}
                className="hidden"
              />
              <div className="p-3 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 rounded-2xl group-hover:scale-110 transition-transform">
                <Upload className="w-6 h-6" />
              </div>
              <div>
                <span className="font-bold text-slate-900 dark:text-white text-xs block">
                  Klik atau Tarik File Soal (.CSV, .XLSX, .JSON, .TXT)
                </span>
                <span className="text-[10px] text-slate-500 block mt-0.5">
                  Sistem akan memuat dan mengekstrak opsi & kunci jawaban otomatis
                </span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BULK TEXT PASTE PARSER */}
        {inputTab === 'quick_paste' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
                <CopyCheck className="w-4 h-4 text-blue-600" />
                Salin & Tempel Naskah Soal Lengkap
              </span>
              <span className="text-[10px] text-slate-500">
                Format otomatis terdeteksi (1. Soal ... A. ... B. ... Kunci: B)
              </span>
            </div>

            <textarea
              rows={6}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Tempelkan seluruh teks soal dari Word atau dokumen di sini..."
              className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-white font-mono text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleProcessBulkPaste}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Proses Naskah & Ekstrak Soal</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: MANUAL INPUT */}
        {inputTab === 'manual' && (
          <form onSubmit={handleAddSingleQuestion} className="space-y-3">
            <div className="flex items-center justify-between border-b pb-2 border-slate-100 dark:border-slate-700">
              <span className="font-bold text-slate-900 dark:text-white text-xs">
                Tambah Soal Secara Manual
              </span>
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

            <div>
              <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                Teks Pertanyaan Soal
              </label>
              <textarea
                rows={2}
                required
                value={qText}
                onChange={(e) => setQText(e.target.value)}
                placeholder="Tuliskan teks pertanyaan di sini..."
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {qType === 'multiple_choice' && (
              <div className="space-y-2">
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
                      Kunci Jawaban:
                    </span>
                    <select
                      value={correctKey}
                      onChange={(e) => setCorrectKey(e.target.value)}
                      className="p-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg font-bold text-blue-600 dark:text-blue-400 cursor-pointer"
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
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md active:scale-95 transition-all"
                  >
                    + Tambah Soal
                  </button>
                </div>
              </div>
            )}

            {qType === 'essay' && (
              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md active:scale-95 transition-all"
                >
                  + Tambah Soal Essay
                </button>
              </div>
            )}
          </form>
        )}
      </div>

      {/* Questions Preview List */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
            Daftar Soal Dalam Paket ({questions.length} Soal)
          </h4>
          {questions.length > 0 && (
            <button
              onClick={() => {
                if (confirm('Apakah Anda yakin ingin mengosongkan seluruh daftar soal?')) {
                  setQuestions([]);
                }
              }}
              className="text-[10px] text-rose-500 font-bold hover:underline"
            >
              Kosongkan Semua Soal
            </button>
          )}
        </div>

        {questions.length === 0 ? (
          <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-slate-500 space-y-2">
            <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-xs font-semibold">Belum Ada Soal Dalam Paket Ini</p>
            <p className="text-[10px]">Gunakan Upload File Excel/CSV di atas untuk memuat soal dengan cepat.</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {questions.map((q, idx) => (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-2"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-md">
                      Soal No. {idx + 1}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500 uppercase">
                      {q.type === 'multiple_choice' ? 'Pilihan Ganda' : 'Uraian / Essay'}
                    </span>
                    {q.correctAnswer && (
                      <span className="text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-md border border-emerald-200/50">
                        Kunci: {q.correctAnswer}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => setQuestions(questions.filter((item) => item.id !== q.id))}
                    className="p-1 text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-xs font-semibold text-slate-900 dark:text-white leading-relaxed">
                  {q.text}
                </p>

                {q.type === 'multiple_choice' && q.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                    {q.options.map((opt) => (
                      <div
                        key={opt.id}
                        className={`text-[11px] px-2.5 py-1.5 rounded-xl border flex items-center gap-2 ${
                          opt.id === q.correctAnswer
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 font-bold'
                            : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span className="font-bold w-4">{opt.id}.</span>
                        <span className="truncate">{opt.text}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};


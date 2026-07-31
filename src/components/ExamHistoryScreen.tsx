import React, { useState } from 'react';
import { ExamResult } from '../types';
import { Award, Calendar, CheckCircle2, ShieldCheck, ArrowLeft, Download, FileText, ChevronRight, MessageSquareText } from 'lucide-react';

interface ExamHistoryScreenProps {
  results: ExamResult[];
  onBack: () => void;
}

export const ExamHistoryScreen: React.FC<ExamHistoryScreenProps> = ({
  results = [],
  onBack,
}) => {
  const [selectedResult, setSelectedResult] = useState<ExamResult | null>(null);

  const averageScore = Math.round(
    results.reduce((acc, r) => acc + r.score, 0) / (results.length || 1)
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
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          Riwayat Hasil Ujian
        </h2>
        <div className="w-8"></div>
      </div>

      {/* Rata-Rata Card */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 rounded-3xl p-4 sm:p-5 text-white shadow-lg flex items-center justify-between">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-200">
            Performa Semester Ini
          </span>
          <h3 className="text-xl font-black text-white mt-0.5">
            Rata-rata {averageScore} / 100
          </h3>
          <p className="text-[11px] text-blue-200 mt-1">
            Berdasarkan {results.length} Ujian Digital SEM Terverifikasi
          </p>
        </div>

        <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-amber-300 shadow-inner">
          <Award className="w-8 h-8" />
        </div>
      </div>

      {/* Result Cards List */}
      <div className="space-y-3">
        {results.map((res) => (
          <div
            key={res.id}
            className="bg-white dark:bg-slate-800 rounded-3xl p-4 border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 px-2 py-0.5 rounded-full uppercase">
                  {res.subject}
                </span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight mt-1">
                  {res.examTitle}
                </h4>
                <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  <span>{res.dateCompleted}</span>
                </div>
              </div>

              {/* Score Badge */}
              <div className="text-right shrink-0">
                <div className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80 rounded-2xl">
                  <span className="text-base font-black text-emerald-600 dark:text-emerald-400">
                    {res.score}
                  </span>
                  <span className="text-[10px] text-slate-400">/100</span>
                </div>
                <div className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  {res.gradeLabel}
                </div>
              </div>
            </div>

            {/* Answer Stats */}
            <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-2xl border border-slate-100 dark:border-slate-700/40">
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Benar: <strong>{res.correctAnswers}</strong> dari {res.totalQuestions} Soal</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                <span>Pelanggaran: <strong>{res.violationsOccurred}x</strong></span>
              </div>
            </div>

            {/* Teacher Feedback note */}
            {res.teacherFeedback && (
              <div className="p-2.5 bg-blue-50/60 dark:bg-blue-950/30 rounded-2xl border border-blue-100 dark:border-blue-900/40 text-xs text-blue-950 dark:text-blue-200 flex items-start gap-2">
                <MessageSquareText className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed">
                  <strong>Catatan Guru:</strong> "{res.teacherFeedback}"
                </p>
              </div>
            )}

            <button
              onClick={() => setSelectedResult(res)}
              className="w-full py-2 px-3 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh Bukti Hasil Ujian (PDF)</span>
            </button>
          </div>
        ))}
      </div>

      {/* PDF Download Preview Modal */}
      {selectedResult && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Kartu Hasil Ujian Digital SEM
              </h3>
              <button
                onClick={() => setSelectedResult(null)}
                className="text-xs font-bold text-slate-400 hover:text-slate-200"
              >
                Tutup
              </button>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs space-y-2 font-mono">
              <div className="text-center font-bold font-sans text-sm pb-2 border-b border-slate-200 dark:border-slate-700">
                SMA NEGERI 15 SEMARANG
              </div>
              <div className="flex justify-between">
                <span>Siswa:</span>
                <span className="font-bold">Raditya Pratama</span>
              </div>
              <div className="flex justify-between">
                <span>Kelas:</span>
                <span className="font-bold">XI MIPA 1</span>
              </div>
              <div className="flex justify-between">
                <span>Ujian:</span>
                <span className="font-bold">{selectedResult.subject}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-slate-700 text-sm">
                <span>Nilai Akhir:</span>
                <span className="font-black text-emerald-600 dark:text-emerald-400">{selectedResult.score} / 100</span>
              </div>
            </div>

            <button
              onClick={() => {
                alert('File Kartu Hasil Ujian PDF berhasil diunduh ke galeri perangkat Anda!');
                setSelectedResult(null);
              }}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl text-xs shadow-md shadow-blue-600/30 flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Simpan PDF Ke Galeri HP</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

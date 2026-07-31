import React, { useState, useEffect } from 'react';
import { ExamSchedule, Question, ExamAnswer } from '../types';
import { Clock, ShieldCheck, AlertTriangle, Grid, Bookmark, ArrowLeft, ArrowRight, CheckCircle2, Lock, AlertOctagon } from 'lucide-react';

interface ActiveExamScreenProps {
  exam: ExamSchedule;
  questions: Question[];
  violationCount: number;
  onTriggerViolation: () => void;
  onSubmitExam: (answers: Record<number, ExamAnswer>) => void;
}

export const ActiveExamScreen: React.FC<ActiveExamScreenProps> = ({
  exam,
  questions,
  violationCount,
  onTriggerViolation,
  onSubmitExam,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, ExamAnswer>>({});
  const [isGridOpen, setIsGridOpen] = useState(false);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(exam.durationMinutes * 60);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [exam.durationMinutes]);

  // Tab blur / window exit listener for real anti-cheat simulation
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        onTriggerViolation();
      }
    };

    window.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [onTriggerViolation]);

  const currentQuestion = questions[currentQuestionIndex] || questions[0];
  const currentAnswer = answers[currentQuestion.id] || {
    questionId: currentQuestion.id,
    isBookmarked: false,
  };

  const formatTime = (totalSecs: number) => {
    const hours = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSelectOption = (optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        ...currentAnswer,
        selectedOptionId: optionId,
      },
    }));
  };

  const handleEssayChange = (text: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        ...currentAnswer,
        essayText: text,
      },
    }));
  };

  const handleToggleBookmark = () => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        ...currentAnswer,
        isBookmarked: !currentAnswer.isBookmarked,
      },
    }));
  };

  const answeredCount = (Object.values(answers) as ExamAnswer[]).filter(
    (a) => a.selectedOptionId !== undefined || (a.essayText && a.essayText.trim().length > 0)
  ).length;

  return (
    <div className="min-h-full flex-1 flex flex-col bg-slate-100 dark:bg-slate-900 justify-between select-none">
      
      {/* Top Floating Exam Control Header */}
      <div className="sticky top-0 z-30 bg-slate-900 text-white px-3 sm:px-4 py-2.5 shadow-md flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsGridOpen(!isGridOpen)}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-blue-400 border border-slate-700 transition-all flex items-center gap-1.5 text-xs font-bold"
            title="Buka Navigasi Soal"
          >
            <Grid className="w-4 h-4" />
            <span className="hidden sm:inline">Navigasi</span>
          </button>

          <div className="text-xs">
            <span className="text-[10px] text-slate-400 block font-mono leading-none">Progres</span>
            <span className="font-bold text-white text-xs">
              {currentQuestionIndex + 1} / {questions.length}
            </span>
          </div>
        </div>

        {/* Countdown Timer */}
        <div className={`px-3 py-1.5 rounded-2xl font-mono text-xs font-bold flex items-center gap-1.5 border ${
          timeLeftSeconds < 600
            ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 animate-pulse'
            : 'bg-blue-900/60 text-blue-200 border-blue-500/40'
        }`}>
          <Clock className="w-3.5 h-3.5 text-blue-400" />
          <span>{formatTime(timeLeftSeconds)}</span>
        </div>

        {/* Anti-Cheat Status Badge */}
        <div className="flex items-center gap-1">
          {violationCount > 0 ? (
            <span className="px-2.5 py-1 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[11px] font-bold flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{violationCount}/3 Violations</span>
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Mode Aman</span>
            </span>
          )}
        </div>
      </div>

      {/* Main Question Body */}
      <div className="p-4 sm:p-5 flex-1 max-w-3xl mx-auto w-full space-y-4">
        
        {/* Question Header & Bookmark button */}
        <div className="flex items-center justify-between bg-white dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-blue-600 text-white font-black text-xs flex items-center justify-center">
              {currentQuestionIndex + 1}
            </span>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
              Soal {currentQuestion.type === 'essay' ? 'Essay / Uraian' : 'Pilihan Ganda'}
            </span>
          </div>

          {/* Bookmark / Ragu-Ragu Checkbox */}
          <button
            onClick={handleToggleBookmark}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all border ${
              currentAnswer.isBookmarked
                ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-400'
                : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${currentAnswer.isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
            <span>{currentAnswer.isBookmarked ? 'Ditandai Ragu' : 'Ragu-Ragu'}</span>
          </button>
        </div>

        {/* Question Text Card */}
        <div className="bg-white dark:bg-slate-800 p-4 sm:p-5 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-sm space-y-4">
          <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
            {currentQuestion.text}
          </p>

          {/* Answer Options for Multiple Choice */}
          {currentQuestion.type === 'multiple_choice' && currentQuestion.options && (
            <div className="space-y-2 pt-2">
              {currentQuestion.options.map((opt) => {
                const isSelected = currentAnswer.selectedOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt.id)}
                    className={`w-full p-3 rounded-2xl text-left text-xs font-medium transition-all flex items-start gap-3 border ${
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-600 text-blue-950 dark:text-blue-100 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-700/70 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 border transition-all ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-600'
                    }`}>
                      {opt.id}
                    </span>
                    <span className="pt-0.5 leading-snug">{opt.text}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Essay Answer Text Area */}
          {currentQuestion.type === 'essay' && (
            <div className="pt-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Ketikkan Jawaban Uraian Anda:
              </label>
              <textarea
                rows={5}
                value={currentAnswer.essayText || ''}
                onChange={(e) => handleEssayChange(e.target.value)}
                placeholder="Tuliskan jawaban penjelasan secara lengkap dan jelas..."
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-2xl text-xs font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Anti-Cheat Simulation Button Bar */}
        <div className="p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-200 text-xs flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <AlertOctagon className="w-4 h-4 text-amber-600 shrink-0" />
            <span className="text-[11px] font-medium">Uji Deteksi Keluar Aplikasi SEM</span>
          </div>
          <button
            onClick={onTriggerViolation}
            className="px-2.5 py-1 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-[10px] transition-all shadow-sm"
          >
            Simulasikan Pindah Tab
          </button>
        </div>
      </div>

      {/* Bottom Question Navigation Footer */}
      <div className="sticky bottom-0 z-20 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-3 sm:p-4 shadow-lg">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
          <button
            onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentQuestionIndex === 0}
            className={`py-2.5 px-4 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              currentQuestionIndex === 0
                ? 'opacity-40 cursor-not-allowed bg-slate-100 dark:bg-slate-800 text-slate-400'
                : 'bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-700 dark:text-slate-200'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          {currentQuestionIndex < questions.length - 1 ? (
            <button
              onClick={() => setCurrentQuestionIndex((prev) => Math.min(questions.length - 1, prev + 1))}
              className="py-2.5 px-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl text-xs shadow-md shadow-blue-600/30 flex items-center gap-1.5 transition-all active:scale-98"
            >
              <span>Selanjutnya</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => onSubmitExam(answers)}
              className="py-2.5 px-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-xs shadow-md shadow-emerald-600/30 flex items-center gap-1.5 transition-all active:scale-98"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Selesai & Kumpulkan</span>
            </button>
          )}
        </div>
      </div>

      {/* Question Grid Drawer Sheet */}
      {isGridOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white space-y-4 animate-in slide-in-from-bottom-5 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold">Peta Soal Ujian ({answeredCount}/{questions.length} Terjawab)</h3>
              <button
                onClick={() => setIsGridOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-200 font-bold px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg"
              >
                Tutup
              </button>
            </div>

            {/* Grid Cells */}
            <div className="grid grid-cols-5 gap-2.5 my-2">
              {questions.map((q, idx) => {
                const ans = answers[q.id];
                const isAnswered = ans && (ans.selectedOptionId !== undefined || (ans.essayText && ans.essayText.trim().length > 0));
                const isBookmarked = ans?.isBookmarked;
                const isCurrent = idx === currentQuestionIndex;

                let btnStyle = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
                if (isBookmarked) {
                  btnStyle = 'bg-amber-500 text-white border-amber-600 shadow-sm';
                } else if (isAnswered) {
                  btnStyle = 'bg-emerald-600 text-white border-emerald-700 shadow-sm';
                } else if (isCurrent) {
                  btnStyle = 'bg-blue-600 text-white border-blue-700 ring-2 ring-blue-400';
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setCurrentQuestionIndex(idx);
                      setIsGridOpen(false);
                    }}
                    className={`h-11 rounded-2xl font-bold text-xs flex items-center justify-center border transition-all ${btnStyle}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-2 text-[10px] text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-emerald-600"></span>
                <span>Sudah Dijawab</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-amber-500"></span>
                <span>Ragu-Ragu</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-slate-200 dark:bg-slate-700"></span>
                <span>Belum Dijawab</span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

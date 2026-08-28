import React, { useState, useEffect } from 'react';
import { Quiz, QuizQuestion } from '../types';
import { useAuth } from '../context/AuthContext';
import { useBrainrot } from '../context/BrainrotContext';
import confetti from 'canvas-confetti';
import {
  X,
  Clock,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Award,
  ChevronRight,
  ChevronLeft,
  Crown,
  Sparkles,
  Skull,
  Flame,
} from 'lucide-react';

interface QuizPlayerModalProps {
  quiz: Quiz | null;
  onClose: () => void;
  onUpgradePlan: (plan: string) => void;
}

export const QuizPlayerModal: React.FC<QuizPlayerModalProps> = ({
  quiz,
  onClose,
  onUpgradePlan,
}) => {
  const { user, token, refreshUser } = useAuth();
  const { isBrainrot, recordQuizCompleted } = useBrainrot();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    totalQuestions: number;
    percentage: number;
    breakdown: Array<{
      id: string;
      question: string;
      options: string[];
      selectedAnswer: number | null;
      correctAnswer: number;
      isCorrect: boolean;
      explanation: string;
    }>;
  } | null>(null);

  const userRole = user?.role || 'free';
  const hasAccess =
    quiz &&
    (quiz.accessLevel === 'free' ||
      userRole === 'admin' ||
      (quiz.accessLevel === 'basic' && ['basic', 'pro', 'elite'].includes(userRole)) ||
      (quiz.accessLevel === 'pro' && ['pro', 'elite'].includes(userRole)) ||
      (quiz.accessLevel === 'elite' && userRole === 'elite'));

  useEffect(() => {
    if (quiz) {
      setCurrentIdx(0);
      setSelectedAnswers({});
      setIsSubmitted(false);
      setResult(null);
      setTimeLeft(quiz.durationMinutes * 60);
    }
  }, [quiz]);

  useEffect(() => {
    if (!quiz || isSubmitted || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quiz, isSubmitted, timeLeft]);

  if (!quiz) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleSubmit = async () => {
    if (isSubmitted || isSubmitting) return;
    setIsSubmitting(true);

    try {
      const res = await fetch(`/api/quizzes/${quiz.id}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ answers: selectedAnswers }),
      });

      if (res.ok) {
        const data = await res.json();
        setResult(data);
        setIsSubmitted(true);
        recordQuizCompleted(data.percentage);

        if (data.percentage >= 70) {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
          });
        }
        if (refreshUser) refreshUser();
      }
    } catch (e) {
      console.error('Failed to submit quiz:', e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setResult(null);
    setCurrentIdx(0);
    setTimeLeft(quiz.durationMinutes * 60);
  };

  const currentQ = quiz.questions[currentIdx];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        id="quiz-player-modal"
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
              {quiz.subject} • {quiz.accessLevel.toUpperCase()}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 line-clamp-1">
              {quiz.title}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            {!isSubmitted && hasAccess && (
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold ${
                  timeLeft < 120
                    ? 'bg-rose-100 text-rose-700 animate-pulse'
                    : 'bg-blue-100 text-blue-800'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{formatTime(timeLeft)}</span>
              </div>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        {!hasAccess ? (
          <div className="p-8 text-center space-y-4 my-auto">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 mx-auto flex items-center justify-center">
              <Crown className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              KSW {quiz.accessLevel.toUpperCase()} Quiz Locked
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              This interactive test belongs to the{' '}
              <strong className="text-blue-600 capitalize">KSW {quiz.accessLevel}</strong> plan.
              Upgrade your membership to unlock all premium questions, timer speed drills, and
              instant step-by-step explanations.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  onClose();
                  onUpgradePlan(quiz.accessLevel);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Unlock with KSW {quiz.accessLevel.toUpperCase()}</span>
              </button>
            </div>
          </div>
        ) : isSubmitted && result ? (
          /* Result Summary & Explanations */
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            {/* Score Banner */}
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-2xl p-6 text-white text-center shadow-lg relative overflow-hidden">
              <Award className="w-12 h-12 text-amber-400 mx-auto mb-2" />
              <h4 className="text-2xl font-black">
                {isBrainrot
                  ? result.percentage === 100
                    ? '20/20?! OKAY TOPPER, HUMBLE DOWN 😭🏆'
                    : result.percentage >= 80
                    ? 'BRO IS COOKING 🔥🗿'
                    : result.percentage >= 50
                    ? 'THEEK THAAK HAI BHAI... Thoda aur padh le.'
                    : 'Bhai syllabus padha tha ya sirf thumbnail dekha tha? 💀'
                  : result.percentage >= 80
                  ? 'Outstanding Performance! 🌟'
                  : result.percentage >= 50
                  ? 'Good Effort! Keep Revising 👍'
                  : 'Needs Practice & Revision ✍️'}
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                You scored <strong className="text-amber-400 font-bold">{result.score}</strong> out
                of <strong>{result.totalQuestions}</strong> questions ({result.percentage}%)
              </p>

              <div className="mt-4 flex items-center justify-center gap-4">
                <button
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold backdrop-blur-xs border border-white/20 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isBrainrot ? 'EK AUR BAAR TRY KAR 🔄' : 'Retry Quiz'}</span>
                </button>
              </div>
            </div>

            {/* Questions Breakdown */}
            <div className="space-y-4">
              <h5 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Question by Question Solutions & Explanations:
              </h5>

              {result.breakdown.map((item, idx) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-xl border ${
                    item.isCorrect
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-rose-50/70 border-rose-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-slate-500">Q{idx + 1}.</span>
                    <div className="flex-1 text-sm font-semibold text-slate-900">
                      {item.question}
                    </div>
                    {item.isCorrect ? (
                      <span className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {isBrainrot ? 'W STUDENT 🔥' : 'Correct'}
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded">
                        <XCircle className="w-3.5 h-3.5 text-rose-600" /> {isBrainrot ? 'Bhai... ye kya kiya 💀' : 'Incorrect'}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 space-y-1.5 text-xs">
                    {item.options.map((opt, oIdx) => {
                      const isSelected = item.selectedAnswer === oIdx;
                      const isThisCorrect = item.correctAnswer === oIdx;
                      return (
                        <div
                          key={oIdx}
                          className={`p-2 rounded-lg border flex items-center justify-between ${
                            isThisCorrect
                              ? 'bg-emerald-100/90 border-emerald-300 font-semibold text-emerald-950'
                              : isSelected
                              ? 'bg-rose-100/90 border-rose-300 font-semibold text-rose-950'
                              : 'bg-white/80 border-slate-200 text-slate-700'
                          }`}
                        >
                          <span>{opt}</span>
                          {isThisCorrect && (
                            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                              Correct Answer
                            </span>
                          )}
                          {isSelected && !isThisCorrect && (
                            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700">
                              Your Choice
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {item.explanation && (
                    <div className="mt-2.5 p-2.5 bg-white rounded-lg border border-slate-200 text-xs text-slate-700 flex items-start gap-2">
                      <HelpCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-blue-900">Explanation: </strong>
                        <span>{item.explanation}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : currentQ ? (
          /* Active Question Flow */
          <div className="p-6 flex-1 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              {/* Question Indicators */}
              <div className="flex items-center gap-1.5 flex-wrap pb-2 border-b border-slate-100">
                {quiz.questions.map((q, idx) => {
                  const isAnswered = selectedAnswers[q.id] !== undefined;
                  const isCurrent = idx === currentIdx;
                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIdx(idx)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                        isCurrent
                          ? 'bg-blue-600 text-white ring-2 ring-blue-300'
                          : isAnswered
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Current Question Statement */}
              <div>
                <span className="text-xs font-bold text-slate-400">
                  Question {currentIdx + 1} of {quiz.questions.length}
                </span>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
                  {currentQ.question}
                </h4>
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                {currentQ.options.map((option, oIdx) => {
                  const isSelected = selectedAnswers[currentQ.id] === oIdx;
                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleSelectOption(currentQ.id, oIdx)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between text-xs sm:text-sm font-medium ${
                        isSelected
                          ? 'bg-blue-50/90 border-blue-600 text-blue-900 shadow-xs ring-1 ring-blue-500'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                            isSelected
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <span>{option}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Nav */}
            <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-3 mt-6">
              <button
                onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                disabled={currentIdx === 0}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40 text-xs font-semibold transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              {currentIdx < quiz.questions.length - 1 ? (
                <button
                  onClick={() => setCurrentIdx((prev) => prev + 1)}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <span>Next Question</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isSubmitting ? 'Evaluating...' : 'Submit Test'}</span>
                </button>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

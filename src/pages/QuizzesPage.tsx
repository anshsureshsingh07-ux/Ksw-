import React, { useState, useEffect } from 'react';
import { Quiz } from '../types';
import { useAuth } from '../context/AuthContext';
import {
  Award,
  Clock,
  CheckCircle2,
  Lock,
  Play,
  Crown,
  Sparkles,
  HelpCircle,
  BarChart,
} from 'lucide-react';

interface QuizzesPageProps {
  onStartQuiz: (quiz: Quiz) => void;
  onUpgradePlan: (plan: string) => void;
}

export const QuizzesPage: React.FC<QuizzesPageProps> = ({
  onStartQuiz,
  onUpgradePlan,
}) => {
  const { user } = useAuth();
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [isLoading, setIsLoading] = useState(true);

  const subjects = ['All', 'Science', 'Mathematics', 'English', 'Knowledge Hub'];

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await fetch('/api/quizzes');
        if (res.ok) {
          const data = await res.json();
          setQuizzes(data.quizzes || []);
        }
      } catch (e) {
        console.error('Failed to load quizzes:', e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchQuizzes();
  }, [user]);

  const userRole = user?.role || 'free';

  const checkAccess = (accessLevel: string) => {
    if (accessLevel === 'free') return true;
    if (userRole === 'admin') return true;
    if (accessLevel === 'basic') return ['basic', 'pro', 'elite'].includes(userRole);
    if (accessLevel === 'pro') return ['pro', 'elite'].includes(userRole);
    if (accessLevel === 'elite') return userRole === 'elite';
    return false;
  };

  const filteredQuizzes = quizzes.filter(
    (q) => selectedSubject === 'All' || q.subject === selectedSubject
  );

  return (
    <div id="quizzes-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-950 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="max-w-3xl space-y-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/30 inline-flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" /> Interactive Assessment Engine
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            Quizzes & Speed Drills
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Test your conceptual clarity with timed Multiple Choice Questions. Receive instant scoring, comprehensive solutions, detailed reasoning, and performance analytics.
          </p>
        </div>
      </div>

      {/* Subject Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {subjects.map((sub) => (
          <button
            key={sub}
            onClick={() => setSelectedSubject(sub)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedSubject === sub
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {sub}
          </button>
        ))}
      </div>

      {/* Quizzes List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredQuizzes.map((quiz) => {
          const hasAccess = checkAccess(quiz.accessLevel);

          return (
            <div
              key={quiz.id}
              className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100">
                    {quiz.subject}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider ${
                      quiz.accessLevel === 'free'
                        ? 'bg-emerald-100 text-emerald-800'
                        : quiz.accessLevel === 'basic'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}
                  >
                    {quiz.accessLevel.toUpperCase()}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 leading-snug">
                  {quiz.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {quiz.description}
                </p>

                <div className="flex items-center gap-4 text-xs font-medium text-slate-500 pt-2 border-t border-slate-100">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> {quiz.durationMinutes} Minutes
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-400" /> {quiz.totalQuestions} MCQs
                  </span>
                </div>
              </div>

              <div>
                {hasAccess ? (
                  <button
                    onClick={() => onStartQuiz(quiz)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>Start Test Now</span>
                  </button>
                ) : (
                  <button
                    onClick={() => onUpgradePlan(quiz.accessLevel)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-xs transition-colors"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Unlock with KSW {quiz.accessLevel.toUpperCase()}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

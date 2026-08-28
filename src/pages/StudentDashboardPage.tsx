import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { StudyResource, Quiz } from '../types';
import {
  Crown,
  BookOpen,
  Award,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  TrendingUp,
  FileText,
  Calendar,
  Layers,
  Zap,
} from 'lucide-react';
import { ResourceCard } from '../components/ResourceCard';

interface StudentDashboardPageProps {
  onNavigate: (page: string, params?: any) => void;
  onOpenResource: (resource: StudyResource) => void;
  onStartQuiz: (quiz: Quiz) => void;
}

export const StudentDashboardPage: React.FC<StudentDashboardPageProps> = ({
  onNavigate,
  onOpenResource,
  onStartQuiz,
}) => {
  const { user, token, notifications, markNotificationRead } = useAuth();
  const [payments, setPayments] = useState<any[]>([]);
  const [resources, setResources] = useState<StudyResource[]>([]);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      if (!token) return;
      try {
        const [resPayments, resResources, resQuizzes] = await Promise.allSettled([
          fetch('/api/user/my-payments', { headers: { Authorization: `Bearer ${token}` } }),
          fetch('/api/resources'),
          fetch('/api/quizzes'),
        ]);

        if (resPayments.status === 'fulfilled' && resPayments.value.ok) {
          try {
            const pData = await resPayments.value.json();
            setPayments(pData.payments || []);
          } catch (err) {
            console.warn('Could not parse payments response:', err);
          }
        }
        if (resResources.status === 'fulfilled' && resResources.value.ok) {
          try {
            const rData = await resResources.value.json();
            setResources(rData.resources || []);
          } catch (err) {
            console.warn('Could not parse resources response:', err);
          }
        }
        if (resQuizzes.status === 'fulfilled' && resQuizzes.value.ok) {
          try {
            const qData = await resQuizzes.value.json();
            setQuizzes(qData.quizzes || []);
          } catch (err) {
            console.warn('Could not parse quizzes response:', err);
          }
        }
      } catch (e) {
        console.error('Error fetching dashboard data:', e);
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboardData();
  }, [token]);

  if (!user) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-4">
        <Crown className="w-16 h-16 text-amber-500 mx-auto" />
        <h2 className="text-2xl font-bold text-slate-900">Student Sign In Required</h2>
        <p className="text-sm text-slate-600">
          Please log in to view your learning progress, membership status, and unlocked notes.
        </p>
        <button
          onClick={() => onNavigate('login')}
          className="px-6 py-3 bg-blue-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md"
        >
          Sign In to KSW
        </button>
      </div>
    );
  }

  const role = user.role || 'free';
  const isPaid = ['basic', 'pro', 'elite'].includes(role);
  const pendingPayment = payments.find((p) => p.status === 'pending');

  const unlockedResources = resources.filter((res) => {
    if (res.accessLevel === 'free') return true;
    if (role === 'admin') return true;
    if (res.accessLevel === 'basic' && ['basic', 'pro', 'elite'].includes(role)) return true;
    if (res.accessLevel === 'pro' && ['pro', 'elite'].includes(role)) return true;
    if (res.accessLevel === 'elite' && role === 'elite') return true;
    return false;
  });

  return (
    <div id="student-dashboard-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold backdrop-blur-xs">
            <span>🎓 Student Portal</span>
            <span>•</span>
            <span className="text-blue-300">{user.classGrade || 'Class 10'} ({user.stream || 'Science'})</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Keep your revision streak active. "Learn. Revise. Improve. Repeat."
          </p>
        </div>

        <div className="flex flex-col items-end gap-2 shrink-0">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-xs text-right">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Active Membership</div>
            <div className="text-lg font-black text-amber-400 flex items-center gap-1.5 justify-end mt-0.5">
              <Crown className="w-4 h-4" /> KSW {role.toUpperCase()}
            </div>
            {user.membershipExpiresAt ? (
              <div className="text-[11px] text-slate-300 mt-0.5 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Valid until: {new Date(user.membershipExpiresAt).toLocaleDateString()}
              </div>
            ) : (
              <div className="text-[11px] text-slate-400">Free Tier Access</div>
            )}
          </div>
        </div>
      </div>

      {/* Notifications if any */}
      {notifications.filter((n) => !n.isRead).length > 0 && (
        <div className="space-y-2">
          {notifications
            .filter((n) => !n.isRead)
            .map((notif) => (
              <div
                key={notif.id}
                onClick={() => markNotificationRead(notif.id)}
                className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-950 flex items-center justify-between gap-4 cursor-pointer hover:bg-blue-100/70 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-blue-600 shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-blue-900">{notif.title}</h4>
                    <p className="text-xs text-blue-800">{notif.message}</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-blue-600 shrink-0">Mark Read</span>
              </div>
            ))}
        </div>
      )}

      {/* Pending Payment Alert if any */}
      {pendingPayment && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-amber-950">
                Payment Verification Pending (₹{pendingPayment.amount} for {pendingPayment.plan.toUpperCase()})
              </h4>
              <p className="text-xs text-amber-800 mt-0.5">
                UTR: <span className="font-mono font-bold">{pendingPayment.transactionId}</span> • Submitted on{' '}
                {new Date(pendingPayment.createdAt).toLocaleDateString()}. Admin will verify in 24–48 hrs.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('payment-verification')}
            className="px-3.5 py-2 bg-amber-600 text-white rounded-xl text-xs font-bold shrink-0"
          >
            Check Details
          </button>
        </div>
      )}

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{unlockedResources.length}</div>
            <div className="text-xs text-slate-500">Unlocked Study Materials</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{quizzes.length}</div>
            <div className="text-xs text-slate-500">Available Quizzes & Tests</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Crown className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 capitalize">{role}</div>
            <div className="text-xs text-slate-500">Current Plan Status</div>
          </div>
        </div>
      </div>

      {/* Upgrade CTA if not Elite */}
      {role !== 'elite' && role !== 'admin' && (
        <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-3xl p-6 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg font-black flex items-center gap-2 justify-center sm:justify-start">
              <Crown className="w-5 h-5" /> Upgrade to KSW PRO or ELITE
            </h3>
            <p className="text-xs text-amber-100">
              Unlock 50+ repeated board questions, authorized reference notes, and personalized Telegram doubt clearing.
            </p>
          </div>
          <button
            onClick={() => onNavigate('membership')}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs shrink-0 transition-colors"
          >
            Upgrade Membership
          </button>
        </div>
      )}

      {/* My Unlocked Study Materials */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <span>My Unlocked Study Notes & Papers</span>
          </h3>
          <button
            onClick={() => onNavigate('study-hub')}
            className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
          >
            <span>Explore All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {unlockedResources.slice(0, 3).map((res) => (
            <ResourceCard
              key={res.id}
              resource={res}
              onOpen={onOpenResource}
              onUpgradePlan={(plan) => onNavigate('membership')}
            />
          ))}
        </div>
      </div>

      {/* Available Practice Tests */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-600" />
            <span>Practice Drills & Timed Tests</span>
          </h3>
          <button
            onClick={() => onNavigate('quizzes')}
            className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
          >
            <span>View All Tests</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quizzes.slice(0, 2).map((quiz) => (
            <div
              key={quiz.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex items-center justify-between gap-4"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                  {quiz.subject} • {quiz.durationMinutes} Mins
                </span>
                <h4 className="text-sm font-bold text-slate-900 mt-1">{quiz.title}</h4>
              </div>
              <button
                onClick={() => onStartQuiz(quiz)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shrink-0"
              >
                Launch Test
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

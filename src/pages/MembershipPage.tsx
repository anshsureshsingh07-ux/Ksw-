import React from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Crown,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  QrCode,
  HelpCircle,
  Clock,
  Zap,
} from 'lucide-react';

interface MembershipPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const MembershipPage: React.FC<MembershipPageProps> = ({ onNavigate }) => {
  const { settings, user } = useAuth();

  return (
    <div id="membership-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300/80 inline-flex items-center gap-1.5 shadow-2xs">
          <Crown className="w-3.5 h-3.5 text-amber-600" /> Official KSW Student Memberships
        </span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
          Accelerate Your Preparation with Krishna Study Wallah
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Affordable, transparent student plans. Pay safely using your favorite UPI app (GPay, PhonePe, Paytm, BHIM) with direct manual admin bank verification.
        </p>
      </div>

      {/* 3 Paid Membership Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
        {/* 🟢 KSW BASIC */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-md transition-all">
          <div>
            <div className="flex items-center justify-between">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                🟢 KSW BASIC
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-5xl font-black text-slate-950">₹{settings.planPrices.basic}</span>
              <span className="text-xs text-slate-500 font-medium">/month</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Essential handwritten chapter notes and high-weightage formula sheets for quick revision.
            </p>

            <div className="mt-6 pt-6 border-t border-slate-100 space-y-3.5 text-xs text-slate-700">
              <div className="flex items-start gap-2.5">
                <span className="text-base">✍️</span>
                <span><strong>Handwritten Notes:</strong> Clear, color-coded science & maths chapter summaries</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-base">📚</span>
                <span><strong>Important Questions:</strong> Curated top repeated exam questions</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-base">📄</span>
                <span><strong>Premium Study Material:</strong> Core formula cheat-sheets & basic drills</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-100">
            <button
              id="btn-join-basic"
              onClick={() => onNavigate('payment-verification', { plan: 'basic' })}
              className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-xs transition-colors"
            >
              JOIN BASIC
            </button>
          </div>
        </div>

        {/* 🔵 KSW PRO ⭐ (MOST POPULAR) */}
        <div className="bg-white rounded-3xl border-2 border-blue-600 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden transform md:-translate-y-3">
          <div className="absolute top-0 right-0 bg-blue-600 text-white text-[11px] font-black uppercase tracking-widest px-4 py-1 rounded-bl-xl shadow-xs">
            MOST POPULAR ⭐
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">
                🔵 KSW PRO ⭐
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-5xl font-black text-slate-950">₹{settings.planPrices.pro}</span>
              <span className="text-xs text-slate-500 font-medium">/month</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Our flagship complete package designed to elevate student scores past 95%.
            </p>

            <div className="mt-6 pt-6 border-t border-slate-100 space-y-3.5 text-xs text-slate-700">
              <div className="flex items-start gap-2.5 font-bold text-blue-900">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>Everything in BASIC</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-base">📖</span>
                <span><strong>Premium Book Reference PDFs:</strong> Authorized chapter reference booklets</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-base">📝</span>
                <span><strong>Premium Question Sets:</strong> 50+ HOTS & step-marked solutions</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-base">🎯</span>
                <span><strong>Revision Material:</strong> Rapid-recap mindmaps & exam timelines</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-base">🧪</span>
                <span><strong>Premium Tests:</strong> Timed interactive MCQs with deep explanations</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-100">
            <button
              id="btn-join-pro"
              onClick={() => onNavigate('payment-verification', { plan: 'pro' })}
              className="w-full py-4 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all"
            >
              JOIN PRO
            </button>
          </div>
        </div>

        {/* 🟣 KSW ELITE 👑 */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-md transition-all">
          <div>
            <div className="flex items-center justify-between">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-200">
                🟣 KSW ELITE 👑
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-5xl font-black text-slate-950">₹{settings.planPrices.elite}</span>
              <span className="text-xs text-slate-500 font-medium">/month</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              For ambitious scholars seeking personalized guidance, mentorship, and doubt clearing.
            </p>

            <div className="mt-6 pt-6 border-t border-slate-100 space-y-3.5 text-xs text-slate-700">
              <div className="flex items-start gap-2.5 font-bold text-purple-900">
                <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                <span>Everything in PRO</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-base">👨🏫</span>
                <span><strong>Personal Tutor / Doubt Guidance:</strong> Priority doubt solving in private Telegram group & weekly Q&A sessions</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-base">📚</span>
                <span><strong>Complete Premium Library:</strong> Unrestricted access to all present & upcoming notes</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-base">🎯</span>
                <span><strong>Personalized Study Guidance:</strong> Customized timetable & strategic review</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-base">📝</span>
                <span><strong>Advanced Tests:</strong> High-tier difficulty mock board papers</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-100">
            <button
              id="btn-join-elite"
              onClick={() => onNavigate('payment-verification', { plan: 'elite' })}
              className="w-full py-3.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs uppercase tracking-wider shadow-xs transition-colors"
            >
              JOIN ELITE
            </button>
          </div>
        </div>
      </div>

      {/* Tutor & Doubt Clarification Box */}
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto space-y-3">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
          <HelpCircle className="w-5 h-5 text-blue-600 shrink-0" />
          <span>Understanding KSW Elite Doubt Guidance & Support</span>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          <strong>Important Disclosure:</strong> Personal Tutor support in KSW Elite is provided through structured academic doubt-clearing in our dedicated private student group and scheduled weekly group clarification sessions led by Krishna Sir/team. It is not an unlimited 24/7 one-to-one private calling service. We believe in providing structured, dependable answers to academic questions.
        </p>
      </div>

      {/* How Manual QR/UPI Verification Works */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl max-w-5xl mx-auto space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" /> 100% Safe Payment Process
          </span>
          <h3 className="text-xl sm:text-2xl font-bold mt-2">
            How UPI Payment & Verification Works
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-300">
          <div className="p-5 rounded-2xl bg-slate-800/70 border border-slate-700 space-y-2">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
              1
            </div>
            <h4 className="font-bold text-white text-sm">Scan QR / Send to UPI ID</h4>
            <p>
              Choose your plan, scan the official KSW QR code using GPay, PhonePe, Paytm, or enter our official UPI ID.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-800/70 border border-slate-700 space-y-2">
            <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-sm">
              2
            </div>
            <h4 className="font-bold text-white text-sm">Submit UTR & Screenshot</h4>
            <p>
              Click "I HAVE PAID" and enter your 12-digit UTR/Transaction number along with the payment screenshot.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-800/70 border border-slate-700 space-y-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-sm">
              3
            </div>
            <h4 className="font-bold text-white text-sm">Manual Bank Verification</h4>
            <p>
              KSW admin verifies the money has reached the bank account within 24–48 hours and activates your membership.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

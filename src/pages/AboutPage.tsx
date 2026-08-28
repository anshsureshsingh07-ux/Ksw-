import React from 'react';
import {
  GraduationCap,
  Youtube,
  Award,
  Target,
  Sparkles,
  BookOpen,
  Users,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AboutPage: React.FC = () => {
  const { settings } = useAuth();

  return (
    <div id="about-page" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Hero Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-900 border border-blue-200 inline-flex items-center gap-1.5 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" /> About Our Educational Mission
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
          Empowering Indian Students with Clarity, Confidence & Excellence
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          KRISHNA STUDY WALLAH (KSW) is built on a single, unwavering promise: every student deserves access to world-class handwritten notes, crystal-clear conceptual explanations, and structured exam revision without exorbitant coaching fees.
        </p>
      </div>

      {/* 10K Milestone Spotlight */}
      <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/30">
              🚀 10,000+ Strong Community
            </span>
            <h2 className="text-2xl sm:text-3xl font-black">
              From a Passionate YouTube Channel to a Comprehensive Student Platform
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Founded as <strong>@KRISHNASTUDYWALLAH</strong>, we set out to demystify complex science derivations, eliminate maths anxiety, and build spoken English confidence for school and board students.
            </p>
            <div className="pt-2">
              <a
                href={settings.officialChannelUrl || 'https://youtube.com/@KRISHNASTUDYWALLAH'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md transition-colors"
              >
                <Youtube className="w-4 h-4 fill-white" />
                <span>Visit Official Channel</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-4 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/30 text-blue-400 flex items-center justify-center font-bold">
                🎯
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Vision & Philosophy</h4>
                <p className="text-slate-400">"Learn. Revise. Improve. Repeat."</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600/30 text-emerald-400 flex items-center justify-center font-bold">
                ✍️
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Handcrafted Academic Rigor</h4>
                <p className="text-slate-400">Color-coded topper notes, formula books & step-wise markings</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-600/30 text-amber-400 flex items-center justify-center font-bold">
                🛡️
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Direct Student Trust</h4>
                <p className="text-slate-400">Honest pricing with transparent manual bank UPI verification</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Pillars */}
      <div className="space-y-6">
        <h3 className="text-2xl font-black text-slate-900 text-center">
          What Sets Krishna Study Wallah Apart
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <BookOpen className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900">Zero Rote Learning</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We teach why formulas work and how derivations connect to real-world phenomena. Students remember concepts forever instead of cramming.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Target className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900">High-Yield Exam Focus</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every note booklet is cross-analyzed with 10 years of previous board question trends to ensure maximum score return for your study hours.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900">Student-Centric Doubts</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Active Telegram community and weekly structured clarification sessions guarantee that no student is left behind with unanswered questions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

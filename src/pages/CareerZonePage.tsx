import React, { useState } from 'react';
import {
  Compass,
  GraduationCap,
  Sparkles,
  Zap,
  TrendingUp,
  Brain,
  Code,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';
import { CAREER_ZONE_CONTENT } from '../data/initialData';

export const CareerZonePage: React.FC = () => {
  const [selectedStream, setSelectedStream] = useState<string>('science-pcm');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [recommendedStream, setRecommendedStream] = useState<string | null>(null);

  const activeStreamData = CAREER_ZONE_CONTENT.streams.find((s) => s.id === selectedStream) || CAREER_ZONE_CONTENT.streams[0];

  const handleQuizAnswer = (qKey: string, val: string) => {
    const updated = { ...quizAnswers, [qKey]: val };
    setQuizAnswers(updated);

    // Simple stream recommender
    if (updated.q1 && updated.q2 && updated.q3) {
      if (updated.q1 === 'math' && updated.q2 === 'tech') {
        setRecommendedStream('Science (PCM) - Engineering & Technology');
      } else if (updated.q1 === 'bio' || updated.q2 === 'health') {
        setRecommendedStream('Science (PCB) - Medical & Life Sciences');
      } else if (updated.q1 === 'finance' || updated.q2 === 'business') {
        setRecommendedStream('Commerce - Finance, CA & Business Management');
      } else {
        setRecommendedStream('Arts & Humanities - Civil Services, Law & Design');
      }
    }
  };

  return (
    <div id="career-zone-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="max-w-3xl space-y-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" /> Future & Academic Roadmap
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            Career Guidance Zone
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Discover what to do after Class 10 & 12. Compare streams with complete clarity, explore high-paying 2026+ career paths, emerging AI opportunities, and essential high-income student skills.
          </p>
        </div>
      </div>

      {/* STREAM SELECTION DEEP DIVE (WHAT TO DO AFTER CLASS 10) */}
      <div className="space-y-6">
        <div className="text-center sm:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Stream Selection Guide
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Choose the Right Stream After Class 10
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Understand subjects, potential careers, and future growth for each stream.
          </p>
        </div>

        {/* Stream Selector Buttons */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {CAREER_ZONE_CONTENT.streams.map((stream) => (
            <button
              key={stream.id}
              onClick={() => setSelectedStream(stream.id)}
              className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                selectedStream === stream.id
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-emerald-500'
                  : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-75">
                  {stream.tag.split(',')[0]}
                </span>
                <h4 className="text-sm font-bold mt-1 leading-snug">{stream.name}</h4>
              </div>
              <div className="mt-3 text-[11px] font-semibold text-emerald-400">
                {selectedStream === stream.id ? 'Viewing Details' : 'Select to Compare →'}
              </div>
            </button>
          ))}
        </div>

        {/* Selected Stream Comprehensive Breakdown Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${activeStreamData.badgeColor}`}>
                {activeStreamData.tag}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
                {activeStreamData.name}
              </h3>
            </div>
            <div className="text-xs font-medium text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100 max-w-sm">
              💡 {activeStreamData.overview}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Key Subjects */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Core Subjects Included:
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {activeStreamData.keySubjects.map((sub, i) => (
                  <li key={i} className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-semibold">{sub}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Top Career Options */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Top High-Growth Careers:
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {activeStreamData.topCareers.map((career, i) => (
                  <li key={i} className="flex items-center gap-2 p-2 bg-emerald-50/70 text-emerald-950 rounded-lg border border-emerald-200/60">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-semibold">{career}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Future Outlook */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                2026+ Future Industry Outlook:
              </h4>
              <div className="p-4 rounded-xl bg-slate-900 text-slate-200 text-xs leading-relaxed space-y-2">
                <p>{activeStreamData.futureOutlook}</p>
                <div className="text-[11px] text-amber-400 font-semibold pt-1">
                  Demand Index: High • Global Relevance
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI & HIGH-INCOME SKILLS */}
      <div className="space-y-6">
        <div className="text-center sm:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Skills for 2026 & Beyond
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Essential Skills Every Student Must Build
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Degrees get you interviews; high-leverage skills build lifelong careers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAREER_ZONE_CONTENT.skills.map((skill, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-300 transition-colors"
            >
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  {idx === 0 ? <Brain className="w-5 h-5" /> : idx === 1 ? <TrendingUp className="w-5 h-5" /> : idx === 2 ? <Code className="w-5 h-5" /> : <Zap className="w-5 h-5" />}
                </div>
                <h4 className="text-sm font-bold text-slate-900 leading-snug">{skill.name}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{skill.desc}</p>
              </div>

              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md text-center">
                {skill.priority}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* INTERACTIVE 30-SECOND STREAM RECOMMENDER */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl space-y-6">
        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/30 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Tool
          </span>
          <h3 className="text-xl sm:text-2xl font-bold">
            30-Second Stream & Career Finder
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Answer 3 quick preference questions to find your natural alignment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          {/* Q1 */}
          <div className="bg-slate-800/80 p-4 rounded-xl space-y-2 border border-slate-700">
            <span className="font-bold text-slate-300">1. What subject excites you most?</span>
            <div className="space-y-1 pt-1">
              <button
                onClick={() => handleQuizAnswer('q1', 'math')}
                className={`w-full text-left p-2 rounded-lg ${quizAnswers.q1 === 'math' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-700 text-slate-300'}`}
              >
                Solving Maths & Logic
              </button>
              <button
                onClick={() => handleQuizAnswer('q1', 'bio')}
                className={`w-full text-left p-2 rounded-lg ${quizAnswers.q1 === 'bio' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-700 text-slate-300'}`}
              >
                Living Organisms & Biology
              </button>
              <button
                onClick={() => handleQuizAnswer('q1', 'finance')}
                className={`w-full text-left p-2 rounded-lg ${quizAnswers.q1 === 'finance' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-700 text-slate-300'}`}
              >
                Money, Business & Markets
              </button>
              <button
                onClick={() => handleQuizAnswer('q1', 'arts')}
                className={`w-full text-left p-2 rounded-lg ${quizAnswers.q1 === 'arts' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-700 text-slate-300'}`}
              >
                History, Politics & Literature
              </button>
            </div>
          </div>

          {/* Q2 */}
          <div className="bg-slate-800/80 p-4 rounded-xl space-y-2 border border-slate-700">
            <span className="font-bold text-slate-300">2. Ideal work environment?</span>
            <div className="space-y-1 pt-1">
              <button
                onClick={() => handleQuizAnswer('q2', 'tech')}
                className={`w-full text-left p-2 rounded-lg ${quizAnswers.q2 === 'tech' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-700 text-slate-300'}`}
              >
                Tech Lab / Software / Engineering
              </button>
              <button
                onClick={() => handleQuizAnswer('q2', 'health')}
                className={`w-full text-left p-2 rounded-lg ${quizAnswers.q2 === 'health' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-700 text-slate-300'}`}
              >
                Hospital / Biotech Research
              </button>
              <button
                onClick={() => handleQuizAnswer('q2', 'business')}
                className={`w-full text-left p-2 rounded-lg ${quizAnswers.q2 === 'business' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-700 text-slate-300'}`}
              >
                Corporate / Financial Firm / Startup
              </button>
              <button
                onClick={() => handleQuizAnswer('q2', 'public')}
                className={`w-full text-left p-2 rounded-lg ${quizAnswers.q2 === 'public' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-700 text-slate-300'}`}
              >
                Civil Services / Media / Court
              </button>
            </div>
          </div>

          {/* Q3 */}
          <div className="bg-slate-800/80 p-4 rounded-xl space-y-2 border border-slate-700">
            <span className="font-bold text-slate-300">3. Primary career goal?</span>
            <div className="space-y-1 pt-1">
              <button
                onClick={() => handleQuizAnswer('q3', 'innovation')}
                className={`w-full text-left p-2 rounded-lg ${quizAnswers.q3 === 'innovation' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-700 text-slate-300'}`}
              >
                Building products & innovation
              </button>
              <button
                onClick={() => handleQuizAnswer('q3', 'healing')}
                className={`w-full text-left p-2 rounded-lg ${quizAnswers.q3 === 'healing' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-700 text-slate-300'}`}
              >
                Saving lives & medical impact
              </button>
              <button
                onClick={() => handleQuizAnswer('q3', 'wealth')}
                className={`w-full text-left p-2 rounded-lg ${quizAnswers.q3 === 'wealth' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-700 text-slate-300'}`}
              >
                High wealth creation & leadership
              </button>
              <button
                onClick={() => handleQuizAnswer('q3', 'service')}
                className={`w-full text-left p-2 rounded-lg ${quizAnswers.q3 === 'service' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-700 text-slate-300'}`}
              >
                Public service, policy & justice
              </button>
            </div>
          </div>
        </div>

        {recommendedStream && (
          <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-white flex items-center justify-between gap-4 animate-in fade-in">
            <div>
              <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider">
                🌟 Your Recommended Stream:
              </span>
              <h4 className="text-lg font-bold text-white mt-0.5">{recommendedStream}</h4>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

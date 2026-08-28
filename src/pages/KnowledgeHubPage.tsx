import React, { useState } from 'react';
import {
  Lightbulb,
  Sparkles,
  Globe,
  Compass,
  Atom,
  Clock,
  BookOpen,
  Award,
  ArrowRight,
} from 'lucide-react';
import { KNOWLEDGE_HUB_CONTENT } from '../data/initialData';

interface KnowledgeHubPageProps {
  onNavigate: (page: string) => void;
}

export const KnowledgeHubPage: React.FC<KnowledgeHubPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Science & Space', 'Indian History', 'Geography', 'Human Biology', 'Inventions'];

  const filteredFacts = selectedCategory === 'All'
    ? KNOWLEDGE_HUB_CONTENT.gkHighlights
    : KNOWLEDGE_HUB_CONTENT.gkHighlights.filter((f) => f.category === selectedCategory);

  return (
    <div id="knowledge-hub-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-900 via-orange-900 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="max-w-3xl space-y-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/30 inline-flex items-center gap-1.5">
            <Lightbulb className="w-3.5 h-3.5" /> Curiosity & General Awareness
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            Knowledge Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Expand your mind beyond the syllabus. Explore astonishing science insights, monumental milestones of Indian history, geography wonders, and competitive exam GK facts.
          </p>
        </div>
      </div>

      {/* "Did You Know?" Quick Cards */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <h3 className="text-base font-bold text-slate-900">Did You Know? (Quick Facts)</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KNOWLEDGE_HUB_CONTENT.didYouKnow.map((fact, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-amber-50/70 to-orange-50/50 border border-amber-200/80 rounded-2xl p-5 shadow-xs flex flex-col justify-between"
            >
              <p className="text-xs font-medium text-slate-800 leading-relaxed">
                "{fact}"
              </p>
              <div className="mt-4 pt-3 border-t border-amber-200/60 text-[10px] font-bold text-amber-800 uppercase tracking-wider">
                KSW Fact #{idx + 1}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GK Highlights with Category Filter */}
      <div className="space-y-6 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              General Knowledge & Scientific Insights
            </h3>
            <p className="text-xs text-slate-500">
              Curated concepts frequently featured in NTSE, Olympiads, and Quiz Bowls.
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFacts.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-amber-300 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800">
                  {item.category}
                </span>
                <h4 className="text-base font-bold text-slate-900 leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed pt-1">
                  {item.fact}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Take a Quiz CTA Card */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <h4 className="text-xl font-bold">Ready to test your General Knowledge?</h4>
          <p className="text-xs text-slate-400 max-w-lg">
            Try our interactive GK & Science Trivia tests in the Quizzes portal with timed countdowns and instant results.
          </p>
        </div>

        <button
          onClick={() => onNavigate('quizzes')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider shadow-md shrink-0 transition-colors"
        >
          <Award className="w-4 h-4" />
          <span>Launch Mega Quizzes</span>
        </button>
      </div>
    </div>
  );
};

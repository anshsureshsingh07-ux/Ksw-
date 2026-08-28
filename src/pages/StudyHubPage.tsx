import React, { useState, useEffect } from 'react';
import { StudyResource } from '../types';
import { ResourceCard } from '../components/ResourceCard';
import { useBrainrot } from '../context/BrainrotContext';
import {
  Search,
  BookOpen,
  Filter,
  Layers,
  CheckCircle2,
  Sparkles,
  Lock,
  Skull,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface StudyHubPageProps {
  onOpenResource: (resource: StudyResource) => void;
  onUpgradePlan: (plan: string) => void;
}

export const StudyHubPage: React.FC<StudyHubPageProps> = ({
  onOpenResource,
  onUpgradePlan,
}) => {
  const { user } = useAuth();
  const { isBrainrot } = useBrainrot();
  const [resources, setResources] = useState<StudyResource[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTier, setSelectedTier] = useState<string>('All');
  const [isLoading, setIsLoading] = useState(true);

  const subjects = [
    'All',
    'Science',
    'Mathematics',
    'Social Science',
    'English',
    'Revision',
    'Important Questions',
    'Board Preparation',
  ];

  const getSubjectLabel = (sub: string) => {
    if (!isBrainrot) return sub;
    switch (sub) {
      case 'Science':
        return 'Science ka dard 🧪';
      case 'Mathematics':
        return 'Numbers se dosti kar 📐';
      case 'Social Science':
        return 'History bhoolne wali nahi 📜';
      case 'English':
        return 'English seekh le bhai 🗣️';
      case 'Revision':
        return 'Ab yaad bhi kar le 😭';
      case 'Important Questions':
        return 'YEH DEKH LE PEHLE ⚠️';
      default:
        return sub;
    }
  };

  const categories = [
    { id: 'All', label: 'All Formats' },
    { id: 'handwritten_notes', label: 'Handwritten Notes' },
    { id: 'pdf', label: 'PDF Booklets' },
    { id: 'questions', label: 'Important Qs' },
    { id: 'revision', label: 'Revision Packs' },
    { id: 'test', label: 'Tests & Drills' },
  ];

  const tiers = [
    { id: 'All', label: 'All Tiers' },
    { id: 'free', label: 'Free' },
    { id: 'basic', label: 'Basic' },
    { id: 'pro', label: 'Pro' },
    { id: 'elite', label: 'Elite' },
  ];

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const res = await fetch('/api/resources');
        if (res.ok) {
          const data = await res.json();
          setResources(data.resources || []);
        }
      } catch (e) {
        console.error('Failed to load resources:', e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchResources();
  }, [user]);

  const filteredResources = resources.filter((res) => {
    const matchesSearch =
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.subject.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSubject = selectedSubject === 'All' || res.subject === selectedSubject;
    const matchesCategory = selectedCategory === 'All' || res.category === selectedCategory;
    const matchesTier = selectedTier === 'All' || res.accessLevel === selectedTier;

    return matchesSearch && matchesSubject && matchesCategory && matchesTier;
  });

  return (
    <div id="study-hub-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="max-w-3xl space-y-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-400/30 inline-flex items-center gap-1.5">
            {isBrainrot ? <Skull className="w-3.5 h-3.5 text-amber-400" /> : <BookOpen className="w-3.5 h-3.5" />}
            {isBrainrot ? 'No Backchodi, Pure Content 🗿' : 'Complete Academic Library'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            {isBrainrot ? 'Padhai Ka Adda™ 📚' : 'Study Hub & Resource Vault'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {isBrainrot
              ? 'Syllabus tera hai, tension bhi teri hai. 💀 Sirf PDF download karke topper nahi bante, khol ke padhna bhi padta hai. Handwritten notes, repeated board questions & formula sheets.'
              : 'Access chapter-wise handwritten notes, 50 most repeated board questions, formula cheat-sheets, and topper model answers with step-by-step mark distributions.'}
          </p>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-xs space-y-4">
        {/* Search input */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="study-hub-search"
            type="text"
            placeholder={
              isBrainrot
                ? 'Jo concept dimaag me nahi ghus raha search karo...'
                : 'Search notes, formula sheets, board questions, chemistry reactions, trigonometry...'
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-sm placeholder:text-slate-400 bg-slate-50/50"
          />
        </div>

        {/* Subject Filter Pills */}
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" /> Filter by Subject:
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {subjects.map((sub) => (
              <button
                key={sub}
                onClick={() => setSelectedSubject(sub)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedSubject === sub
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {getSubjectLabel(sub)}
              </button>
            ))}
          </div>
        </div>

        {/* Sub Filters (Category & Tier) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-slate-500">Format:</span>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-slate-500">Access:</span>
            {tiers.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedTier(t.id)}
                className={`px-2.5 py-1 rounded-lg font-bold uppercase transition-colors ${
                  selectedTier === t.id
                    ? 'bg-amber-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-slate-800">
            Available Study Materials ({filteredResources.length})
          </h3>
          {(selectedSubject !== 'All' || selectedCategory !== 'All' || selectedTier !== 'All' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedSubject('All');
                setSelectedCategory('All');
                setSelectedTier('All');
                setSearchQuery('');
              }}
              className="text-xs text-blue-600 font-semibold hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        {filteredResources.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
            <h4 className="text-base font-bold text-slate-700">No resources match your filter</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Try adjusting your search keywords or switching subject categories.
            </p>
            <button
              onClick={() => {
                setSelectedSubject('All');
                setSelectedCategory('All');
                setSelectedTier('All');
                setSearchQuery('');
              }}
              className="mt-2 px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-xl"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((res) => (
              <ResourceCard
                key={res.id}
                resource={res}
                onOpen={onOpenResource}
                onUpgradePlan={onUpgradePlan}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

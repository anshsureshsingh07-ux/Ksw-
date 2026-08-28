import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useBrainrot } from '../context/BrainrotContext';
import {
  GraduationCap,
  Youtube,
  BookOpen,
  Languages,
  Compass,
  Lightbulb,
  Award,
  Crown,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Play,
  Users,
  Star,
  FileText,
  ShieldCheck,
  Zap,
  Skull,
  Flame,
  Coffee,
} from 'lucide-react';
import { TESTIMONIALS, INITIAL_RESOURCES, INITIAL_YOUTUBE_VIDEOS } from '../data/initialData';
import { StudyResource, YouTubeVideo } from '../types';

interface HomePageProps {
  onNavigate: (page: string, params?: any) => void;
  onOpenResource: (resource: StudyResource) => void;
  onOpenVideo: (video: YouTubeVideo) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenResource,
  onOpenVideo,
}) => {
  const { settings, user } = useAuth();
  const { isBrainrot, isExam, openChaiBreakModal, openPartnerModal } = useBrainrot();

  const featuredResources = INITIAL_RESOURCES.slice(0, 3);
  const featuredVideos = INITIAL_YOUTUBE_VIDEOS.slice(0, 3);

  return (
    <div id="home-page-container" className="space-y-16 sm:space-y-24 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 sm:pt-20 pb-16 bg-gradient-to-b from-blue-50/70 via-slate-50 to-white border-b border-slate-200/70">
        {/* Subtle decorative background circles */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            {/* Milestone Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{settings.channelSubscriberCount || '10K+ Learners & Growing 🚀'}</span>
              <span className="text-slate-500">•</span>
              <span className="text-amber-400 font-bold">@KRISHNASTUDYWALLAH</span>
            </div>

            {/* Main Brand Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-950 leading-[1.08]">
              {isBrainrot ? 'AA GAYA PADHNE? 👀' : 'KRISHNA STUDY WALLAH'}
            </h1>

            {/* Tagline */}
            <p className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-600 bg-clip-text text-transparent tracking-tight">
              {isBrainrot
                ? 'YouTube pe 3 ghante scroll karke ab website pe padhne aaye ho? Respect. 😭'
                : 'Learn. Revise. Improve. Repeat.'}
            </p>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              {isBrainrot
                ? 'Phone side me rakh, notebook khol aur jo concept 3 mahine se chhod rakha tha usse complete kar. Warna exam me ceiling fan ginte reh jaoge. 💀'
                : 'Your digital study companion for smarter learning, revision and academic growth. Handwritten topper notes, high-yield formula sheets, interactive quizzes, and verified exam masteries.'}
            </p>

            {/* 3 Prominent Hero Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-lg mx-auto">
              <a
                id="hero-watch-youtube-btn"
                href={settings.officialChannelUrl || 'https://youtube.com/@KRISHNASTUDYWALLAH'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
              >
                <Youtube className="w-5 h-5 fill-white" />
                <span>{isBrainrot ? 'PEHLE VIDEO DEKH LE 📺' : 'WATCH ON YOUTUBE'}</span>
              </a>

              <button
                id="hero-explore-hub-btn"
                onClick={() => onNavigate('study-hub')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
              >
                <BookOpen className="w-5 h-5" />
                <span>{isBrainrot ? 'CHAL PADH BHAI 📚' : 'EXPLORE STUDY HUB'}</span>
              </button>

              <button
                id="hero-join-ksw-btn"
                onClick={() => onNavigate('membership')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
              >
                <Crown className="w-5 h-5" />
                <span>{isBrainrot ? 'KITNA PADHNA HAI? 💀' : 'JOIN KSW'}</span>
              </button>
            </div>

            {/* Key feature pills */}
            <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto text-xs text-slate-700 font-medium">
              <div className="flex items-center justify-center gap-2 p-2.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Handwritten Notes</span>
              </div>
              <div className="flex items-center justify-center gap-2 p-2.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <span>Repeated Board Qs</span>
              </div>
              <div className="flex items-center justify-center gap-2 p-2.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                <span>Daily Spoken English</span>
              </div>
              <div className="flex items-center justify-center gap-2 p-2.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                <span>Verified Manual UPI</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 10K MILESTONE SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-400/30">
                <Sparkles className="w-3.5 h-3.5" /> Channel Milestone
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                10K+ Learners & Growing 🚀
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                What began as a simple YouTube channel to make science and maths intuitive has grown into a vibrant family of over 10,000 students across India. Join our study revolution!
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" /> 100% Exam-Oriented
                </span>
                <span className="flex items-center gap-1.5 text-blue-400">
                  <CheckCircle2 className="w-4 h-4" /> Topper Formats
                </span>
                <span className="flex items-center gap-1.5 text-amber-400">
                  <CheckCircle2 className="w-4 h-4" /> Affordable Access
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 justify-center">
              <a
                id="milestone-youtube-subscribe"
                href={settings.officialChannelUrl || 'https://youtube.com/@KRISHNASTUDYWALLAH'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-lg transition-colors"
              >
                <Youtube className="w-5 h-5 fill-white" />
                <span>Subscribe on YouTube</span>
              </a>
              <button
                onClick={() => onNavigate('membership')}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-sm border border-slate-700 transition-colors"
              >
                <Crown className="w-4 h-4" />
                <span>Join KSW Membership (from ₹29)</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LATEST YOUTUBE VIDEOS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-red-600 flex items-center gap-1.5">
              <Youtube className="w-4 h-4 fill-current" /> YouTube Vault
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              Latest & Popular Video Lessons
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Concept clarity, one-shots, and short tricks straight from Krishna Sir.
            </p>
          </div>
          <button
            onClick={() => onNavigate('youtube')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline"
          >
            <span>View All Videos</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredVideos.map((vid) => (
            <div
              key={vid.id}
              onClick={() => onOpenVideo(vid)}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all overflow-hidden cursor-pointer group flex flex-col justify-between"
            >
              <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                <img
                  src={vid.thumbnailUrl}
                  alt={vid.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-white ml-0.5" />
                  </div>
                </div>
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-white text-[11px] font-mono font-medium">
                  {vid.duration}
                </span>
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold">
                  {vid.category}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                    {vid.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{vid.description}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                  <span>{vid.views}</span>
                  <span className="text-blue-600 font-semibold flex items-center gap-1">
                    Watch Now <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. STUDY HUB TEASER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-950 rounded-3xl p-8 sm:p-12 text-white shadow-xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold border border-blue-400/30">
                <BookOpen className="w-3.5 h-3.5" /> Resource Vault
              </div>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
                Study Hub: Notes, Formula Sheets & Board Prep
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Comprehensive chapter-wise materials for Science, Mathematics, Social Science, and English. Clear your concepts with color-coded handwritten notes, high-yield repeated board questions, and model answer scripts.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['Science Notes', 'Maths Formulae', 'SST Timelines & Maps', 'English Formats', 'Sample Tests'].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-lg bg-white/10 text-xs font-medium text-slate-200">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="w-full lg:w-auto">
              <button
                onClick={() => onNavigate('study-hub')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-bold text-sm shadow-lg transition-all"
              >
                <span>Explore Full Study Hub</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ENGLISH ZONE & KNOWLEDGE HUB & CAREER ZONE (3 PILLARS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Beyond Standard Textbooks
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Specialized Learning Zones
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Build holistic fluency, curious knowledge, and clear career roadmaps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* English Zone */}
          <div
            onClick={() => onNavigate('english-zone')}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-all hover:border-blue-300 cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold mb-4 group-hover:scale-105 transition-transform">
                <Languages className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                English Zone
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Master daily-use spoken English sentences, audio pronunciation drills, mnemonic vocabulary, and grammatical rules with zero hesitation.
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-slate-700 font-medium">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> Daily Use Spoken Sentences
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> Vocabulary with Audio
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> Speaking Scenarios
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-bold text-indigo-600 flex items-center gap-1">
              <span>Open English Zone</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Knowledge Hub */}
          <div
            onClick={() => onNavigate('knowledge-hub')}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-all hover:border-blue-300 cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold mb-4 group-hover:scale-105 transition-transform">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                Knowledge & GK Hub
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Feed your curiosity with fascinating science facts, Indian history milestones, geography wonders, and rapid general knowledge trivia.
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-slate-700 font-medium">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" /> Science & Space Trivia
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" /> History & Ashok Chakra
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" /> Did You Know? Flashcards
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-bold text-amber-600 flex items-center gap-1">
              <span>Explore Knowledge Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Career Zone */}
          <div
            onClick={() => onNavigate('career-zone')}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-all hover:border-blue-300 cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold mb-4 group-hover:scale-105 transition-transform">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                Career Guidance Zone
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Confused about what to choose after Class 10? Explore detailed stream breakdowns (PCM, PCB, Commerce, Arts), emerging AI careers, and skills.
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-slate-700 font-medium">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Class 10 Stream Selection
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Emerging 2026 AI Careers
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> High-Demand Student Skills
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-bold text-emerald-600 flex items-center gap-1">
              <span>View Career Roadmaps</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. MEMBERSHIP PLANS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-600 flex items-center justify-center gap-1.5">
            <Crown className="w-4 h-4" /> KSW Membership Plans
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mt-1">
            Simple, Transparent, Student-Friendly Pricing
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manual QR/UPI payment with direct admin verification. No auto-debit cards needed!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* Plan 1: Basic */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-md transition-all">
            <div>
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                  🟢 KSW BASIC
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-black text-slate-950">₹{settings.planPrices.basic}</span>
                <span className="text-xs text-slate-500 font-medium">/month</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Essential revision pack for focused learners preparing for upcoming exams.
              </p>

              <div className="mt-6 pt-6 border-t border-slate-100 space-y-3 text-xs text-slate-700">
                <div className="flex items-start gap-2.5">
                  <span className="text-sm">✍️</span>
                  <span><strong>Handwritten Notes</strong> for all core chapters</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-sm">📚</span>
                  <span><strong>Important Questions</strong> & formula sheets</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-sm">📄</span>
                  <span><strong>Premium Study Material</strong> & basic tests</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <button
                id="join-basic-btn-home"
                onClick={() => onNavigate('payment-verification', { plan: 'basic' })}
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-xs transition-colors"
              >
                JOIN BASIC
              </button>
            </div>
          </div>

          {/* Plan 2: Pro (MOST POPULAR) */}
          <div className="bg-white rounded-3xl border-2 border-blue-600 p-6 sm:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden transform md:-translate-y-2">
            <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-bl-xl shadow-xs">
              MOST POPULAR ⭐
            </div>

            <div>
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                  🔵 KSW PRO ⭐
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-black text-slate-950">₹{settings.planPrices.pro}</span>
                <span className="text-xs text-slate-500 font-medium">/month</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                The ultimate comprehensive toolkit for scoring 95%+ in board and school exams.
              </p>

              <div className="mt-6 pt-6 border-t border-slate-100 space-y-3 text-xs text-slate-700">
                <div className="flex items-start gap-2.5 font-semibold text-blue-900">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Everything included in BASIC</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-sm">📖</span>
                  <span><strong>Premium Book Reference PDFs</strong> (authorized)</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-sm">📝</span>
                  <span><strong>Premium Question Sets</strong> with step marking</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-sm">🎯</span>
                  <span><strong>Revision Material</strong> & one-shot booklets</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-sm">🧪</span>
                  <span><strong>Premium Interactive Tests</strong> with timer</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <button
                id="join-pro-btn-home"
                onClick={() => onNavigate('payment-verification', { plan: 'pro' })}
                className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
              >
                JOIN PRO
              </button>
            </div>
          </div>

          {/* Plan 3: Elite */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-md transition-all">
            <div>
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800">
                  🟣 KSW ELITE 👑
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-black text-slate-950">₹{settings.planPrices.elite}</span>
                <span className="text-xs text-slate-500 font-medium">/month</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Dedicated doubt guidance and complete unrestricted vault access.
              </p>

              <div className="mt-6 pt-6 border-t border-slate-100 space-y-3 text-xs text-slate-700">
                <div className="flex items-start gap-2.5 font-semibold text-purple-900">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>Everything included in PRO</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-sm">👨🏫</span>
                  <span><strong>Doubt Guidance:</strong> Weekly Telegram group doubt clearing</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-sm">📚</span>
                  <span><strong>Complete Premium Library</strong> (All current & future materials)</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-sm">🎯</span>
                  <span><strong>Personalized Study Routine</strong> & exam mentorship</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-sm">📝</span>
                  <span><strong>Advanced Tier Tests</strong> & topper comparisons</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <button
                id="join-elite-btn-home"
                onClick={() => onNavigate('payment-verification', { plan: 'elite' })}
                className="w-full py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs uppercase tracking-wider shadow-xs transition-colors"
              >
                JOIN ELITE
              </button>
            </div>
          </div>
        </div>

        {/* Clear Tutor Service Notice */}
        <div className="mt-6 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500 text-center max-w-2xl mx-auto">
          <strong>*Doubt Guidance Clarity:</strong> KSW Elite includes prioritized doubt resolution in our private Telegram group and scheduled weekly group Q&A sessions. It is not an unlimited 24/7 one-to-one private tutoring call.
        </div>
      </section>

      {/* 7. STUDENT TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Real Student Experiences
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Loved by 10,000+ Students Across India
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            See how Krishna Study Wallah has helped students transform their board preparation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed italic">
                  "{item.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full ${item.avatarBg} text-white font-bold text-xs flex items-center justify-center`}>
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 leading-tight">{item.name}</h4>
                  <p className="text-[11px] text-slate-400">{item.classOrGrade} • {item.city}</p>
                  <span className="inline-block text-[10px] font-bold text-emerald-600 mt-0.5">
                    {item.achievement}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

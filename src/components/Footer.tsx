import React from 'react';
import { useAuth } from '../context/AuthContext';
import {
  GraduationCap,
  Youtube,
  Send,
  Phone,
  Mail,
  Shield,
  FileText,
  HelpCircle,
  Sparkles,
  Heart,
  BookOpen,
  Award,
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { settings } = useAuth();

  return (
    <footer id="main-footer" className="bg-slate-950 text-slate-400 text-sm border-t border-slate-800">
      {/* Top Banner inside Footer */}
      <div className="border-b border-slate-800/80 bg-slate-900/50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-red-500 flex items-center justify-center text-white shadow-lg shrink-0">
              <Youtube className="w-7 h-7 fill-white" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white tracking-tight">Join Our YouTube Learning Community</h4>
              <p className="text-xs sm:text-sm text-slate-400">
                Subscribe to <strong className="text-amber-400">@KRISHNASTUDYWALLAH</strong> for daily revision one-shots, tricks, and board strategy.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <a
              id="footer-official-youtube-cta"
              href={settings.officialChannelUrl || 'https://youtube.com/@KRISHNASTUDYWALLAH'}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold shadow-md transition-all text-sm group"
            >
              <Youtube className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
              <span>Subscribe on YouTube (10K+ Learners)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center text-white">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="text-base font-bold text-white tracking-tight">
                KRISHNA STUDY WALLAH
              </span>
            </div>
            <p className="text-amber-400 font-medium text-xs tracking-wide uppercase">
              Learn. Revise. Improve. Repeat.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              Your digital study companion for smarter learning, revision, and academic growth. Empowering students with top-tier handwritten notes, formula sheets, interactive quizzes, English mastery, and authentic career guidance.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-900 border border-slate-700 text-slate-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> 10K+ Learners & Growing 🚀
              </span>
            </div>
          </div>

          {/* Academic Portals */}
          <div className="space-y-3">
            <h5 className="text-white text-xs font-bold uppercase tracking-wider">Study Portals</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('study-hub')} className="hover:text-white transition-colors">
                  Study Hub Library
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('english-zone')} className="hover:text-white transition-colors">
                  English Zone
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('knowledge-hub')} className="hover:text-white transition-colors">
                  Knowledge & GK Hub
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('career-zone')} className="hover:text-white transition-colors">
                  Career Guidance
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('quizzes')} className="hover:text-white transition-colors">
                  Interactive Quizzes
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('youtube')} className="hover:text-white transition-colors">
                  YouTube Video Vault
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('qr-editor')} className="hover:text-white text-blue-400 font-semibold transition-colors flex items-center gap-1">
                  <span>QR Photo Editor & Studio</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-blue-600 text-white font-bold">NEW</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Membership & Verification */}
          <div className="space-y-3">
            <h5 className="text-white text-xs font-bold uppercase tracking-wider">Membership & Verification</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('membership')} className="hover:text-white transition-colors text-amber-400 font-medium">
                  KSW Basic (₹29/mo)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('membership')} className="hover:text-white transition-colors text-blue-400 font-medium">
                  KSW Pro ⭐ (₹50/mo)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('membership')} className="hover:text-white transition-colors text-purple-400 font-medium">
                  KSW Elite 👑 (₹150/mo)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('payment-verification')} className="hover:text-white transition-colors">
                  Submit Payment Proof / UTR
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('student-dashboard')} className="hover:text-white transition-colors">
                  Student Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div className="space-y-3">
            <h5 className="text-white text-xs font-bold uppercase tracking-wider">Support & Legal</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  About KSW
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  Contact Support
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('privacy-policy')} className="hover:text-white transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('terms-conditions')} className="hover:text-white transition-colors">
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('membership-refund-policy')} className="hover:text-white transition-colors">
                  Membership & Refund Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Disclaimer */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} KRISHNA STUDY WALLAH. All rights reserved. Made for ambitious learners.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => onNavigate('privacy-policy')} className="hover:text-slate-300">Privacy</button>
            <button onClick={() => onNavigate('terms-conditions')} className="hover:text-slate-300">Terms</button>
            <button onClick={() => onNavigate('membership-refund-policy')} className="hover:text-slate-300">Refunds</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

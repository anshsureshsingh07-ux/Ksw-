import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { BrainrotMode, BrainrotSettings, RoastMessage } from '../types';
import { DEFAULT_BRAINROT_SETTINGS, PRESET_ROASTS } from '../data/brainrotData';
import { Sparkles, Skull, Flame, BookOpen, Coffee, Zap, X, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface StudyActivityStats {
  studyMinutes: number;
  quizzesCompleted: number;
  resourcesDownloaded: number;
  lastActiveTimestamp: number;
}

interface BrainrotContextType {
  mode: BrainrotMode;
  setMode: (mode: BrainrotMode) => void;
  isBrainrot: boolean;
  isLight: boolean;
  isExam: boolean;
  isNormal: boolean;
  roastSettings: BrainrotSettings;
  updateRoastSettings: (settings: Partial<BrainrotSettings>) => void;
  getRandomRoast: (category?: string) => string;
  studyStats: StudyActivityStats;
  recordStudyTime: (minutes: number) => void;
  recordQuizCompleted: (scorePercent: number) => void;
  recordResourceDownload: (resourceTitle: string) => { toastMessage: string };
  studyMeterStatus: {
    status: 'locked_in' | 'distracted' | 'phone_down' | 'book_where';
    label: string;
    color: string;
    emoji: string;
    subtext: string;
  };
  // Chai Break Easter Egg
  isChaiModalOpen: boolean;
  openChaiBreakModal: () => void;
  closeChaiBreakModal: () => void;
  // Relationship Easter Egg
  isPartnerModalOpen: boolean;
  openPartnerModal: () => void;
  closePartnerModal: () => void;
  // Download Toast
  downloadToast: string | null;
  clearDownloadToast: () => void;
}

const BrainrotContext = createContext<BrainrotContextType | undefined>(undefined);

export const BrainrotProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<BrainrotMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ksw_brainrot_mode');
      if (saved === 'brainrot' || saved === 'light' || saved === 'exam' || saved === 'normal') {
        return saved;
      }
    }
    return 'normal';
  });

  const [roastSettings, setRoastSettings] = useState<BrainrotSettings>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ksw_brainrot_settings');
      if (saved) {
        try {
          return { ...DEFAULT_BRAINROT_SETTINGS, ...JSON.parse(saved) };
        } catch (e) {
          // ignore
        }
      }
    }
    return DEFAULT_BRAINROT_SETTINGS;
  });

  // Activation Overlay
  const [showActivationAnimation, setShowActivationAnimation] = useState<boolean>(false);
  const [activationText, setActivationText] = useState<{ title: string; subtitle: string }>({
    title: 'BRAINROT MODE ACTIVATED 💀',
    subtitle: 'Padhai toh karni padegi bhai. Theme badalne se marks nahi badhenge.',
  });

  // Modals & Toasts
  const [isChaiModalOpen, setIsChaiModalOpen] = useState(false);
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  // Study Activity Stats (Stored locally for Roast Meter)
  const [studyStats, setStudyStats] = useState<StudyActivityStats>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ksw_study_stats');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {}
      }
    }
    return {
      studyMinutes: 15,
      quizzesCompleted: 1,
      resourcesDownloaded: 0,
      lastActiveTimestamp: Date.now(),
    };
  });

  // Save mode to localStorage
  const setMode = useCallback((newMode: BrainrotMode) => {
    setModeState((prev) => {
      if (prev !== newMode) {
        localStorage.setItem('ksw_brainrot_mode', newMode);
        
        // Trigger activation animation if switching to brainrot/exam
        if (roastSettings.activationAnimation) {
          if (newMode === 'brainrot') {
            setActivationText({
              title: 'BRAINROT MODE ACTIVATED 💀',
              subtitle: 'Padhai toh karni padegi bhai. Theme badalne se marks nahi badhenge.',
            });
            setShowActivationAnimation(true);
          } else if (newMode === 'exam') {
            setActivationText({
              title: 'EXAM MODE ACTIVATED 🔥',
              subtitle: 'Ab mazaak band. Focus kar. Exam aane wala hai.',
            });
            setShowActivationAnimation(true);
          } else if (newMode === 'light') {
            setActivationText({
              title: 'LIGHT BRAINROT ON 🧠',
              subtitle: 'Thoda mazaak, thodi padhai. Balanced grind.',
            });
            setShowActivationAnimation(true);
          }
        }
      }
      return newMode;
    });
  }, [roastSettings.activationAnimation]);

  const updateRoastSettings = (newSettings: Partial<BrainrotSettings>) => {
    setRoastSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      localStorage.setItem('ksw_brainrot_settings', JSON.stringify(updated));
      return updated;
    });
  };

  // Random Roast Picker
  const getRandomRoast = useCallback((category?: string): string => {
    const allRoasts = [...PRESET_ROASTS, ...(roastSettings.customRoasts || [])];
    const filtered = allRoasts.filter((r) => {
      if (roastSettings.disabledCategories?.includes(r.category)) return false;
      if (!category) return true;
      return r.category === category;
    });

    const pool = filtered.length > 0 ? filtered : PRESET_ROASTS;
    const randomIndex = Math.floor(Math.random() * pool.length);
    return pool[randomIndex].text;
  }, [roastSettings]);

  // Record stats
  const recordStudyTime = useCallback((minutes: number) => {
    setStudyStats((prev) => {
      const updated = {
        ...prev,
        studyMinutes: prev.studyMinutes + minutes,
        lastActiveTimestamp: Date.now(),
      };
      localStorage.setItem('ksw_study_stats', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const recordQuizCompleted = useCallback((_scorePercent: number) => {
    setStudyStats((prev) => {
      const updated = {
        ...prev,
        quizzesCompleted: prev.quizzesCompleted + 1,
        lastActiveTimestamp: Date.now(),
      };
      localStorage.setItem('ksw_study_stats', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const recordResourceDownload = useCallback((_resourceTitle: string) => {
    let returnMsg = 'Ab padhna bhi hai. Sirf download karke collection mat bana. 💀';
    setStudyStats((prev) => {
      const newDownloads = prev.resourcesDownloaded + 1;
      if (newDownloads >= 3) {
        returnMsg = 'Bhai PDF collector ban gaya hai kya? 😭 Khola bhi hai ek baar?';
      }
      const updated = {
        ...prev,
        resourcesDownloaded: newDownloads,
        lastActiveTimestamp: Date.now(),
      };
      localStorage.setItem('ksw_study_stats', JSON.stringify(updated));
      return updated;
    });

    setDownloadToast(returnMsg);
    setTimeout(() => {
      setDownloadToast((curr) => (curr === returnMsg ? null : curr));
    }, 5000);

    return { toastMessage: returnMsg };
  }, []);

  // Compute Roast Meter Status
  const studyMeterStatus = (() => {
    const totalPoints = studyStats.studyMinutes * 2 + studyStats.quizzesCompleted * 15;
    if (totalPoints >= 60) {
      return {
        status: 'locked_in' as const,
        label: 'LOCKED IN',
        color: 'emerald',
        emoji: '🟢',
        subtext: 'Bro is actually cooking today! Keep the streak going.',
      };
    } else if (totalPoints >= 25) {
      return {
        status: 'distracted' as const,
        label: 'THODA DISTRACTED',
        color: 'amber',
        emoji: '🟡',
        subtext: 'Speed badha bhai, boards kisi ke liye nahi rukte.',
      };
    } else if (studyStats.studyMinutes >= 5) {
      return {
        status: 'phone_down' as const,
        label: 'PHONE RAKH DE BHAI',
        color: 'orange',
        emoji: '🟠',
        subtext: 'Reels band karo, real syllabus kholo.',
      };
    } else {
      return {
        status: 'book_where' as const,
        label: 'BOOK KAHAN HAI? 💀',
        color: 'rose',
        emoji: '🔴',
        subtext: 'Bhai timer chalu karke phone chala raha hai na?',
      };
    }
  })();

  const isBrainrot = mode === 'brainrot';
  const isLight = mode === 'light';
  const isExam = mode === 'exam';
  const isNormal = mode === 'normal';

  return (
    <BrainrotContext.Provider
      value={{
        mode,
        setMode,
        isBrainrot,
        isLight,
        isExam,
        isNormal,
        roastSettings,
        updateRoastSettings,
        getRandomRoast,
        studyStats,
        recordStudyTime,
        recordQuizCompleted,
        recordResourceDownload,
        studyMeterStatus,
        isChaiModalOpen,
        openChaiBreakModal: () => setIsChaiModalOpen(true),
        closeChaiBreakModal: () => setIsChaiModalOpen(false),
        isPartnerModalOpen,
        openPartnerModal: () => setIsPartnerModalOpen(true),
        closePartnerModal: () => setIsPartnerModalOpen(false),
        downloadToast,
        clearDownloadToast: () => setDownloadToast(null),
      }}
    >
      {children}

      {/* Activation Overlay Modal Animation */}
      {showActivationAnimation && (
        <div
          id="brainrot-activation-modal"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
          onClick={() => setShowActivationAnimation(false)}
        >
          <div
            className="bg-slate-900 border-2 border-amber-400 rounded-3xl p-6 sm:p-8 max-w-md w-full text-center shadow-2xl text-white transform transition-transform animate-scale-up space-y-4 relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-0 right-0 p-4">
              <button
                onClick={() => setShowActivationAnimation(false)}
                className="text-slate-400 hover:text-white p-1 rounded-full bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 animate-bounce">
              {mode === 'brainrot' ? (
                <Skull className="w-9 h-9 text-amber-400" />
              ) : mode === 'exam' ? (
                <Flame className="w-9 h-9 text-rose-400" />
              ) : (
                <Zap className="w-9 h-9 text-blue-400" />
              )}
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-amber-400 uppercase tracking-tight">
              {activationText.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
              "{activationText.subtitle}"
            </p>

            <button
              onClick={() => setShowActivationAnimation(false)}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm tracking-wide shadow-lg transition-all"
            >
              {mode === 'exam' ? 'FOCUS ACTIVATED 🔥' : 'CHAL THEEK HAI 😭📚'}
            </button>
          </div>
        </div>
      )}

      {/* Download Toast Notification */}
      {downloadToast && (
        <div
          id="brainrot-download-toast"
          className="fixed bottom-24 right-4 z-[999] max-w-sm w-full bg-slate-900/95 text-white border-2 border-amber-400/80 p-4 rounded-2xl shadow-2xl backdrop-blur-md flex items-start gap-3 animate-slide-up"
        >
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <h5 className="text-xs font-bold text-amber-300">Krishna Sir Note:</h5>
            <p className="text-xs text-slate-200 mt-0.5 font-medium">{downloadToast}</p>
          </div>
          <button
            onClick={() => setDownloadToast(null)}
            className="text-slate-400 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Chai Break Easter Egg Modal */}
      {isChaiModalOpen && <ChaiBreakModal onClose={() => setIsChaiModalOpen(false)} />}

      {/* Relationship Status "Get a Partner" Easter Egg Modal */}
      {isPartnerModalOpen && <PartnerEasterEggModal onClose={() => setIsPartnerModalOpen(false)} />}
    </BrainrotContext.Provider>
  );
};

export const useBrainrot = () => {
  const context = useContext(BrainrotContext);
  if (!context) {
    throw new Error('useBrainrot must be used within a BrainrotProvider');
  }
  return context;
};

// Subcomponent: Chai Break Modal
const ChaiBreakModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [drink, setDrink] = useState<'none' | 'chai' | 'coffee'>('none');
  const [timerSeconds, setTimerSeconds] = useState(300); // 5 minutes
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => setTimerSeconds((s) => s - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div
      id="chai-break-modal"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 border-2 border-amber-500 rounded-3xl p-6 sm:p-8 max-w-md w-full text-white shadow-2xl space-y-5 relative text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-400">
          <Coffee className="w-8 h-8" />
        </div>

        <div>
          <h3 className="text-2xl font-black text-amber-400">CHAL TANE COFFEE PIWANGE ☕</h3>
          <p className="text-sm text-slate-300 mt-1">Mane chai pasand hai. ☕😭</p>
        </div>

        {drink === 'none' ? (
          <div className="space-y-3">
            <p className="text-xs text-slate-400">Choose your refreshment before timer starts:</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setDrink('chai');
                  setIsTimerRunning(true);
                }}
                className="py-3 px-4 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-sm shadow-md transition-all flex flex-col items-center gap-1"
              >
                <span className="text-xl">☕</span>
                <span>CHAI</span>
              </button>
              <button
                onClick={() => {
                  setDrink('coffee');
                  setIsTimerRunning(true);
                }}
                className="py-3 px-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700 transition-all flex flex-col items-center gap-1"
              >
                <span className="text-xl">🧋</span>
                <span>COFFEE</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700 text-sm">
              {drink === 'chai' ? (
                <p className="text-emerald-400 font-bold">
                  Correct answer. Gujarat approved. 🗿☕
                </p>
              ) : (
                <p className="text-amber-400 font-bold">
                  Hmm... suspicious. 👁️ Coffee peeke topper banoge?
                </p>
              )}
            </div>

            <div className="py-3 bg-slate-950 rounded-2xl border border-slate-800">
              <div className="text-3xl font-mono font-black text-amber-400 tracking-wider">
                {formatTime(timerSeconds)}
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                {timerSeconds === 0
                  ? '5 minute bola tha bhai. Netflix subscription nahi. 😭 Wapas Padh!'
                  : '5-Minute Refreshment Break in Progress'}
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all"
            >
              CHAL WAPAS PADHNE CHALO 📚
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Subcomponent: Partner Easter Egg Modal
const PartnerEasterEggModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <div
      id="partner-easter-egg-modal"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 border-2 border-rose-500 rounded-3xl p-6 sm:p-8 max-w-md w-full text-white shadow-2xl text-center space-y-4 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-500/20 border border-rose-400 flex items-center justify-center text-rose-400 animate-bounce">
          <Skull className="w-9 h-9" />
        </div>

        <h3 className="text-2xl font-black text-rose-400">Shakal dekhi hai apni? 💀</h3>

        <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
          <p className="text-base text-slate-200 font-semibold">
            Pehle boards clear kar le bhai. 😭📚
          </p>
          <p className="text-xs text-slate-400 mt-2">
            95%+ marks aayenge toh sab izzat karenge. Focus on Science & Maths first!
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-400 hover:to-rose-500 text-white font-black text-sm shadow-lg transition-all"
        >
          OK BHAI 😭
        </button>
      </div>
    </div>
  );
};

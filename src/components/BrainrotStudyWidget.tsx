import React, { useState, useEffect } from 'react';
import { useBrainrot } from '../context/BrainrotContext';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Coffee,
  Skull,
  Flame,
  Zap,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Award,
  AlertTriangle,
} from 'lucide-react';

export const BrainrotStudyWidget: React.FC = () => {
  const {
    mode,
    setMode,
    isBrainrot,
    isExam,
    studyMeterStatus,
    studyStats,
    recordStudyTime,
    openChaiBreakModal,
    getRandomRoast,
  } = useBrainrot();

  const [isOpen, setIsOpen] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(25 * 60); // 25 min pomodoro
  const [isRunning, setIsRunning] = useState(false);
  const [idleSeconds, setIdleSeconds] = useState(0);
  const [showIdleWarning, setShowIdleWarning] = useState(false);
  const [sessionCompleted, setSessionCompleted] = useState(false);

  // Timer Tick
  useEffect(() => {
    let interval: any;
    if (isRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setSessionCompleted(true);
            recordStudyTime(25);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, timerSeconds, recordStudyTime]);

  // Idle tracking when paused
  useEffect(() => {
    let idleInterval: any;
    if (!isRunning && timerSeconds < 25 * 60 && timerSeconds > 0) {
      idleInterval = setInterval(() => {
        setIdleSeconds((prev) => {
          if (prev + 1 >= 45 && !showIdleWarning) {
            setShowIdleWarning(true);
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      setIdleSeconds(0);
      setShowIdleWarning(false);
    }
    return () => clearInterval(idleInterval);
  }, [isRunning, timerSeconds, showIdleWarning]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
    setSessionCompleted(false);
    setShowIdleWarning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimerSeconds(25 * 60);
    setSessionCompleted(false);
    setShowIdleWarning(false);
    setIdleSeconds(0);
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Color mapping for Roast Meter
  const meterBadgeClass =
    studyMeterStatus.status === 'locked_in'
      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
      : studyMeterStatus.status === 'distracted'
      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
      : studyMeterStatus.status === 'phone_down'
      ? 'bg-orange-500/20 text-orange-300 border-orange-500/40'
      : 'bg-rose-500/20 text-rose-300 border-rose-500/40';

  return (
    <aside
      id="brainrot-study-widget-container"
      aria-label="Study Tracker and Brainrot Controls"
      className="fixed bottom-4 left-4 z-40 max-w-xs sm:max-w-sm w-full transition-all duration-300"
    >
      {/* Collapsed Pill */}
      {!isOpen ? (
        <div className="flex items-center gap-2 bg-slate-950/90 hover:bg-slate-900 border border-slate-700/80 backdrop-blur-md rounded-2xl p-2 sm:p-2.5 shadow-2xl transition-all">
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 text-left flex-1 min-w-0 px-2 py-1 rounded-xl hover:bg-slate-800/80 transition-colors"
          >
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
              {mode === 'brainrot' ? (
                <Skull className="w-4 h-4" />
              ) : mode === 'exam' ? (
                <Flame className="w-4 h-4 text-rose-400" />
              ) : (
                <Timer className="w-4 h-4" />
              )}
            </div>
            <div className="truncate">
              <div className="text-[11px] font-extrabold text-amber-400 flex items-center gap-1">
                <span>{mode === 'brainrot' ? 'BAITH JA. PADH. 🗿' : mode === 'exam' ? 'EXAM FOCUS ⚡' : 'Study Timer'}</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-300 font-mono">
                  {formatTimer(timerSeconds)}
                </span>
              </div>
              <p className="text-[10px] text-slate-300 truncate">
                {studyMeterStatus.emoji} {studyMeterStatus.label}
              </p>
            </div>
          </button>

          <button
            onClick={openChaiBreakModal}
            className="px-2.5 py-2 rounded-xl bg-amber-600/30 hover:bg-amber-600/50 border border-amber-500/40 text-amber-300 text-[10px] font-bold shrink-0 flex items-center gap-1 transition-colors"
            title="Chai Break Easter Egg"
          >
            <Coffee className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Chai Break</span>
          </button>
        </div>
      ) : (
        /* Expanded Card */
        <div className="bg-slate-950/95 border-2 border-amber-500/60 backdrop-blur-xl rounded-3xl p-4 sm:p-5 shadow-2xl text-white space-y-4 animate-scale-up">
          {/* Top Bar with Close/Collapse & Mode Switch */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400">
                <Skull className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-black text-amber-400 tracking-wide uppercase">
                  {mode === 'brainrot' ? 'BAITH JA. PADH. 🗿' : 'Study & Roast Dashboard'}
                </h4>
                <p className="text-[10px] text-slate-400">Krishna Study Wallah Focus Engine</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Personality Mode Selector Pill */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Personality Mode:
            </label>
            <div className="grid grid-cols-4 gap-1 p-1 bg-slate-900 rounded-xl border border-slate-800 text-[10px] font-bold">
              <button
                onClick={() => setMode('normal')}
                className={`py-1.5 rounded-lg transition-all ${
                  mode === 'normal' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Normal
              </button>
              <button
                onClick={() => setMode('light')}
                className={`py-1.5 rounded-lg transition-all ${
                  mode === 'light' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Light
              </button>
              <button
                onClick={() => setMode('brainrot')}
                className={`py-1.5 rounded-lg transition-all ${
                  mode === 'brainrot' ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Brainrot 💀
              </button>
              <button
                onClick={() => setMode('exam')}
                className={`py-1.5 rounded-lg transition-all ${
                  mode === 'exam' ? 'bg-rose-600 text-white font-black shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Exam 🔥
              </button>
            </div>
          </div>

          {/* Study Timer Section */}
          <div className="bg-slate-900/80 rounded-2xl p-3.5 border border-slate-800 space-y-2.5 text-center">
            <div className="text-[11px] text-slate-400 font-medium">
              {isRunning
                ? mode === 'brainrot'
                  ? 'FOCUSED ON GRIND 🔥'
                  : 'Study Session Active'
                : sessionCompleted
                ? 'W. SESSION COMPLETE 🔥'
                : mode === 'brainrot'
                ? 'CHAL SHURU KAR'
                : 'Ready to study?'}
            </div>

            <div className="text-3xl sm:text-4xl font-black font-mono tracking-wider text-amber-400 drop-shadow">
              {formatTimer(timerSeconds)}
            </div>

            {/* Idle Warning / Roast */}
            {showIdleWarning && isBrainrot && (
              <div className="p-2 rounded-xl bg-rose-500/20 border border-rose-500/40 text-[11px] text-rose-300 font-medium animate-pulse">
                Bhai timer chalu karke phone chala raha hai na? 💀
              </div>
            )}

            {/* Timer Controls */}
            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                onClick={toggleTimer}
                className={`px-4 py-2 rounded-xl text-xs font-black shadow-md flex items-center gap-1.5 transition-all ${
                  isRunning
                    ? 'bg-amber-600 hover:bg-amber-500 text-white'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                }`}
              >
                {isRunning ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>{mode === 'brainrot' ? 'KYA HUA? 😭' : 'Pause'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>{mode === 'brainrot' ? 'CHAL SHURU KAR' : 'Start Focus'}</span>
                  </>
                )}
              </button>

              <button
                onClick={resetTimer}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700"
                title="Reset Timer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={openChaiBreakModal}
                className="px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold flex items-center gap-1"
                title="Chai Break"
              >
                <Coffee className="w-3.5 h-3.5" />
                <span>Chai</span>
              </button>
            </div>
          </div>

          {/* KSW Roast Meter Widget */}
          <div className="bg-slate-900/80 rounded-2xl p-3 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-400">
              <span>YOUR CURRENT STUDY STATUS</span>
              <span className={`px-2 py-0.5 rounded-full border text-[9px] font-bold ${meterBadgeClass}`}>
                {studyMeterStatus.emoji} {studyMeterStatus.label}
              </span>
            </div>
            <p className="text-[11px] text-slate-300 font-medium leading-relaxed">
              "{studyMeterStatus.subtext}"
            </p>
            <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800/80">
              <span>Time Today: {studyStats.studyMinutes}m</span>
              <span>Tests: {studyStats.quizzesCompleted}</span>
              <span>Downloads: {studyStats.resourcesDownloaded}</span>
            </div>
          </div>

          {/* Random Roast Generator Button */}
          {isBrainrot && (
            <button
              onClick={() => {
                const roast = getRandomRoast();
                alert(roast);
              }}
              className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Skull className="w-3.5 h-3.5" />
              <span>Get Random Krishna Roast 💀</span>
            </button>
          )}
        </div>
      )}
    </aside>
  );
};

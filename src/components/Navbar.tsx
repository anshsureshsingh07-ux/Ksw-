import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useBrainrot } from '../context/BrainrotContext';
import {
  BookOpen,
  Youtube,
  Menu,
  X,
  User as UserIcon,
  Crown,
  Bell,
  CheckCircle2,
  Lock,
  LogOut,
  ShieldCheck,
  GraduationCap,
  Sparkles,
  ChevronDown,
  QrCode,
  Skull,
  Flame,
  Zap,
} from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string, params?: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const { user, logout, unreadNotifsCount, settings } = useAuth();
  const { mode, setMode, isBrainrot, isExam } = useBrainrot();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [modeDropdownOpen, setModeDropdownOpen] = useState(false);

  const navItems = [
    { id: 'home', label: isBrainrot ? 'Aaja Bhai 🏠' : 'Home' },
    { id: 'study-hub', label: isBrainrot ? 'Padhai Ka Adda™ 📚' : 'Study Hub' },
    { id: 'english-zone', label: isBrainrot ? 'English Bolna Seekh 🗣️' : 'English Zone' },
    { id: 'knowledge-hub', label: isBrainrot ? 'Gyaan Hub 🧠' : 'Knowledge Hub' },
    { id: 'career-zone', label: isBrainrot ? 'Future Planning 🚀' : 'Career Zone' },
    { id: 'youtube', label: isBrainrot ? 'Pehle Video Dekh Le 📺' : 'YouTube' },
    { id: 'quizzes', label: isBrainrot ? 'Aukaat Check Tests 🗿' : 'Quizzes' },
    { id: 'membership', label: isBrainrot ? 'Kitna Padhna Hai? 💀' : 'Membership', highlight: true },
  ];

  const handleNavClick = (pageId: string) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    setNotifDropdownOpen(false);
  };

  const getMembershipBadge = () => {
    if (!user) return null;
    if (user.role === 'admin') {
      return (
        <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200 flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-rose-600" /> Admin
        </span>
      );
    }
    if (user.membership?.status === 'active') {
      const planColors = {
        basic: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        pro: 'bg-blue-100 text-blue-800 border-blue-200',
        elite: 'bg-purple-100 text-purple-800 border-purple-200',
      };
      const plan = user.membership.plan;
      return (
        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border flex items-center gap-1 ${planColors[plan] || 'bg-blue-100 text-blue-800'}`}>
          <Crown className="w-3 h-3 text-amber-500" /> {plan.toUpperCase()}
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
        Free Student
      </span>
    );
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top micro bar for Milestone & Official Channel */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-medium text-amber-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> {settings.channelSubscriberCount || '10K+ Learners & Growing 🚀'}
            </span>
            <span className="hidden md:inline text-slate-500">•</span>
            <span className="hidden md:inline text-slate-300">
              Primary Channel: <strong className="text-white font-medium">@KRISHNASTUDYWALLAH</strong>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              id="official-youtube-top-link"
              href={settings.officialChannelUrl || 'https://youtube.com/@KRISHNASTUDYWALLAH'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-red-400 hover:text-red-300 font-semibold transition-colors"
            >
              <Youtube className="w-3.5 h-3.5 fill-current" />
              <span>Subscribe on YouTube</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 via-blue-600 to-amber-500 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-200">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">
                KRISHNA STUDY WALLAH
              </span>
              <span className="text-[11px] font-medium text-slate-700 tracking-wide">
                Learn. Revise. Improve. Repeat.
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              if (item.highlight) {
                return (
                  <button
                    key={item.id}
                    id={`nav-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-amber-500 text-white shadow-sm'
                        : 'bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200/80'
                    }`}
                  >
                    <Crown className="w-4 h-4 text-amber-600" />
                    <span>{item.label}</span>
                  </button>
                );
              }
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-blue-600 bg-blue-50/80 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons & User Menu */}
          <div className="flex items-center gap-2">
            {/* Brainrot Mode Toggle Button */}
            <div className="relative">
              <button
                id="brainrot-mode-toggle-btn"
                onClick={() => setModeDropdownOpen(!modeDropdownOpen)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 border shadow-2xs ${
                  mode === 'brainrot'
                    ? 'bg-amber-500 text-slate-950 border-amber-600 animate-pulse'
                    : mode === 'exam'
                    ? 'bg-rose-600 text-white border-rose-700'
                    : mode === 'light'
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                }`}
                title="Toggle Brainrot Personality Mode"
              >
                {mode === 'brainrot' ? (
                  <>
                    <Skull className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Brainrot: ON 💀</span>
                  </>
                ) : mode === 'exam' ? (
                  <>
                    <Flame className="w-3.5 h-3.5 text-white" />
                    <span className="hidden sm:inline">Exam Mode 🔥</span>
                  </>
                ) : mode === 'light' ? (
                  <>
                    <Zap className="w-3.5 h-3.5 text-amber-600" />
                    <span className="hidden sm:inline">Light Brainrot</span>
                  </>
                ) : (
                  <>
                    <Skull className="w-3.5 h-3.5 text-slate-600" />
                    <span className="hidden sm:inline">🧠 Brainrot Mode</span>
                  </>
                )}
                <ChevronDown className="w-3 h-3 opacity-70" />
              </button>

              {/* Mode Dropdown */}
              {modeDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-slate-900 text-white rounded-2xl shadow-2xl border border-slate-800 p-2 z-50 animate-scale-up space-y-1">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                    KSW Personality Mode
                  </div>
                  <button
                    onClick={() => {
                      setMode('normal');
                      setModeDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                      mode === 'normal' ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-800 text-slate-300'
                    }`}
                  >
                    <span>Normal KSW (Professional)</span>
                    {mode === 'normal' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => {
                      setMode('light');
                      setModeDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                      mode === 'light' ? 'bg-amber-600 text-white font-bold' : 'hover:bg-slate-800 text-slate-300'
                    }`}
                  >
                    <span>Light Brainrot (Playful)</span>
                    {mode === 'light' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => {
                      setMode('brainrot');
                      setModeDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                      mode === 'brainrot' ? 'bg-amber-500 text-slate-950 font-black' : 'hover:bg-slate-800 text-amber-300'
                    }`}
                  >
                    <span>🧠 FULL BRAINROT 💀</span>
                    {mode === 'brainrot' && <CheckCircle2 className="w-3.5 h-3.5 text-slate-950" />}
                  </button>
                  <button
                    onClick={() => {
                      setMode('exam');
                      setModeDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                      mode === 'exam' ? 'bg-rose-600 text-white font-bold' : 'hover:bg-slate-800 text-rose-300'
                    }`}
                  >
                    <span>EXAM MODE 🔥</span>
                    {mode === 'exam' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              )}
            </div>

            {/* Prominent Official YouTube Button */}
            <a
              id="prominent-youtube-header-btn"
              href={settings.officialChannelUrl || 'https://youtube.com/@KRISHNASTUDYWALLAH'}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold shadow-xs transition-colors"
            >
              <Youtube className="w-4 h-4 fill-white" />
              <span>KSW Channel</span>
            </a>

            {/* Notification Bell for logged in student */}
            {user && (
              <button
                id="header-notif-btn"
                onClick={() => handleNavClick('student-dashboard')}
                className="relative p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifsCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white animate-pulse" />
                )}
              </button>
            )}

            {/* User State */}
            {user ? (
              <div className="relative">
                <button
                  id="user-profile-menu-btn"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors"
                >
                  {user.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user.name}
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="hidden md:inline max-w-[110px] truncate">{user.name.split(' ')[0]}</span>
                  {getMembershipBadge()}
                  <ChevronDown className="w-3.5 h-3.5 text-slate-600" />
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div
                    id="user-dropdown-card"
                    className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  >
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                      <p className="text-xs text-slate-700 truncate">{user.email}</p>
                    </div>

                    <div className="py-1">
                      {user.role === 'admin' ? (
                        <button
                          id="dropdown-admin-dashboard-btn"
                          onClick={() => handleNavClick('admin-dashboard')}
                          className="w-full text-left px-4 py-2 text-sm text-rose-700 hover:bg-rose-50 font-semibold flex items-center gap-2"
                        >
                          <ShieldCheck className="w-4 h-4 text-rose-600" />
                          <span>Admin Dashboard</span>
                        </button>
                      ) : (
                        <button
                          id="dropdown-student-dashboard-btn"
                          onClick={() => handleNavClick('student-dashboard')}
                          className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                        >
                          <GraduationCap className="w-4 h-4 text-blue-600" />
                          <span>Student Dashboard</span>
                        </button>
                      )}

                      <button
                        id="dropdown-profile-btn"
                        onClick={() => handleNavClick('profile')}
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <UserIcon className="w-4 h-4 text-slate-700" />
                        <span>My Profile</span>
                      </button>

                      <button
                        id="dropdown-payment-proof-btn"
                        onClick={() => handleNavClick('payment-verification')}
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Submit / Verify Payment</span>
                      </button>

                      <button
                        id="dropdown-membership-btn"
                        onClick={() => handleNavClick('membership')}
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <Crown className="w-4 h-4 text-amber-500" />
                        <span>Membership Plans</span>
                      </button>

                      <button
                        id="dropdown-qr-editor-btn"
                        onClick={() => handleNavClick('qr-editor')}
                        className="w-full text-left px-4 py-2 text-sm text-blue-700 hover:bg-blue-50 flex items-center gap-2 font-medium"
                      >
                        <QrCode className="w-4 h-4 text-blue-600" />
                        <span>QR Photo Editor & Studio</span>
                      </button>
                    </div>

                    <div className="border-t border-slate-100 pt-1">
                      <button
                        id="dropdown-logout-btn"
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                          onNavigate('home');
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2 font-medium"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  id="nav-login-btn"
                  onClick={() => handleNavClick('login')}
                  className="px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
                >
                  Log In
                </button>
                <button
                  id="nav-register-btn"
                  onClick={() => handleNavClick('register')}
                  className="px-3.5 py-1.5 text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors"
                >
                  Register Free
                </button>
              </div>
            )}

            {/* Mobile hamburger menu toggle */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-lg">
          {/* Mobile Personality Mode Switcher */}
          <div className="p-3 bg-slate-900 rounded-2xl text-white space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>🧠 KSW Personality Mode</span>
              <span className="text-amber-400 font-extrabold">{mode.toUpperCase()}</span>
            </div>
            <div className="grid grid-cols-4 gap-1 text-[10px] font-bold">
              <button
                onClick={() => setMode('normal')}
                className={`py-1.5 rounded-lg text-center ${
                  mode === 'normal' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                Normal
              </button>
              <button
                onClick={() => setMode('light')}
                className={`py-1.5 rounded-lg text-center ${
                  mode === 'light' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                Light
              </button>
              <button
                onClick={() => setMode('brainrot')}
                className={`py-1.5 rounded-lg text-center ${
                  mode === 'brainrot' ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-800 text-amber-300'
                }`}
              >
                💀 Brainrot
              </button>
              <button
                onClick={() => setMode('exam')}
                className={`py-1.5 rounded-lg text-center ${
                  mode === 'exam' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-rose-300'
                }`}
              >
                🔥 Exam
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2.5 rounded-lg text-left text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'bg-blue-50 text-blue-700 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <a
              href={settings.officialChannelUrl || 'https://youtube.com/@KRISHNASTUDYWALLAH'}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold shadow-xs"
            >
              <Youtube className="w-4 h-4 fill-white" />
              <span>Visit @KRISHNASTUDYWALLAH</span>
            </a>

            {user ? (
              <div className="pt-2 space-y-1.5">
                {user.role === 'admin' && (
                  <button
                    onClick={() => handleNavClick('admin-dashboard')}
                    className="w-full text-left px-3 py-2 text-sm font-semibold text-rose-700 bg-rose-50 rounded-lg flex items-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" /> Admin Dashboard
                  </button>
                )}
                <button
                  onClick={() => handleNavClick('student-dashboard')}
                  className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 bg-slate-50 rounded-lg flex items-center gap-2"
                >
                  <GraduationCap className="w-4 h-4 text-blue-600" /> Student Dashboard
                </button>
                <button
                  onClick={() => handleNavClick('payment-verification')}
                  className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 bg-slate-50 rounded-lg flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Submit / Verify Payment
                </button>
                <button
                  onClick={() => handleNavClick('qr-editor')}
                  className="w-full text-left px-3 py-2 text-sm font-semibold text-blue-700 bg-blue-50 rounded-lg flex items-center gap-2"
                >
                  <QrCode className="w-4 h-4 text-blue-600" /> QR Photo Editor & Studio
                </button>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                    onNavigate('home');
                  }}
                  className="w-full text-left px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-lg flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => handleNavClick('login')}
                  className="w-full py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg text-center"
                >
                  Log In
                </button>
                <button
                  onClick={() => handleNavClick('register')}
                  className="w-full py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg text-center"
                >
                  Register Free
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  X,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  ExternalLink,
  ArrowRight,
  User,
  Mail,
} from 'lucide-react';

interface GoogleAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (role: string) => void;
  actionText?: string;
}

export const GoogleAuthModal: React.FC<GoogleAuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  actionText = 'Sign in with Google',
}) => {
  const { authConfig, loginWithGoogleDirect, loginWithGoogle } = useAuth();
  const [customEmail, setCustomEmail] = useState('');
  const [customName, setCustomName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [showConfigHelp, setShowConfigHelp] = useState(false);

  if (!isOpen) return null;

  const handleCopyCallback = () => {
    if (authConfig.redirectUri) {
      navigator.clipboard.writeText(authConfig.redirectUri);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSelectQuickAccount = async (account: {
    email: string;
    name: string;
    avatarUrl: string;
    badge: string;
  }) => {
    setErrorMsg('');
    setIsLoading(true);
    try {
      const res = await loginWithGoogleDirect({
        email: account.email,
        name: account.name,
        avatarUrl: account.avatarUrl,
      });

      if (res.success && res.user) {
        onSuccess(res.user.role);
        onClose();
      } else {
        setErrorMsg(res.error || 'Failed to sign in with Google account');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCustomGoogleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customEmail) return;

    setErrorMsg('');
    setIsLoading(true);
    try {
      const derivedName = customName.trim() || customEmail.split('@')[0];
      const res = await loginWithGoogleDirect({
        email: customEmail.trim().toLowerCase(),
        name: derivedName,
        avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(derivedName)}`,
      });

      if (res.success && res.user) {
        onSuccess(res.user.role);
        onClose();
      } else {
        setErrorMsg(res.error || 'Failed to sign in');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLiveOAuthPopup = async () => {
    setErrorMsg('');
    setIsLoading(true);
    try {
      const res = await loginWithGoogle();
      if (res.success) {
        onSuccess('student');
        onClose();
      } else if (res.error === 'GOOGLE_CONFIG_NEEDED') {
        setShowConfigHelp(true);
      } else {
        setErrorMsg(res.error || 'Google authentication was cancelled.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 leading-tight">
                {actionText}
              </h3>
              <p className="text-[11px] text-slate-500">
                Krishna Study Wallah Single Sign-On
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-slate-700">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Quick 1-Click Google Profile Test Accounts */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
              <span>Choose Google Account</span>
              <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md font-semibold">
                Instant Access
              </span>
            </div>

            <div className="space-y-2">
              {/* Admin Google Account */}
              <button
                type="button"
                disabled={isLoading}
                onClick={() =>
                  handleSelectQuickAccount({
                    email: 'anshsureshsingh07@gmail.com',
                    name: 'Ansh Suresh Singh',
                    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
                    badge: 'Official KSW Admin',
                  })
                }
                className="w-full p-3 rounded-2xl border border-slate-200 hover:border-blue-500 bg-white hover:bg-blue-50/50 transition-all flex items-center justify-between text-left group shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-xs">
                    AS
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900 group-hover:text-blue-700">
                        Ansh Suresh Singh
                      </span>
                      <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.2 rounded-sm">
                        Admin
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500">
                      anshsureshsingh07@gmail.com
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
              </button>

              {/* Student Google Account */}
              <button
                type="button"
                disabled={isLoading}
                onClick={() =>
                  handleSelectQuickAccount({
                    email: 'rahul.student@gmail.com',
                    name: 'Rahul Sharma',
                    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80',
                    badge: 'Student',
                  })
                }
                className="w-full p-3 rounded-2xl border border-slate-200 hover:border-blue-500 bg-white hover:bg-blue-50/50 transition-all flex items-center justify-between text-left group shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-sm shadow-xs">
                    RS
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900 group-hover:text-blue-700">
                        Rahul Sharma
                      </span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded-sm">
                        Student
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500">
                      rahul.student@gmail.com
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
              </button>
            </div>
          </div>

          {/* Or sign in with your own custom Google email */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Or Use Any Google Account
            </div>

            <form onSubmit={handleCustomGoogleSubmit} className="space-y-3">
              <div>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={customEmail}
                    onChange={(e) => setCustomEmail(e.target.value)}
                    placeholder="yourname@gmail.com"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="Your Display Name (Optional)"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || !customEmail}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs tracking-wider transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>{isLoading ? 'Verifying with Google...' : 'Continue as Google User'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* OAuth Provider Live popup trigger & setup information */}
          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowConfigHelp(!showConfigHelp)}
              className="text-[11px] font-semibold text-blue-600 hover:underline flex items-center gap-1 mx-auto"
            >
              <span>{showConfigHelp ? 'Hide' : 'Show'} Google Cloud OAuth Setup Details</span>
            </button>

            {showConfigHelp && (
              <div className="mt-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2.5 animate-in fade-in">
                <div className="font-bold text-slate-800 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>Google Cloud Console OAuth 2.0 Credentials:</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  To enable live Google OAuth popups with your custom domain or Cloud project, add this authorized redirect URI in Google Cloud Console:
                </p>
                <div className="flex items-center gap-1.5 p-2 rounded-xl bg-white border border-slate-200 font-mono text-[10px] text-slate-700 break-all">
                  <span className="truncate flex-1">{authConfig.redirectUri}</span>
                  <button
                    onClick={handleCopyCallback}
                    className="p-1 rounded-md text-slate-500 hover:text-blue-600 hover:bg-slate-100 transition-colors shrink-0"
                    title="Copy redirect URI"
                  >
                    {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <div className="text-[10px] text-slate-500">
                  Set <code>GOOGLE_CLIENT_ID</code> and <code>GOOGLE_CLIENT_SECRET</code> in environment secrets to use live Google OAuth popups.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

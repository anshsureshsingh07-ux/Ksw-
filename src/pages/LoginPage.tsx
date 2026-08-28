import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useAuth } from '../context/AuthContext';
import { GoogleAuthModal } from '../components/GoogleAuthModal';
import {
  GraduationCap,
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

interface LoginPageProps {
  onNavigate: (page: string, params?: any) => void;
  initialEmail?: string;
  signupSuccess?: boolean;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onNavigate,
  initialEmail = '',
  signupSuccess = false,
}) => {
  const { loginWithGoogle } = useAuth();
  
  // Initialize email with passed prop or fallback from sessionStorage
  const [email, setEmail] = useState(() => {
    if (initialEmail) return initialEmail;
    try {
      return sessionStorage.getItem('ksw_signup_email') || '';
    } catch {
      return '';
    }
  });

  // Track if user came from a successful signup
  const [showSignupSuccess, setShowSignupSuccess] = useState(() => {
    if (signupSuccess) return true;
    try {
      return sessionStorage.getItem('ksw_signup_success') === 'true';
    } catch {
      return false;
    }
  });

  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  useEffect(() => {
    if (initialEmail) {
      setEmail(initialEmail);
    }
    if (signupSuccess) {
      setShowSignupSuccess(true);
    }
    // Clean up one-time session storage flags
    try {
      sessionStorage.removeItem('ksw_signup_success');
    } catch {
      // ignore
    }
  }, [initialEmail, signupSuccess]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMsg(error.message || 'Invalid email or password');
      } else if (data?.session) {
        // Real session exists -> redirect to Home
        onNavigate('home');
      } else {
        setErrorMsg('Please confirm your email address before logging in.');
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'An unexpected error occurred during sign in');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleClick = async () => {
    setErrorMsg('');
    setIsGoogleLoading(true);
    try {
      const res = await loginWithGoogle();
      if (res.success) {
        onNavigate('home');
      } else if (res.error === 'GOOGLE_CONFIG_NEEDED') {
        // Open Google account modal for instant choice or custom sign-in
        setShowGoogleModal(true);
      } else {
        // If popup was blocked or failed, open selector modal
        setShowGoogleModal(true);
      }
    } catch (err) {
      setShowGoogleModal(true);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleGoogleSuccess = (_role: string) => {
    onNavigate('home');
  };

  const handleFillDemo = (type: 'admin' | 'student') => {
    if (type === 'admin') {
      setEmail('anshsureshsingh07@gmail.com');
      setPassword('admin123');
    } else {
      setEmail('rahul.student@gmail.com');
      setPassword('password123');
    }
  };

  return (
    <div id="login-page" className="max-w-md mx-auto px-4 py-12 space-y-6">
      {/* Brand logo & header */}
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold mx-auto shadow-md">
          <GraduationCap className="w-6 h-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
          Welcome Back to KSW
        </h1>
        <p className="text-xs text-slate-500">
          Sign in to access your study library, tests, and active membership.
        </p>
      </div>

      {/* Login Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        {/* Success Message from Sign Up */}
        {showSignupSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-bold text-sm text-emerald-950">
                Account Created Successfully!
              </p>
              <p className="text-emerald-800 text-xs leading-relaxed">
                Your account has been created. Please check your email and verify your address before logging in.
              </p>
            </div>
          </div>
        )}

        {/* Google Authentication Button */}
        <button
          id="google-signin-btn"
          type="button"
          disabled={isGoogleLoading || isLoading}
          onClick={handleGoogleClick}
          className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-3 disabled:opacity-50"
        >
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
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
          <span>{isGoogleLoading ? 'Connecting Google...' : 'Continue with Google'}</span>
        </button>

        {/* Divider */}
        <div className="relative flex items-center justify-center">
          <div className="border-t border-slate-200 w-full" />
          <span className="bg-white px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0">
            or with email
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="login-email-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-700">Password</label>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="login-password-input"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
              />
            </div>
          </div>

          <button
            id="login-submit-btn"
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <span>{isLoading ? 'Signing In...' : 'Sign In with Email'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Error message under form */}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2 mt-3">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </form>

        {/* Demo Fast Login Pills */}
        <div className="pt-4 border-t border-slate-100 space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 text-center">
            Quick Test Credentials:
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleFillDemo('admin')}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold text-center transition-colors"
            >
              👑 Admin Demo
            </button>
            <button
              type="button"
              onClick={() => handleFillDemo('student')}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold text-center transition-colors"
            >
              🎓 Student Demo
            </button>
          </div>
        </div>

        {/* Switch to Register */}
        <div className="text-center pt-2 text-xs text-slate-500">
          Don't have a KSW account yet?{' '}
          <button
            onClick={() => onNavigate('register')}
            className="font-bold text-blue-600 hover:underline"
          >
            Create Free Account
          </button>
        </div>
      </div>

      {/* Google Auth Modal */}
      <GoogleAuthModal
        isOpen={showGoogleModal}
        onClose={() => setShowGoogleModal(false)}
        onSuccess={handleGoogleSuccess}
        actionText="Sign in with Google"
      />
    </div>
  );
};


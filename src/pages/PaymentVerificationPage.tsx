import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  QrCode,
  Copy,
  Check,
  Upload,
  AlertCircle,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Crown,
  FileImage,
  ArrowRight,
} from 'lucide-react';

interface PaymentVerificationPageProps {
  initialPlan?: string;
  onNavigate: (page: string) => void;
}

export const PaymentVerificationPage: React.FC<PaymentVerificationPageProps> = ({
  initialPlan = 'pro',
  onNavigate,
}) => {
  const { user, token, settings, refreshUser } = useAuth();

  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'pro' | 'elite'>(
    (initialPlan as 'basic' | 'pro' | 'elite') || 'pro'
  );
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [transactionId, setTransactionId] = useState('');
  const [screenshotBase64, setScreenshotBase64] = useState<string>('');
  const [screenshotName, setScreenshotName] = useState<string>('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successSubmission, setSuccessSubmission] = useState<boolean>(false);
  const [pendingPayment, setPendingPayment] = useState<any>(null);

  useEffect(() => {
    if (user) {
      if (!name) setName(user.name);
      if (!email) setEmail(user.email);
      if (!phone && user.phone) setPhone(user.phone);
    }
  }, [user]);

  // Check if student has pending verification
  useEffect(() => {
    const checkPending = async () => {
      if (!token) return;
      try {
        const res = await fetch('/api/user/my-payments', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          const pending = data.payments?.find((p: any) => p.status === 'pending');
          if (pending) {
            setPendingPayment(pending);
          }
        }
      } catch (e) {
        console.error('Error fetching payments:', e);
      }
    };
    checkPending();
  }, [token]);

  const copyUpi = () => {
    navigator.clipboard.writeText(settings.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('File size must be under 5MB.');
      return;
    }

    setScreenshotName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setScreenshotBase64(reader.result as string);
      setErrorMsg('');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitProof = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!user && !token) {
      setErrorMsg('Please login or register first so your membership can be linked to your account.');
      return;
    }

    if (!transactionId.trim() || transactionId.trim().length < 8) {
      setErrorMsg('Please enter a valid UPI / UTR 12-digit transaction number.');
      return;
    }

    if (!screenshotBase64) {
      setErrorMsg('Please attach your payment confirmation screenshot.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/payments/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          plan: selectedPlan,
          transactionId: transactionId.trim(),
          screenshotUrl: screenshotBase64,
          phone: phone.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit payment proof');
      }

      setSuccessSubmission(true);
      if (refreshUser) refreshUser();
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const planAmount = settings.planPrices[selectedPlan];

  // UPI intent link for mobile deep link QR
  const upiIntentUrl = `upi://pay?pa=${encodeURIComponent(settings.upiId)}&pn=${encodeURIComponent(settings.upiAccountName)}&am=${planAmount}&cu=INR&tn=${encodeURIComponent(`KSW ${selectedPlan.toUpperCase()} Membership`)}`;

  return (
    <div id="payment-verification-page" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" /> Manual UPI Verification Gateway
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
          Payment Verification & Activation
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Follow the 2-step manual verification process to activate your KSW student membership.
        </p>
      </div>

      {/* Success Banner or Pending Status Banner */}
      {(successSubmission || pendingPayment) && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm animate-in fade-in">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6 animate-spin" />
            </div>
            <div className="space-y-1">
              <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-amber-200 text-amber-900 uppercase">
                Status: Pending Verification ⏳
              </span>
              <h3 className="text-lg font-bold text-amber-950">
                Payment Proof Received — Admin Verification in Progress
              </h3>
              <p className="text-xs sm:text-sm text-amber-800 leading-relaxed pt-1">
                Your payment proof has been successfully submitted to Krishna Study Wallah admin (Ansh Suresh Singh). 
                The admin will manually verify that <strong>₹{pendingPayment?.amount || planAmount}</strong> has credited into the bank account within <strong>24 to 48 hours</strong>. 
                Once confirmed, your account will be immediately upgraded to <strong>KSW {(pendingPayment?.plan || selectedPlan).toUpperCase()}</strong>.
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('student-dashboard')}
              className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs transition-colors"
            >
              View in Student Dashboard
            </button>
            <button
              onClick={() => onNavigate('study-hub')}
              className="px-4 py-2.5 rounded-xl bg-white border border-amber-300 text-amber-900 text-xs font-semibold hover:bg-amber-100 transition-colors"
            >
              Browse Free Study Materials
            </button>
          </div>
        </div>
      )}

      {/* Main Payment Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Step 1: Scan & Pay Details (Left Column) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
              Step 1 of 2
            </span>
            <h3 className="text-xl font-bold text-slate-900 mt-2">
              Scan & Transfer via UPI
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Use Google Pay, PhonePe, Paytm, or BHIM.
            </p>
          </div>

          {/* Plan Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">Selected Membership Plan:</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setSelectedPlan('basic')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  selectedPlan === 'basic'
                    ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 text-emerald-950 font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="text-xs">Basic</div>
                <div className="text-base font-black">₹{settings.planPrices.basic}</div>
              </button>
              <button
                type="button"
                onClick={() => setSelectedPlan('pro')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  selectedPlan === 'pro'
                    ? 'bg-blue-50 border-blue-600 ring-2 ring-blue-500/20 text-blue-950 font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="text-xs">Pro ⭐</div>
                <div className="text-base font-black">₹{settings.planPrices.pro}</div>
              </button>
              <button
                type="button"
                onClick={() => setSelectedPlan('elite')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  selectedPlan === 'elite'
                    ? 'bg-purple-50 border-purple-600 ring-2 ring-purple-500/20 text-purple-950 font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <div className="text-xs">Elite 👑</div>
                <div className="text-base font-black">₹{settings.planPrices.elite}</div>
              </button>
            </div>
          </div>

          {/* Dynamic QR Code Card */}
          <div className="bg-slate-900 rounded-2xl p-5 text-white text-center space-y-4 shadow-md">
            <div className="bg-white p-3 rounded-xl inline-block shadow-inner mx-auto">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                  upiIntentUrl
                )}`}
                alt="KSW UPI QR Code"
                className="w-40 h-40 object-contain mx-auto"
              />
            </div>

            <div>
              <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                Amount to Transfer: ₹{planAmount}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Payee: {settings.upiAccountName}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onNavigate('qr-editor', {
                  initialConfig: {
                    contentType: 'upi',
                    upiAmount: String(planAmount),
                    upiNote: `KSW ${selectedPlan.toUpperCase()} Membership`,
                    badgeText: `₹${planAmount} / Month (${selectedPlan.toUpperCase()} PLAN)`,
                  },
                })
              }
              className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-blue-300 hover:text-white text-xs font-bold border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <QrCode className="w-3.5 h-3.5 text-blue-400" />
              <span>Customize / Download QR Poster in Photo Editor</span>
            </button>
          </div>

          {/* UPI ID Copy Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Official UPI ID:</label>
            <div className="flex items-center gap-2 p-2.5 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="font-mono text-xs font-bold text-slate-900 flex-1 truncate">
                {settings.upiId}
              </span>
              <button
                onClick={copyUpi}
                type="button"
                className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1 transition-colors shrink-0"
              >
                {copiedUpi ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy UPI
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Step 2: Proof Submission Form (Right Column) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
              Step 2 of 2
            </span>
            <h3 className="text-xl font-bold text-slate-900 mt-2">
              Submit Payment Proof (UTR & Screenshot)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Enter the transaction details after completing your transfer in your UPI app.
            </p>
          </div>

          {!user && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>You are currently not logged in. Please sign in so your membership links to your email!</span>
              </div>
              <button
                onClick={() => onNavigate('login')}
                className="font-bold underline text-amber-900 shrink-0"
              >
                Login / Register
              </button>
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmitProof} className="space-y-4">
            {/* Student Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Student Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
              />
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Registered Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 9876543210"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
                />
              </div>
            </div>

            {/* UTR / Transaction ID */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                UPI Reference / UTR Number (12 Digits) *
              </label>
              <input
                id="payment-utr-input"
                type="text"
                required
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                placeholder="e.g. 403819284719 or UPI Ref No."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono font-bold focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50 tracking-wider"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">
                Found in your payment app under "UPI Transaction ID" or "Bank Ref No."
              </span>
            </div>

            {/* Screenshot Upload */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Attach Payment Screenshot *
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-200 border-dashed rounded-2xl hover:border-blue-400 transition-colors bg-slate-50/50">
                <div className="space-y-2 text-center">
                  {screenshotBase64 ? (
                    <div className="space-y-2">
                      <img
                        src={screenshotBase64}
                        alt="Uploaded Proof Preview"
                        className="max-h-36 mx-auto rounded-lg shadow-xs border border-slate-200 object-contain"
                      />
                      <p className="text-xs font-semibold text-emerald-700 flex items-center justify-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {screenshotName || 'Screenshot Selected'}
                      </p>
                      <label
                        htmlFor="file-upload-input"
                        className="cursor-pointer text-xs font-bold text-blue-600 hover:underline inline-block"
                      >
                        Change Image
                      </label>
                    </div>
                  ) : (
                    <>
                      <FileImage className="mx-auto h-10 w-10 text-slate-400" />
                      <div className="flex text-xs text-slate-600 justify-center">
                        <label
                          htmlFor="file-upload-input"
                          className="relative cursor-pointer font-bold text-blue-600 hover:underline"
                        >
                          <span>Upload a payment screenshot</span>
                        </label>
                      </div>
                      <p className="text-[10px] text-slate-400">PNG, JPG, JPEG up to 5MB</p>
                    </>
                  )}
                  <input
                    id="file-upload-input"
                    name="file-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="sr-only"
                  />
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500 space-y-1">
              <strong>⚠️ Verification Security Policy:</strong>
              <p>
                A payment screenshot does not automatically unlock access. The actual source of truth is manual verification: Admin (Ansh Suresh Singh) verifies the money has credited to the bank account before approving.
              </p>
            </div>

            {/* Submit Button */}
            <button
              id="submit-payment-proof-btn"
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Clock className="w-4 h-4 animate-spin" />
                  <span>Submitting Proof...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>I HAVE PAID & SUBMIT PAYMENT PROOF</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

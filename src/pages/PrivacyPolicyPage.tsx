import React from 'react';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div id="privacy-policy-page" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-slate-200 pb-6 space-y-2">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" /> Legal Transparency
        </span>
        <h1 className="text-3xl font-black text-slate-900">Privacy Policy</h1>
        <p className="text-xs text-slate-500">
          Last Updated: February 2026 • Krishna Study Wallah (KSW)
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900">1. Information We Collect</h3>
          <p>
            Krishna Study Wallah collects basic student information to provide educational services and manage access:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li><strong>Account Details:</strong> Full name, email address, WhatsApp/mobile number, class/grade, and chosen academic stream.</li>
            <li><strong>Payment & Verification Data:</strong> UPI reference/UTR transaction numbers and uploaded payment screenshot receipts. We do NOT collect or store your debit card details, credit card numbers, or bank account passwords.</li>
            <li><strong>Platform Usage Data:</strong> Test scores, time spent on drills, and study notes viewed within your active session.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900">2. How We Use Your Information</h3>
          <p>We use your information exclusively to:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Manually verify UPI transactions and grant corresponding membership tiers (Basic, Pro, Elite).</li>
            <li>Send notifications regarding payment status updates, plan activations, and expiry reminders.</li>
            <li>Deliver personalized academic guidance and study materials matching your selected grade.</li>
            <li>Provide student support through our official email: <strong>anshsureshsingh07@gmail.com</strong>.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900">3. Manual UPI Payment Privacy</h3>
          <p>
            When you submit a payment proof screenshot and UTR number, it is stored securely and accessible only by authorized Krishna Study Wallah administrators for the purpose of matching against official bank credit logs. We do not sell or share student financial information with third-party advertisers.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900">4. Data Security & Storage</h3>
          <p>
            We implement industry-standard data safeguards to protect your personal information against unauthorized access, loss, or misuse. Passwords are encrypted, and sessions are verified using secure authentication tokens.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900">5. Student Rights & Account Deletion</h3>
          <p>
            Students may request updates or deletion of their registered profile by contacting us at <strong>anshsureshsingh07@gmail.com</strong>. We will process valid student requests within 48 hours.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900">6. Policy Updates</h3>
          <p>
            Krishna Study Wallah reserves the right to revise this Privacy Policy periodically. Significant changes will be prominently announced via the platform notification bar.
          </p>
        </section>
      </div>
    </div>
  );
};

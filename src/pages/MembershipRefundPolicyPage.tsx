import React from 'react';
import { Crown, AlertCircle, CheckCircle2, Clock, Mail, HelpCircle } from 'lucide-react';

export const MembershipRefundPolicyPage: React.FC = () => {
  return (
    <div id="membership-refund-policy-page" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-slate-200 pb-6 space-y-2">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 inline-flex items-center gap-1.5">
          <Crown className="w-3.5 h-3.5 text-amber-600" /> Membership & Refund Terms
        </span>
        <h1 className="text-3xl font-black text-slate-900">
          Membership Terms & Refund Policy
        </h1>
        <p className="text-xs text-slate-500">
          Official Policy for Krishna Study Wallah (KSW) • Updated February 2026
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed">
        {/* Membership Duration */}
        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-600" />
            <span>1. Membership Billing Cycle & Validity</span>
          </h3>
          <p>
            All paid tiers on Krishna Study Wallah (Basic ₹29, Pro ₹50, Elite ₹150) are valid for a duration of <strong>30 days</strong> from the official moment of admin bank verification and activation. 
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>We do NOT perform automatic card debits. To renew your plan after 30 days, simply complete a new UPI transfer and submit the fresh UTR reference.</li>
            <li>You will receive in-app notification reminders before your membership cycle expires.</li>
          </ul>
        </section>

        {/* Manual Verification Turnaround */}
        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>2. Manual Verification Window (24 – 48 Hours)</span>
          </h3>
          <p>
            Because Krishna Study Wallah uses a student-friendly direct UPI transfer method rather than high-surcharge payment gateway aggregators, all transactions are manually cross-checked with our bank statements by Ansh Suresh Singh / authorized admins:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Standard verification turnaround is between <strong>24 to 48 hours</strong> from submission.</li>
            <li>If your payment has not been verified within 48 hours, please email your UTR and registered email to <strong>anshsureshsingh07@gmail.com</strong> for immediate expedited review.</li>
          </ul>
        </section>

        {/* Refund Policy */}
        <section className="space-y-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <span>3. Refund Eligibility & Rules</span>
          </h3>
          <p>
            Krishna Study Wallah provides instant digital educational content (downloadable handwritten notes, formula cheat-sheets, solution sets). Consequently:
          </p>
          <div className="space-y-2 pl-2">
            <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-950">
              <strong>✅ When Refunds are Granted:</strong>
              <ul className="list-disc pl-5 mt-1 space-y-1 text-xs">
                <li><strong>Duplicate Transactions:</strong> If your bank account was accidentally debited twice for the same plan within a 24-hour window, the duplicate payment will be refunded 100% upon UTR verification.</li>
                <li><strong>Failed Account Activation:</strong> If funds were credited into KSW account but our team is unable to provide membership activation within 7 business days, a full refund will be initiated.</li>
              </ul>
            </div>

            <div className="p-3.5 bg-rose-50 rounded-xl border border-rose-200 text-rose-950">
              <strong>❌ Non-Refundable Cases:</strong>
              <ul className="list-disc pl-5 mt-1 space-y-1 text-xs">
                <li>Once a membership plan has been approved and digital notes/materials have been accessed or downloaded.</li>
                <li>Change of mind after accessing notes, quizzes, or tests.</li>
                <li>Accounts suspended due to unauthorized sharing, piracy, or resale of KSW proprietary study material.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* How to request refund */}
        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Mail className="w-4 h-4 text-blue-600" />
            <span>4. How to Request a Duplicate Refund</span>
          </h3>
          <p>
            To request a refund for a duplicate transfer, please email <strong>anshsureshsingh07@gmail.com</strong> with:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Subject: "Refund Request - [Your 12-Digit UTR Number]"</li>
            <li>Attached bank statement screenshot showing double debit</li>
            <li>Your registered KSW email & WhatsApp mobile number</li>
          </ul>
          <p className="text-slate-600 pt-1">
            Verified refunds are returned directly to the originating UPI ID within 3–5 business days.
          </p>
        </section>
      </div>
    </div>
  );
};

import React from 'react';
import { FileText, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const TermsPage: React.FC = () => {
  return (
    <div id="terms-page" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-slate-200 pb-6 space-y-2">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 inline-flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5" /> Terms of Service
        </span>
        <h1 className="text-3xl font-black text-slate-900">Terms & Conditions</h1>
        <p className="text-xs text-slate-500">
          Last Updated: February 2026 • Krishna Study Wallah (KSW)
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900">1. Acceptance of Terms</h3>
          <p>
            By accessing or creating an account on Krishna Study Wallah (the "Platform"), you agree to abide by these Terms and Conditions and all applicable laws and educational guidelines. If you do not agree with any of these terms, you are prohibited from using the platform.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900">2. Permitted Use of Study Materials</h3>
          <p>
            All study notes, handwritten summaries, practice question sets, video links, and tests provided on Krishna Study Wallah are intended strictly for personal, non-commercial educational study:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>You may view, read, and use materials to prepare for your school and board examinations.</li>
            <li>You may <strong>NOT</strong> resell, redistribute, scrape, re-upload to public repositories, or repackage KSW copyrighted notes for commercial sale.</li>
            <li>Violation of intellectual property rights may result in immediate account termination without refund.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900">3. Manual Payment & Access Verification</h3>
          <p>
            To prevent fraud and maintain student safety:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Submitting a payment proof does <strong>NOT</strong> automatically unlock paid tiers.</li>
            <li>Membership is officially granted only when authorized Krishna Study Wallah administrators verify the actual credit of funds into the designated bank account via the provided 12-digit UTR number.</li>
            <li>Submitting falsified or duplicate screenshots is strictly prohibited and leads to immediate banning.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900">4. KSW Elite Doubt Guidance Scope</h3>
          <p>
            Personal Tutor / Doubt Guidance in KSW Elite encompasses priority doubt clearing in dedicated Telegram student discussion groups and scheduled weekly group Q&A sessions. It does not constitute 24/7 on-demand private audio/video calls.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900">5. Limitation of Liability</h3>
          <p>
            Krishna Study Wallah strives to provide high-accuracy academic notes and solutions. However, materials are provided for supplemental educational guidance. We are not liable for differences in evaluation criteria across varying school or state board examination boards.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900">6. Governing Contact</h3>
          <p>
            For legal inquiries, terms clarification, or copyright reports, please contact Krishna Study Wallah at <strong>anshsureshsingh07@gmail.com</strong>.
          </p>
        </section>
      </div>
    </div>
  );
};

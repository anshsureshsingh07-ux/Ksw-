import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Mail,
  Phone,
  MessageSquare,
  Youtube,
  Send,
  CheckCircle2,
  Clock,
  MapPin,
  HelpCircle,
  ExternalLink,
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { settings } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Payment Verification Query');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    }, 800);
  };

  return (
    <div id="contact-page" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-900 border border-blue-200 inline-flex items-center gap-1.5 shadow-2xs">
          <MessageSquare className="w-3.5 h-3.5 text-blue-600" /> Student Support & Inquiries
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
          Get in Touch with Krishna Study Wallah
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Have a question regarding manual payment verification, study notes, or partnership? We are here to support your learning journey.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info (Left Column) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-6">
            <h3 className="text-lg font-bold text-white">Direct Contact Channels</h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600/30 text-blue-400 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-400 font-medium">Official Admin Email</div>
                  <a
                    href="mailto:anshsureshsingh07@gmail.com"
                    className="text-white font-bold hover:underline"
                  >
                    anshsureshsingh07@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-600/30 text-emerald-400 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-400 font-medium">WhatsApp Student Desk</div>
                  <div className="text-white font-bold">{settings.supportWhatsApp || '+91 98765 43210'}</div>
                  <div className="text-[11px] text-slate-400">Available 10:00 AM – 7:00 PM IST</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-red-600/30 text-red-400 flex items-center justify-center shrink-0">
                  <Youtube className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-400 font-medium">Official YouTube Channel</div>
                  <a
                    href={settings.officialChannelUrl || 'https://youtube.com/@KRISHNASTUDYWALLAH'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 font-bold hover:underline flex items-center gap-1"
                  >
                    <span>@KRISHNASTUDYWALLAH</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-600/30 text-purple-400 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-400 font-medium">Verification Turnaround</div>
                  <div className="text-white font-bold">24 – 48 Hours</div>
                  <div className="text-[11px] text-slate-400">Manual bank checks completed daily</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-xs text-slate-600 space-y-2">
            <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-blue-600" /> Urgent Payment Proof Help?
            </h4>
            <p>
              If your payment verification is past 48 hours, please email your 12-digit UTR and screenshot directly to <strong>anshsureshsingh07@gmail.com</strong> with the subject "URGENT PAYMENT UTR: [Your Number]".
            </p>
          </div>
        </div>

        {/* Contact Form (Right Column) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <h3 className="text-xl font-bold text-slate-900">Send an Inquiry / Message</h3>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="text-base font-bold text-emerald-950">
                Message Sent Successfully!
              </h4>
              <p className="text-xs text-emerald-800 max-w-sm mx-auto">
                Thank you for reaching out. The Krishna Study Wallah team will review your message and respond to your email within 24 to 48 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 text-xs font-bold text-emerald-700 underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Inquiry Topic / Subject *
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50 font-medium"
                >
                  <option value="Payment Verification Query">Payment Verification / UTR Query</option>
                  <option value="Membership Plan Upgrade">Membership Plan Upgrade Question</option>
                  <option value="Study Notes & Resource Question">Study Notes & Resource Question</option>
                  <option value="General Feedback & Suggestion">General Feedback & Suggestion</option>
                  <option value="Collaboration / Mentorship">Collaboration / Mentorship</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Your Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Provide any details, transaction reference numbers, or question description..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden bg-slate-50"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{isSending ? 'Sending Message...' : 'Submit Message'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

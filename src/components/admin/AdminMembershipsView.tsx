import React, { useState } from 'react';
import { SystemSettings } from '../../types';
import {
  Crown,
  CreditCard,
  QrCode,
  Save,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  IndianRupee,
  ShieldCheck,
  AlertCircle,
  Upload,
  X,
  ExternalLink,
} from 'lucide-react';

interface AdminMembershipsViewProps {
  settings: SystemSettings;
  token: string | null;
  onRefresh: () => void;
}

export const AdminMembershipsView: React.FC<AdminMembershipsViewProps> = ({
  settings,
  token,
  onRefresh,
}) => {
  const [localSettings, setLocalSettings] = useState<SystemSettings>(settings);
  const [loading, setLoading] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [activeTab, setActiveTab] = useState<'prices' | 'upi' | 'perks'>('prices');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSavedMsg('');

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(localSettings),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save settings');

      setSavedMsg('Membership pricing and UPI payment settings saved successfully!');
      setTimeout(() => setSavedMsg(''), 4000);
      onRefresh();
    } catch (err: any) {
      alert(err.message || 'Error updating settings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Crown className="w-6 h-6 text-amber-500" />
            Membership Plans, Pricing & UPI QR CMS
          </h2>
          <p className="text-sm text-slate-600">
            Configure Basic (₹29), Pro (₹50), Elite (₹150) tier prices, UPI receiver IDs, and custom QR codes.
          </p>
        </div>
      </div>

      {savedMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          {savedMsg}
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('prices')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition ${
            activeTab === 'prices'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Plan Pricing (₹)
        </button>
        <button
          onClick={() => setActiveTab('upi')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition ${
            activeTab === 'upi'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          UPI & QR Code
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {activeTab === 'prices' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Basic Plan */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-blue-100 text-blue-800 border border-blue-200">
                  BASIC PLAN
                </span>
                <span className="text-xs text-slate-400">Monthly</span>
              </div>
              <p className="text-xs text-slate-500">Foundation pack with chapter notes and science formula sheets.</p>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Price (₹ INR)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-xs font-bold text-slate-400">₹</span>
                  <input
                    type="number"
                    value={localSettings.pricing?.basic ?? 29}
                    onChange={(e) =>
                      setLocalSettings({
                        ...localSettings,
                        pricing: {
                          ...localSettings.pricing,
                          basic: Number(e.target.value),
                          pro: localSettings.pricing?.pro ?? 50,
                          elite: localSettings.pricing?.elite ?? 150,
                        },
                      })
                    }
                    className="w-full pl-7 pr-3 py-2 text-sm font-bold rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 space-y-1">
                <p className="font-bold text-slate-800">Included Privileges:</p>
                <p>• Handwritten Science & Math Notes</p>
                <p>• Printable Formula Cheat-sheets</p>
                <p>• Standard 24h MPA verification</p>
              </div>
            </div>

            {/* Pro Plan */}
            <div className="p-5 rounded-2xl bg-white border-2 border-purple-300 shadow-xs space-y-4 relative">
              <div className="absolute -top-3 right-4 px-2 py-0.5 rounded-full bg-purple-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
                MOST POPULAR
              </div>
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-purple-100 text-purple-800 border border-purple-200">
                  PRO PLAN
                </span>
                <span className="text-xs text-slate-400">Monthly</span>
              </div>
              <p className="text-xs text-slate-500">Toppers choice with Worksheets, Question Bank & Mock Quizzes.</p>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Price (₹ INR)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-xs font-bold text-slate-400">₹</span>
                  <input
                    type="number"
                    value={localSettings.pricing?.pro ?? 50}
                    onChange={(e) =>
                      setLocalSettings({
                        ...localSettings,
                        pricing: {
                          ...localSettings.pricing,
                          basic: localSettings.pricing?.basic ?? 29,
                          pro: Number(e.target.value),
                          elite: localSettings.pricing?.elite ?? 150,
                        },
                      })
                    }
                    className="w-full pl-7 pr-3 py-2 text-sm font-bold rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-purple-50/50 border border-purple-100 text-xs text-slate-600 space-y-1">
                <p className="font-bold text-purple-950">Included Privileges:</p>
                <p>• Everything in Basic</p>
                <p>• Printable Worksheets & Answer Keys</p>
                <p>• Chapter-wise Question Bank & Quizzes</p>
              </div>
            </div>

            {/* Elite Plan */}
            <div className="p-5 rounded-2xl bg-white border border-amber-300 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900 border border-amber-200">
                  ELITE PLAN
                </span>
                <span className="text-xs text-slate-400">Monthly</span>
              </div>
              <p className="text-xs text-slate-500">All-access pass with Priority Support & VIP revision roadmaps.</p>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Price (₹ INR)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-xs font-bold text-slate-400">₹</span>
                  <input
                    type="number"
                    value={localSettings.pricing?.elite ?? 150}
                    onChange={(e) =>
                      setLocalSettings({
                        ...localSettings,
                        pricing: {
                          ...localSettings.pricing,
                          basic: localSettings.pricing?.basic ?? 29,
                          pro: localSettings.pricing?.pro ?? 50,
                          elite: Number(e.target.value),
                        },
                      })
                    }
                    className="w-full pl-7 pr-3 py-2 text-sm font-bold rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50/50 border border-amber-100 text-xs text-slate-600 space-y-1">
                <p className="font-bold text-amber-950">Included Privileges:</p>
                <p>• Everything in Pro & Basic</p>
                <p>• Priority 1-Hour MPA Verification</p>
                <p>• Direct Doubt Clearing & Roadmaps</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'upi' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-blue-600" />
                UPI Receiver Configuration
              </h3>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Official UPI VPA ID *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. krishnastudywallah@okaxis"
                  value={localSettings.upiId || ''}
                  onChange={(e) => setLocalSettings({ ...localSettings, upiId: e.target.value })}
                  className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-300 font-bold"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  Students copy this UPI address or click to pay on mobile.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Account Holder / Merchant Name</label>
                <input
                  type="text"
                  placeholder="e.g. Krishna Study Wallah"
                  value={localSettings.merchantName || 'Krishna Study Wallah'}
                  onChange={(e) => setLocalSettings({ ...localSettings, merchantName: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">QR Code Image Link</label>
                <input
                  type="text"
                  placeholder="https://... or uploaded image URL"
                  value={localSettings.qrCodeUrl || ''}
                  onChange={(e) => setLocalSettings({ ...localSettings, qrCodeUrl: e.target.value })}
                  className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-300"
                />
              </div>
            </div>

            {/* QR Live Preview */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col items-center justify-center text-center space-y-3">
              <h4 className="text-xs font-bold text-slate-800">Student Scan Preview</h4>
              <div className="w-48 h-48 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 p-2 flex items-center justify-center overflow-hidden">
                {localSettings.qrCodeUrl ? (
                  <img
                    src={localSettings.qrCodeUrl}
                    alt="Payment QR"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="text-slate-400 space-y-1">
                    <QrCode className="w-12 h-12 mx-auto" />
                    <p className="text-[10px]">No custom QR image URL set</p>
                  </div>
                )}
              </div>
              <div className="text-xs">
                <p className="font-bold text-slate-900">{localSettings.merchantName || 'Krishna Study Wallah'}</p>
                <p className="font-mono text-slate-500">{localSettings.upiId || 'No UPI ID set'}</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-4 border-t border-slate-200">
          <button
            id="admin-btn-save-memberships-submit"
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Saving Settings...' : 'Save Membership Settings'}
          </button>
        </div>
      </form>
    </div>
  );
};

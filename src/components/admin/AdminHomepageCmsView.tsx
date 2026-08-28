import React, { useState } from 'react';
import { SystemSettings } from '../../types';
import {
  Globe,
  Save,
  CheckCircle2,
  Sparkles,
  Layout,
  Type,
  Link,
  Eye,
  Megaphone,
} from 'lucide-react';

interface AdminHomepageCmsViewProps {
  settings: SystemSettings;
  token: string | null;
  onRefresh: () => void;
}

export const AdminHomepageCmsView: React.FC<AdminHomepageCmsViewProps> = ({
  settings,
  token,
  onRefresh,
}) => {
  const [localSettings, setLocalSettings] = useState<SystemSettings>(settings);
  const [loading, setLoading] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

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

      setSavedMsg('Homepage CMS and Hero copy saved successfully!');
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
            <Globe className="w-6 h-6 text-blue-600" />
            Homepage Content & Hero Banner CMS
          </h2>
          <p className="text-sm text-slate-600">
            Control the public landing page hero headlines, subtext, call-to-action buttons, and featured highlights.
          </p>
        </div>
      </div>

      {savedMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          {savedMsg}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Type className="w-4 h-4 text-blue-600" />
            Hero Section Text
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Hero Main Headline *</label>
            <input
              type="text"
              required
              placeholder="e.g. Master Class 10 Board Exams with Krishna Study Wallah"
              value={localSettings.homepage?.heroTitle || 'Master Class 10 Board Exams with Krishna Study Wallah'}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  homepage: { ...localSettings.homepage, heroTitle: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 font-semibold text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Hero Sub-headline / Pitch</label>
            <textarea
              rows={3}
              placeholder="e.g. Comprehensive handwritten notes, chapter worksheets, interactive quizzes, and structured video lectures..."
              value={
                localSettings.homepage?.heroSubtitle ||
                'Comprehensive handwritten notes, chapter worksheets, interactive quizzes, and structured video lectures designed for top scores.'
              }
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  homepage: { ...localSettings.homepage, heroSubtitle: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Primary CTA Button Label</label>
              <input
                type="text"
                placeholder="e.g. Explore Study Material"
                value={localSettings.homepage?.primaryCtaLabel || 'Explore Study Hub'}
                onChange={(e) =>
                  setLocalSettings({
                    ...localSettings,
                    homepage: { ...localSettings.homepage, primaryCtaLabel: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Secondary CTA Button Label</label>
              <input
                type="text"
                placeholder="e.g. View Membership Plans"
                value={localSettings.homepage?.secondaryCtaLabel || 'Join Membership (₹29)'}
                onChange={(e) =>
                  setLocalSettings({
                    ...localSettings,
                    homepage: { ...localSettings.homepage, secondaryCtaLabel: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
              />
            </div>
          </div>
        </div>

        {/* Top Promo Bar on Public Page */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-amber-500" />
            Top Announcement Ribbon
          </h3>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="chk-promo-bar"
              checked={!!localSettings.homepage?.showPromoBar}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  homepage: { ...localSettings.homepage, showPromoBar: e.target.checked },
                })
              }
              className="w-4 h-4 text-blue-600 rounded"
            />
            <label htmlFor="chk-promo-bar" className="text-xs font-bold text-slate-700">
              Display top announcement ribbon across the site
            </label>
          </div>

          {localSettings.homepage?.showPromoBar && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Ribbon Text</label>
              <input
                type="text"
                placeholder="e.g. 🚀 Term 1 Full Chemistry & Physics Handwritten Notes are LIVE!"
                value={localSettings.homepage?.promoBarText || ''}
                onChange={(e) =>
                  setLocalSettings({
                    ...localSettings,
                    homepage: { ...localSettings.homepage, promoBarText: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
              />
            </div>
          )}
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-200">
          <button
            id="admin-btn-save-homepage-submit"
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Saving Changes...' : 'Save Homepage Copy'}
          </button>
        </div>
      </form>
    </div>
  );
};

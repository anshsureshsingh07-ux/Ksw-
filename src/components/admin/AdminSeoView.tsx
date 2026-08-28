import React, { useState } from 'react';
import { SystemSettings } from '../../types';
import {
  Search,
  Save,
  CheckCircle2,
  Globe,
  Tag,
  Share2,
} from 'lucide-react';

interface AdminSeoViewProps {
  settings: SystemSettings;
  token: string | null;
  onRefresh: () => void;
}

export const AdminSeoView: React.FC<AdminSeoViewProps> = ({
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
      if (!res.ok) throw new Error(data.error || 'Failed to save SEO settings');

      setSavedMsg('SEO, OpenGraph, and Meta tags updated successfully!');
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Search className="w-6 h-6 text-blue-600" />
            Search Engine Optimization (SEO) & Social Meta
          </h2>
          <p className="text-sm text-slate-600">
            Configure Google search titles, meta descriptions, ranking keywords, and OpenGraph social sharing previews.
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
            <Globe className="w-4 h-4 text-blue-600" />
            Meta Tags Configuration
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Page Title Tag (&lt;title&gt;) *</label>
            <input
              type="text"
              required
              placeholder="e.g. Krishna Study Wallah | Class 10 Notes, Worksheets & Video Lectures"
              value={
                localSettings.seo?.metaTitle ||
                'Krishna Study Wallah - Class 10 Handwritten Notes, Worksheets & Lectures'
              }
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  seo: { ...localSettings.seo, metaTitle: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Meta Description *</label>
            <textarea
              rows={3}
              placeholder="e.g. Score 95%+ in Class 10 CBSE Board Exams with high-yield handwritten notes..."
              value={
                localSettings.seo?.metaDescription ||
                'Score 95%+ in Class 10 CBSE Board Exams with high-yield handwritten notes, printable worksheets, and video lectures from Krishna Study Wallah.'
              }
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  seo: { ...localSettings.seo, metaDescription: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">SEO Keywords (Comma Separated)</label>
            <input
              type="text"
              placeholder="Class 10 science notes, class 10 math worksheets, CBSE board revision, Krishna Study Wallah"
              value={
                localSettings.seo?.metaKeywords ||
                'Class 10 science notes, class 10 math worksheets, CBSE board revision, Krishna Study Wallah'
              }
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  seo: { ...localSettings.seo, metaKeywords: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
            />
          </div>
        </div>

        {/* OpenGraph Social Card Preview */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Share2 className="w-4 h-4 text-purple-600" />
            Social Media Share Preview (WhatsApp / Facebook / Twitter)
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">OG Share Image URL</label>
            <input
              type="text"
              placeholder="https://... image for WhatsApp thumbnail"
              value={localSettings.seo?.ogImageUrl || ''}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  seo: { ...localSettings.seo, ogImageUrl: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 font-mono"
            />
          </div>

          {/* Card Mockup */}
          <div className="max-w-md rounded-xl border border-slate-200 bg-slate-50 overflow-hidden shadow-xs">
            <div className="h-32 bg-slate-800 flex items-center justify-center text-slate-400 text-xs">
              {localSettings.seo?.ogImageUrl ? (
                <img
                  src={localSettings.seo.ogImageUrl}
                  alt="OG Preview"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                'Social Banner Image (1200x630)'
              )}
            </div>
            <div className="p-3">
              <span className="text-[10px] text-slate-400 uppercase font-mono">krishnastudywallah.in</span>
              <h4 className="text-xs font-bold text-slate-900 truncate">
                {localSettings.seo?.metaTitle || 'Krishna Study Wallah'}
              </h4>
              <p className="text-[11px] text-slate-500 line-clamp-2">
                {localSettings.seo?.metaDescription || 'Class 10 Handwritten Notes & Lectures.'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-200">
          <button
            id="admin-btn-save-seo-submit"
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Saving SEO...' : 'Save SEO Configuration'}
          </button>
        </div>
      </form>
    </div>
  );
};

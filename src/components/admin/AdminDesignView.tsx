import React, { useState } from 'react';
import { SystemSettings } from '../../types';
import {
  Palette,
  Save,
  CheckCircle2,
  Image as ImageIcon,
  Type,
  Layout,
} from 'lucide-react';

interface AdminDesignViewProps {
  settings: SystemSettings;
  token: string | null;
  onRefresh: () => void;
}

export const AdminDesignView: React.FC<AdminDesignViewProps> = ({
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
      if (!res.ok) throw new Error(data.error || 'Failed to save design');

      setSavedMsg('Design and branding preferences saved successfully!');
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
            <Palette className="w-6 h-6 text-indigo-600" />
            Website Design & Visual Branding CMS
          </h2>
          <p className="text-sm text-slate-600">
            Customize platform brand name, tagline, logo image, theme accent colors, and footer message.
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
            <Type className="w-4 h-4 text-indigo-600" />
            Brand Identity
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Platform Brand Name</label>
              <input
                type="text"
                value={localSettings.design?.brandName || 'Krishna Study Wallah'}
                onChange={(e) =>
                  setLocalSettings({
                    ...localSettings,
                    design: { ...localSettings.design, brandName: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Brand Tagline</label>
              <input
                type="text"
                value={localSettings.design?.tagline || 'Simplifying Class 10 Board Prep'}
                onChange={(e) =>
                  setLocalSettings({
                    ...localSettings,
                    design: { ...localSettings.design, tagline: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Custom Logo Image URL</label>
            <input
              type="text"
              placeholder="https://... logo url (leave blank to use stylized KSW badge)"
              value={localSettings.design?.logoUrl || ''}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  design: { ...localSettings.design, logoUrl: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-300"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Footer About Message</label>
            <textarea
              rows={2}
              value={
                localSettings.design?.footerText ||
                'Krishna Study Wallah is dedicated to empowering students with high-yield handwritten study resources, worksheets, and video lectures.'
              }
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  design: { ...localSettings.design, footerText: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
            />
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-200">
          <button
            id="admin-btn-save-design-submit"
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Saving Design...' : 'Save Design Settings'}
          </button>
        </div>
      </form>
    </div>
  );
};

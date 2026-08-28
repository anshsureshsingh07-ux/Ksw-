import React, { useState } from 'react';
import { SystemSettings } from '../../types';
import {
  Sparkles,
  Save,
  CheckCircle2,
  Gift,
  Flame,
  Percent,
  Calendar,
} from 'lucide-react';

interface AdminPromotionsViewProps {
  settings: SystemSettings;
  token: string | null;
  onRefresh: () => void;
}

export const AdminPromotionsView: React.FC<AdminPromotionsViewProps> = ({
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
      if (!res.ok) throw new Error(data.error || 'Failed to save festival mode');

      setSavedMsg('Festival promotions & Diwali Free Mode configuration saved!');
      setTimeout(() => setSavedMsg(''), 4000);
      onRefresh();
    } catch (err: any) {
      alert(err.message || 'Error updating settings');
    } finally {
      setLoading(false);
    }
  };

  const diwaliActive = !!localSettings.festivalMode?.diwaliFreeMode;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-500" />
            Festival Offers & Diwali Free Mode Campaign CMS
          </h2>
          <p className="text-sm text-slate-600">
            Launch festival discounts (Ganesh Chaturthi, Navratri) or activate the 100% Free Diwali Learning initiative.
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
        {/* Diwali Free Learning Mode Master Switch */}
        <div
          className={`p-6 rounded-2xl border transition shadow-xs ${
            diwaliActive
              ? 'bg-gradient-to-r from-amber-500/10 via-yellow-500/10 to-orange-500/10 border-amber-300'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div
                className={`p-3 rounded-xl shrink-0 ${
                  diwaliActive ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20' : 'bg-slate-100 text-slate-600'
                }`}
              >
                <Flame className="w-6 h-6 fill-current" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-slate-900">
                    Diwali 100% Free Learning Mode 🪔
                  </h3>
                  {diwaliActive && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-500 text-slate-950">
                      CAMPAIGN LIVE
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  When enabled, all study resources and worksheets become unlocked for every registered student for free during the festival period.
                </p>
              </div>
            </div>

            <button
              type="button"
              id="admin-btn-toggle-diwali"
              onClick={() =>
                setLocalSettings({
                  ...localSettings,
                  festivalMode: {
                    ...localSettings.festivalMode,
                    diwaliFreeMode: !diwaliActive,
                  },
                })
              }
              className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition shadow-xs ${
                diwaliActive
                  ? 'bg-amber-600 hover:bg-amber-700 text-white'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              {diwaliActive ? 'Deactivate Diwali Mode' : 'Activate Diwali Free Mode 🪔'}
            </button>
          </div>
        </div>

        {/* Festival Discount Banner Settings */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Gift className="w-4 h-4 text-amber-500" />
            Festival Offer Campaign Settings
          </h3>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="chk-fest-enabled"
              checked={!!localSettings.festivalMode?.enabled}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  festivalMode: {
                    ...localSettings.festivalMode,
                    enabled: e.target.checked,
                  },
                })
              }
              className="w-4 h-4 text-amber-600 rounded"
            />
            <label htmlFor="chk-fest-enabled" className="text-xs font-bold text-slate-700">
              Enable Festival Offer Banner on public website
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Festival Name</label>
              <input
                type="text"
                placeholder="e.g. Diwali Dhamaka Study Offer"
                value={localSettings.festivalMode?.festivalName || 'Diwali Special'}
                onChange={(e) =>
                  setLocalSettings({
                    ...localSettings,
                    festivalMode: {
                      ...localSettings.festivalMode,
                      festivalName: e.target.value,
                    },
                  })
                }
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Discount % or Offer Text</label>
              <input
                type="text"
                placeholder="e.g. 50% OFF on Elite Plan or Flat ₹20 OFF"
                value={localSettings.festivalMode?.discountPercent ? `${localSettings.festivalMode.discountPercent}% OFF` : '50% OFF'}
                onChange={(e) =>
                  setLocalSettings({
                    ...localSettings,
                    festivalMode: {
                      ...localSettings.festivalMode,
                      discountPercent: parseInt(e.target.value) || 0,
                    },
                  })
                }
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 font-bold text-amber-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Offer Banner Message</label>
            <textarea
              rows={2}
              value={
                localSettings.festivalMode?.bannerMessage ||
                'Celebrate this festive season with complete Class 10 preparation material at special subsidized rates!'
              }
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  festivalMode: {
                    ...localSettings.festivalMode,
                    bannerMessage: e.target.value,
                  },
                })
              }
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
            />
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-200">
          <button
            id="admin-btn-save-promos-submit"
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Saving...' : 'Save Promotion Settings'}
          </button>
        </div>
      </form>
    </div>
  );
};

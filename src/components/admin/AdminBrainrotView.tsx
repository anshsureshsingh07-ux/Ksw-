import React, { useState } from 'react';
import { SystemSettings } from '../../types';
import {
  Flame,
  Save,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Trash2,
  Sliders,
  ShieldCheck,
  Smile,
  Sparkles,
  Info,
  X,
} from 'lucide-react';

interface AdminBrainrotViewProps {
  settings: SystemSettings;
  token: string | null;
  onRefresh: () => void;
}

export const AdminBrainrotView: React.FC<AdminBrainrotViewProps> = ({
  settings,
  token,
  onRefresh,
}) => {
  const [localSettings, setLocalSettings] = useState<SystemSettings>(settings);
  const [newRoast, setNewRoast] = useState('');
  const [loading, setLoading] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  const roasts = localSettings.brainrotMode?.customRoasts || [
    "Bro is studying at 0.5x speed with 100 ping 😭",
    "Formula bhool gaya? Yeh le 2 second ka rizz break 💀",
    "Padhai karle bhai, reel scroll karne se 95% nahi aate 📚🔥",
    "Only Ohio students fail this question fr fr 💀",
    "Bhai ka aura -10,000 ho gaya question galat karke 😭",
  ];

  const handleAddRoast = () => {
    if (!newRoast.trim()) return;
    const updated = [...roasts, newRoast.trim()];
    setLocalSettings({
      ...localSettings,
      brainrotMode: {
        ...localSettings.brainrotMode,
        customRoasts: updated,
      },
    });
    setNewRoast('');
  };

  const handleDeleteRoast = (index: number) => {
    const updated = roasts.filter((_, i) => i !== index);
    setLocalSettings({
      ...localSettings,
      brainrotMode: {
        ...localSettings.brainrotMode,
        customRoasts: updated,
      },
    });
  };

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
      if (!res.ok) throw new Error(data.error || 'Failed to save brainrot settings');

      setSavedMsg('Brainrot Mode settings and roast repository updated!');
      setTimeout(() => setSavedMsg(''), 4000);
      onRefresh();
    } catch (err: any) {
      alert(err.message || 'Error updating settings');
    } finally {
      setLoading(false);
    }
  };

  const isEnabled = !!localSettings.brainrotMode?.enabled;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Flame className="w-6 h-6 text-orange-500" />
            Brainrot Mode & Humor CMS
          </h2>
          <p className="text-sm text-slate-600">
            Configure student study memes, roasts, Gen-Z reactions, intensity levels, and safety guidelines.
          </p>
        </div>
      </div>

      {savedMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          {savedMsg}
        </div>
      )}

      {/* Safety Policy Banner */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1 shadow-xs">
        <div className="flex items-center gap-2 font-bold">
          <ShieldCheck className="w-4 h-4 text-amber-700" />
          Brainrot Content & Safety Directive
        </div>
        <p className="text-amber-800">
          Humor in Brainrot Mode must remain lighthearted, playful, and student-friendly. Roasts must focus solely on study procrastination, exam stress, and internet slang — never targeting sensitive personal traits.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Toggle & Intensity */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Smile className="w-4 h-4 text-orange-500" />
                Brainrot Mode Switch
              </h3>
              <p className="text-xs text-slate-500">Allow students to toggle the Brainrot study humor widget.</p>
            </div>
            <button
              type="button"
              id="admin-btn-toggle-brainrot"
              onClick={() =>
                setLocalSettings({
                  ...localSettings,
                  brainrotMode: {
                    ...localSettings.brainrotMode,
                    enabled: !isEnabled,
                  },
                })
              }
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                isEnabled
                  ? 'bg-orange-500 text-white shadow-xs'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {isEnabled ? 'ACTIVE ON SITE 🔥' : 'DISABLED'}
            </button>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center justify-between">
              <span>Roast Chaos / Intensity Level</span>
              <span className="font-mono text-orange-600 font-black">
                Level {localSettings.brainrotMode?.intensity ?? 3} / 5
              </span>
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={localSettings.brainrotMode?.intensity ?? 3}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  brainrotMode: {
                    ...localSettings.brainrotMode,
                    intensity: Number(e.target.value),
                  },
                })
              }
              className="w-full accent-orange-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1">
              <span>1 - Mild Memes</span>
              <span>3 - Standard Roasts</span>
              <span>5 - Maximum Brainrot 💀</span>
            </div>
          </div>
        </div>

        {/* Roasts Library */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Custom Roasts & Meme Reactions Library</h3>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add new study roast or reaction line (e.g. 'Skibidi revision mode on...')"
              value={newRoast}
              onChange={(e) => setNewRoast(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddRoast();
                }
              }}
              className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300"
            />
            <button
              type="button"
              onClick={handleAddRoast}
              className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
            >
              Add Roast
            </button>
          </div>

          <div className="space-y-2">
            {roasts.map((r, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
              >
                <span className="text-slate-800 font-medium font-sans">💀 {r}</span>
                <button
                  type="button"
                  onClick={() => handleDeleteRoast(idx)}
                  className="p-1 text-slate-400 hover:text-rose-600 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-200">
          <button
            id="admin-btn-save-brainrot-submit"
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shadow-xs disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Saving...' : 'Save Brainrot Settings'}
          </button>
        </div>
      </form>
    </div>
  );
};

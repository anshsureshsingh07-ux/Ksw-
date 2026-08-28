import React, { useState } from 'react';
import { SystemSettings } from '../../types';
import {
  Power,
  Save,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ShieldAlert,
} from 'lucide-react';

interface AdminMaintenanceViewProps {
  settings: SystemSettings;
  token: string | null;
  onRefresh: () => void;
}

export const AdminMaintenanceView: React.FC<AdminMaintenanceViewProps> = ({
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
      if (!res.ok) throw new Error(data.error || 'Failed to save maintenance state');

      setSavedMsg('Maintenance mode configuration saved!');
      setTimeout(() => setSavedMsg(''), 4000);
      onRefresh();
    } catch (err: any) {
      alert(err.message || 'Error updating settings');
    } finally {
      setLoading(false);
    }
  };

  const isEnabled = !!localSettings.maintenanceMode?.enabled;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Power className="w-6 h-6 text-rose-600" />
            Maintenance Mode & Platform Emergency Switch
          </h2>
          <p className="text-sm text-slate-600">
            Pause public student access while performing server upgrades or syllabus updates.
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
        {/* Toggle Card */}
        <div
          className={`p-6 rounded-2xl border transition shadow-xs ${
            isEnabled ? 'bg-rose-50 border-rose-300' : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div
                className={`p-3 rounded-xl shrink-0 ${
                  isEnabled ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600'
                }`}
              >
                <Power className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {isEnabled ? '🔴 Maintenance Mode is Currently ACTIVE' : '🟢 Platform is ONLINE and Accessible'}
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  {isEnabled
                    ? 'Non-admin students visiting the website will see the maintenance splash banner.'
                    : 'All students can browse notes, take quizzes, and submit payments normally.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              id="admin-btn-toggle-maintenance"
              onClick={() =>
                setLocalSettings({
                  ...localSettings,
                  maintenanceMode: {
                    ...localSettings.maintenanceMode,
                    enabled: !isEnabled,
                  },
                })
              }
              className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition shadow-xs ${
                isEnabled
                  ? 'bg-rose-600 hover:bg-rose-700 text-white'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              {isEnabled ? 'Turn OFF Maintenance' : 'Turn ON Maintenance'}
            </button>
          </div>
        </div>

        {/* Maintenance Message Settings */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Maintenance Notice Details</h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Notice Message for Students</label>
            <textarea
              rows={3}
              value={
                localSettings.maintenanceMode?.message ||
                'We are currently upgrading Krishna Study Wallah with new Class 10 Board study materials. We will be back online shortly!'
              }
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  maintenanceMode: {
                    ...localSettings.maintenanceMode,
                    message: e.target.value,
                  },
                })
              }
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Expected Return Time (Optional)</label>
            <input
              type="text"
              placeholder="e.g. Back online by 6:00 PM IST"
              value={localSettings.maintenanceMode?.estimatedBackTime || ''}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  maintenanceMode: {
                    ...localSettings.maintenanceMode,
                    estimatedBackTime: e.target.value,
                  },
                })
              }
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
            />
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-200">
          <button
            id="admin-btn-save-maintenance-submit"
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Saving...' : 'Save Maintenance State'}
          </button>
        </div>
      </form>
    </div>
  );
};

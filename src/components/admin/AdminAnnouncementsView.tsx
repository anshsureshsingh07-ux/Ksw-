import React, { useState } from 'react';
import {
  Megaphone,
  Plus,
  Trash2,
  Edit,
  Save,
  X,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Info,
  Calendar,
} from 'lucide-react';

interface AnnouncementItem {
  id: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'urgent' | 'offer';
  isActive: boolean;
  startDate?: string;
  endDate?: string;
  linkUrl?: string;
}

interface AdminAnnouncementsViewProps {
  announcements: AnnouncementItem[];
  token: string | null;
  onRefresh: () => void;
}

export const AdminAnnouncementsView: React.FC<AdminAnnouncementsViewProps> = ({
  announcements,
  token,
  onRefresh,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<AnnouncementItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [actionMsg, setActionMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState<Partial<AnnouncementItem>>({
    title: '',
    content: '',
    type: 'info',
    isActive: true,
    linkUrl: '',
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      content: '',
      type: 'info',
      isActive: true,
      linkUrl: '',
    });
    setShowModal(true);
  };

  const handleOpenEdit = (item: AnnouncementItem) => {
    setEditingItem(item);
    setFormData({ ...item });
    setShowModal(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      setActionMsg({ type: 'error', text: 'Title and content are required.' });
      return;
    }

    setLoading(true);
    setActionMsg(null);

    try {
      const url = editingItem
        ? `/api/admin/announcements/${editingItem.id}`
        : '/api/admin/announcements';
      const method = editingItem ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save announcement');

      setActionMsg({
        type: 'success',
        text: editingItem ? 'Announcement updated!' : 'Announcement broadcasted!',
      });
      setShowModal(false);
      onRefresh();
    } catch (err: any) {
      setActionMsg({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete announcement "${title}"?`)) return;

    try {
      const res = await fetch(`/api/admin/announcements/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setActionMsg({ type: 'success', text: `Deleted "${title}"` });
        onRefresh();
      }
    } catch (err) {
      setActionMsg({ type: 'error', text: 'Failed to delete' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-amber-500" />
            Global Announcements & Broadcasts CMS
          </h2>
          <p className="text-sm text-slate-600">
            Publish alerts, exam schedule updates, and membership discount notices to all students.
          </p>
        </div>
        <button
          id="admin-btn-add-announcement"
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition shadow-xs"
        >
          <Plus className="w-4 h-4" />
          Broadcast New Announcement
        </button>
      </div>

      {actionMsg && (
        <div
          className={`p-3.5 rounded-xl border flex items-center justify-between text-xs font-medium ${
            actionMsg.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <span>{actionMsg.text}</span>
          <button onClick={() => setActionMsg(null)} className="text-slate-400 hover:text-slate-600">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Announcements List */}
      <div className="space-y-3">
        {announcements.map((item) => {
          const typeBadge =
            item.type === 'urgent'
              ? 'bg-rose-100 text-rose-800 border-rose-300'
              : item.type === 'offer'
              ? 'bg-amber-100 text-amber-800 border-amber-300'
              : item.type === 'warning'
              ? 'bg-orange-100 text-orange-800 border-orange-300'
              : 'bg-blue-100 text-blue-800 border-blue-300';

          return (
            <div
              key={item.id}
              className={`p-5 rounded-2xl bg-white border shadow-xs transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                item.isActive ? 'border-slate-200' : 'border-slate-200 opacity-60 bg-slate-50'
              }`}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase border ${typeBadge}`}>
                    {item.type}
                  </span>
                  <span className="font-bold text-sm text-slate-900">{item.title}</span>
                  {item.isActive ? (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700">
                      LIVE
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600">
                      DRAFT / OFF
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{item.content}</p>
                {item.linkUrl && (
                  <p className="text-[11px] text-blue-600 font-mono truncate">🔗 {item.linkUrl}</p>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0 self-end sm:self-center">
                <button
                  onClick={() => handleOpenEdit(item)}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
                >
                  <Edit className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(item.id, item.title)}
                  className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {editingItem ? 'Edit Announcement' : 'New Broadcast'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. CBSE Class 10 Date Sheet Out! Term 1 Roadmap Live"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category Type</label>
                  <select
                    value={formData.type || 'info'}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="info">Information (Blue)</option>
                    <option value="offer">Special Offer (Gold)</option>
                    <option value="urgent">Urgent Alert (Red)</option>
                    <option value="warning">Important Notice (Orange)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Status</label>
                  <select
                    value={formData.isActive ? 'active' : 'inactive'}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.value === 'active' })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white font-semibold"
                  >
                    <option value="active">Live & Visible</option>
                    <option value="inactive">Draft / Hidden</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Announcement Message *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Type complete announcement message..."
                  value={formData.content || ''}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Optional Action Link URL</label>
                <input
                  type="text"
                  placeholder="https://... or /study-hub"
                  value={formData.linkUrl || ''}
                  onChange={(e) => setFormData({ ...formData, linkUrl: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs disabled:opacity-60"
                >
                  <Save className="w-3.5 h-3.5" />
                  {loading ? 'Saving...' : 'Broadcast'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

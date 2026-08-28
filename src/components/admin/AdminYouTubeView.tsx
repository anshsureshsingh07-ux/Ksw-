import React, { useState } from 'react';
import { YouTubeVideo } from '../../types';
import { extractYouTubeId, getYouTubeThumbnail, fetchYouTubeMeta } from '../../utils/youtube';
import {
  Youtube,
  Plus,
  Search,
  Trash2,
  Edit,
  Eye,
  ExternalLink,
  Save,
  X,
  Play,
  Loader2,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface AdminYouTubeViewProps {
  videos: YouTubeVideo[];
  token: string | null;
  onRefresh: () => void;
}

export const AdminYouTubeView: React.FC<AdminYouTubeViewProps> = ({
  videos,
  token,
  onRefresh,
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [editingVideo, setEditingVideo] = useState<YouTubeVideo | null>(null);
  const [previewVideo, setPreviewVideo] = useState<YouTubeVideo | null>(null);
  const [loading, setLoading] = useState(false);
  const [actionMsg, setActionMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Form
  const [linkInput, setLinkInput] = useState('');
  const [detectedId, setDetectedId] = useState<string | null>(null);
  const [isFetchingMeta, setIsFetchingMeta] = useState(false);
  const [formData, setFormData] = useState<Partial<YouTubeVideo>>({
    youtubeId: '',
    title: '',
    description: '',
    category: 'Latest Videos',
    views: '15K views',
    duration: '22:15',
  });

  const categories = ['all', 'Latest Videos', 'Class 10 Science', 'Class 10 Math', 'Strategy & Tips', 'English Zone', 'Brainrot Fun'];

  const filtered = videos.filter((v) => {
    const matchesSearch =
      v.title.toLowerCase().includes(search.toLowerCase()) ||
      (v.description && v.description.toLowerCase().includes(search.toLowerCase()));
    const matchesCat = selectedCategory === 'all' || v.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleLinkChange = async (url: string) => {
    setLinkInput(url);
    const id = extractYouTubeId(url);
    setDetectedId(id);

    if (id) {
      setFormData((prev) => ({ ...prev, youtubeId: id }));
      setIsFetchingMeta(true);
      try {
        const meta = await fetchYouTubeMeta(id);
        if (meta.title && !formData.title) {
          setFormData((prev) => ({
            ...prev,
            title: meta.title,
            description: meta.authorName ? `Lectures and concepts by ${meta.authorName}` : prev.description,
          }));
        }
      } catch (err) {
        console.warn('Could not auto-fetch meta:', err);
      } finally {
        setIsFetchingMeta(false);
      }
    }
  };

  const handleOpenAdd = () => {
    setEditingVideo(null);
    setLinkInput('');
    setDetectedId(null);
    setFormData({
      youtubeId: '',
      title: '',
      description: 'Comprehensive chapter walkthrough and numerical problem solving.',
      category: 'Latest Videos',
      views: '10K views',
      duration: '20:00',
    });
    setShowModal(true);
  };

  const handleOpenEdit = (v: YouTubeVideo) => {
    setEditingVideo(v);
    setLinkInput(`https://www.youtube.com/watch?v=${v.youtubeId}`);
    setDetectedId(v.youtubeId);
    setFormData({ ...v });
    setShowModal(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.youtubeId || !formData.title) {
      setActionMsg({ type: 'error', text: 'YouTube link/ID and Title are required.' });
      return;
    }

    setLoading(true);
    setActionMsg(null);

    try {
      const url = editingVideo
        ? `/api/admin/youtube/${editingVideo.id}`
        : '/api/admin/youtube';
      const method = editingVideo ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save video');
      }

      setActionMsg({
        type: 'success',
        text: editingVideo ? 'Video details updated!' : 'New YouTube lecture published!',
      });
      setShowModal(false);
      onRefresh();
    } catch (err: any) {
      setActionMsg({ type: 'error', text: err.message || 'Operation failed' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete video "${title}"?`)) return;

    try {
      const res = await fetch(`/api/admin/youtube/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setActionMsg({ type: 'success', text: `Deleted "${title}"` });
        onRefresh();
      }
    } catch (err) {
      setActionMsg({ type: 'error', text: 'Failed to delete video' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Youtube className="w-6 h-6 text-rose-600" />
            YouTube Video Lectures CMS
          </h2>
          <p className="text-sm text-slate-600">
            Publish YouTube videos with auto-thumbnail extraction, categories, and duration tags.
          </p>
        </div>
        <button
          id="admin-btn-add-video"
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow-xs"
        >
          <Plus className="w-4 h-4" />
          Add YouTube Lecture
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

      {/* Filter */}
      <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search YouTube videos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-rose-500/20"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white font-medium text-slate-700"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === 'all' ? 'All Categories' : c}
            </option>
          ))}
        </select>
      </div>

      {/* Videos Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((vid) => {
          const thumb = getYouTubeThumbnail(vid.youtubeId);
          return (
            <div
              key={vid.id}
              className="rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video bg-slate-900 overflow-hidden group">
                  <img
                    src={thumb}
                    alt={vid.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div
                    onClick={() => setPreviewVideo(vid)}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </div>
                  </div>
                  {vid.duration && (
                    <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-white text-[10px] font-mono font-bold">
                      {vid.duration}
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                      {vid.category}
                    </span>
                    <span className="text-[11px] text-slate-400">{vid.views || '10K views'}</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 line-clamp-2 mb-1">{vid.title}</h3>
                  <p className="text-[11px] text-slate-500 line-clamp-2">{vid.description}</p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-1 flex items-center justify-between border-t border-slate-100 mt-2">
                <a
                  href={`https://www.youtube.com/watch?v=${vid.youtubeId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 inline-flex items-center gap-1"
                >
                  <ExternalLink className="w-3 h-3" />
                  YouTube
                </a>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEdit(vid)}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(vid.id, vid.title)}
                    className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {editingVideo ? 'Edit YouTube Lecture' : 'Embed YouTube Lecture'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  YouTube Video Link or ID *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="https://www.youtube.com/watch?v=... or ID"
                    value={linkInput}
                    onChange={(e) => handleLinkChange(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                  />
                  {isFetchingMeta && (
                    <Loader2 className="w-4 h-4 animate-spin text-rose-600 absolute right-3 top-2.5" />
                  )}
                </div>
                {detectedId && (
                  <p className="text-[11px] text-emerald-600 mt-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Detected YouTube ID: <span className="font-mono font-bold">{detectedId}</span>
                  </p>
                )}
              </div>

              {detectedId && (
                <div className="aspect-video w-48 rounded-lg overflow-hidden border border-slate-200 relative bg-slate-900">
                  <img
                    src={getYouTubeThumbnail(detectedId)}
                    alt="Thumbnail Preview"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Video Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Class 10 Science: Chemical Reactions Full One Shot"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={formData.category || 'Latest Videos'}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="Latest Videos">Latest Videos</option>
                    <option value="Class 10 Science">Class 10 Science</option>
                    <option value="Class 10 Math">Class 10 Math</option>
                    <option value="Strategy & Tips">Strategy & Tips</option>
                    <option value="English Zone">English Zone</option>
                    <option value="Brainrot Fun">Brainrot Fun</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Duration Tag</label>
                  <input
                    type="text"
                    placeholder="e.g. 24:10"
                    value={formData.duration || '20:00'}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Display Views</label>
                  <input
                    type="text"
                    placeholder="e.g. 15K views"
                    value={formData.views || '12K views'}
                    onChange={(e) => setFormData({ ...formData, views: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
                  id="admin-btn-save-video-submit"
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs disabled:opacity-60"
                >
                  <Save className="w-3.5 h-3.5" />
                  {loading ? 'Saving...' : 'Save Video'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {previewVideo && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl max-w-3xl w-full p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-white">
              <h3 className="text-sm font-bold truncate pr-4">{previewVideo.title}</h3>
              <button onClick={() => setPreviewVideo(null)} className="text-slate-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${previewVideo.youtubeId}?autoplay=1`}
                title={previewVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

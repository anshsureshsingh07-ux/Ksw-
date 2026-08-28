import React, { useState, useEffect } from 'react';
import { YouTubeVideo } from '../types';
import { useAuth } from '../context/AuthContext';
import { AddYouTubeModal } from '../components/AddYouTubeModal';
import { DeleteConfirmModal } from '../components/DeleteConfirmModal';
import {
  Youtube,
  Play,
  Eye,
  Clock,
  ExternalLink,
  Sparkles,
  Search,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';

interface YouTubePageProps {
  onOpenVideo: (video: YouTubeVideo) => void;
}

export const YouTubePage: React.FC<YouTubePageProps> = ({ onOpenVideo }) => {
  const { settings, user, token } = useAuth();
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [videoToDelete, setVideoToDelete] = useState<YouTubeVideo | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const isAdmin = user?.role === 'admin' || user?.email?.toLowerCase() === 'anshsureshsingh07@gmail.com';

  const fetchVideos = async () => {
    try {
      const res = await fetch('/api/youtube');
      if (res.ok) {
        const data = await res.json();
        setVideos(data.videos || []);
      }
    } catch (e) {
      console.error('Failed to load videos:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleVideoAdded = (newVideo: YouTubeVideo) => {
    setVideos((prev) => [newVideo, ...prev.filter((v) => v.id !== newVideo.id)]);
    showToast(`Video "${newVideo.title}" added successfully!`);
  };

  const handleDeleteClick = (e: React.MouseEvent, video: YouTubeVideo) => {
    e.stopPropagation();
    setVideoToDelete(video);
  };

  const handleConfirmDelete = async () => {
    if (!videoToDelete || !token) return;
    setIsDeleting(true);

    try {
      const res = await fetch(`/api/admin/youtube/${videoToDelete.id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete video');
      }

      setVideos((prev) => prev.filter((v) => v.id !== videoToDelete.id && v.youtubeId !== videoToDelete.youtubeId));
      showToast(`Video "${videoToDelete.title}" deleted.`);
      setVideoToDelete(null);
    } catch (err: any) {
      showToast(err.message || 'Failed to delete video', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  const categories = ['All', 'Latest Videos', 'Popular Videos', 'Shorts'];

  const filteredVideos = videos.filter((v) => {
    const matchesCategory = selectedCategory === 'All' || v.category === selectedCategory;
    const matchesSearch =
      v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (v.description && v.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="youtube-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Toast Notification */}
      {toastMessage && (
        <div
          className={`fixed top-20 right-4 z-50 p-4 rounded-2xl shadow-xl border flex items-center gap-2.5 text-xs font-bold animate-in slide-in-from-top duration-300 ${
            toastMessage.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-rose-50 text-rose-800 border-rose-200'
          }`}
        >
          {toastMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{toastMessage.text}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-red-950 via-slate-900 to-slate-950 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/30 text-red-300 text-xs font-semibold border border-red-500/30">
              <Youtube className="w-4 h-4 fill-red-500" /> Official Channel Hub
            </span>
            {isAdmin && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-bold border border-amber-400/30">
                <ShieldCheck className="w-3.5 h-3.5" /> Admin Control Active
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            Krishna Study Wallah Video Lessons
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Free high-yield video lectures, chapter one-shots, board revision tricks, and shorts on YouTube. Subscribe to stay updated with every new release.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {isAdmin && (
            <button
              id="admin-add-youtube-btn"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs shadow-lg transition-all"
            >
              <Plus className="w-4 h-4 text-red-600" />
              <span>+ Add / Upload Video</span>
            </button>
          )}

          <a
            id="youtube-page-subscribe-btn"
            href={settings.officialChannelUrl || 'https://youtube.com/@KRISHNASTUDYWALLAH'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-lg transition-all shrink-0"
          >
            <Youtube className="w-5 h-5 fill-white" />
            <span>Subscribe @KRISHNASTUDYWALLAH</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Admin Quick Add */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search video titles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-red-500 focus:outline-hidden bg-slate-50"
            />
          </div>

          {isAdmin && (
            <button
              onClick={() => setShowAddModal(true)}
              className="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs border border-red-200 flex items-center gap-1.5 shrink-0 transition-colors"
              title="Add or Upload Video"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Video</span>
            </button>
          )}
        </div>
      </div>

      {/* Video Grid */}
      {filteredVideos.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 mx-auto flex items-center justify-center">
            <Youtube className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900">No YouTube Videos Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              {searchQuery
                ? `No videos matched "${searchQuery}". Try a different keyword.`
                : 'No videos currently added in this category.'}
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition-colors inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add First Video via Link</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              id={`video-card-${video.id}`}
              onClick={() => onOpenVideo(video)}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all overflow-hidden cursor-pointer group flex flex-col justify-between relative"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-white ml-0.5" />
                  </div>
                </div>
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-white text-[11px] font-mono font-medium">
                  {video.duration}
                </span>
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold">
                  {video.category}
                </span>

                {/* Admin Quick Delete Overlay Button */}
                {isAdmin && (
                  <button
                    id={`delete-video-btn-${video.id}`}
                    onClick={(e) => handleDeleteClick(e, video)}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-rose-600/90 hover:bg-rose-700 text-white shadow-md transition-all opacity-80 group-hover:opacity-100 hover:scale-105"
                    title="Delete this YouTube video"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Content */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-red-600 transition-colors line-clamp-2 leading-snug">
                    {video.title}
                  </h4>
                  {video.description && (
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{video.description}</p>
                  )}
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                  <div className="flex items-center gap-2">
                    <span>{video.views}</span>
                    <span>•</span>
                    <span>{video.publishedAt}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {isAdmin && (
                      <button
                        onClick={(e) => handleDeleteClick(e, video)}
                        className="text-rose-600 font-bold hover:underline flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    )}
                    <button className="inline-flex items-center gap-1 text-red-600 font-bold hover:underline">
                      <Play className="w-3 h-3 fill-current" /> Watch
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add YouTube Video Modal */}
      <AddYouTubeModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={handleVideoAdded}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={!!videoToDelete}
        title="Delete YouTube Video"
        itemName={videoToDelete?.title}
        itemSubtitle={`ID: ${videoToDelete?.youtubeId} • Category: ${videoToDelete?.category}`}
        itemImage={videoToDelete?.thumbnailUrl}
        isDeleting={isDeleting}
        onClose={() => setVideoToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};


import React, { useState } from 'react';
import { StudyResource, PlanTier } from '../../types';
import {
  FileText,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit,
  Eye,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Download,
  BookOpen,
  Save,
  X,
  Layers,
} from 'lucide-react';

interface AdminNotesViewProps {
  resources: StudyResource[];
  token: string | null;
  onRefresh: () => void;
}

export const AdminNotesView: React.FC<AdminNotesViewProps> = ({
  resources,
  token,
  onRefresh,
}) => {
  const [search, setSearch] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedTier, setSelectedTier] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [editingResource, setEditingResource] = useState<StudyResource | null>(null);
  const [previewResource, setPreviewResource] = useState<StudyResource | null>(null);
  const [loading, setLoading] = useState(false);
  const [actionMsg, setActionMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<StudyResource>>({
    title: '',
    subject: 'Science',
    category: 'handwritten_notes',
    accessLevel: 'free',
    description: '',
    pagesCount: 10,
    fileSize: '3.5 MB',
    isFeatured: false,
    previewContent: `✨ CHAPTER 1 HIGHLIGHTS:
1. Concept Definition & Key Reactions
2. Important Chemical Formulae
3. Board Exam High-Yield Points`,
    fullContent: `✨ COMPLETE CHAPTER REVISION NOTES
1. DETAILED EXPLANATION & DERIVATIONS:
- Clear step-by-step conceptual walkthroughs
- Color-coded handwritten memory aids
- Complete NCERT line-by-line pointers`,
  });

  const subjects = ['all', 'Science', 'Mathematics', 'Social Science', 'English', 'Hindi', 'General Knowledge'];
  const tiers: { label: string; value: string }[] = [
    { label: 'All Access Levels', value: 'all' },
    { label: 'Free Tier', value: 'free' },
    { label: 'Basic Plan (₹29)', value: 'basic' },
    { label: 'Pro Plan (₹50)', value: 'pro' },
    { label: 'Elite Plan (₹150)', value: 'elite' },
  ];

  const filteredResources = resources.filter((r) => {
    const matchesSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.subject.toLowerCase().includes(search.toLowerCase()) ||
      (r.description && r.description.toLowerCase().includes(search.toLowerCase()));
    const matchesSubject = selectedSubject === 'all' || r.subject === selectedSubject;
    const matchesTier = selectedTier === 'all' || r.accessLevel === selectedTier;
    return matchesSearch && matchesSubject && matchesTier;
  });

  const handleOpenAdd = () => {
    setEditingResource(null);
    setFormData({
      title: '',
      subject: 'Science',
      category: 'handwritten_notes',
      accessLevel: 'basic',
      description: '',
      pagesCount: 12,
      fileSize: '4.2 MB',
      isFeatured: false,
      previewContent: `✨ CHAPTER REVISION SUMMARY:
- Key definitions, formulae & rules
- Topper-verified quick derivation steps`,
      fullContent: `✨ COMPLETE COLOR-CODED HANDWRITTEN NOTES
1. Exhaustive Chapter Breakdown
2. Step-wise Solved NCERT Examples
3. Last 10 Years Repeated Board Exam Pointers`,
    });
    setShowModal(true);
  };

  const handleOpenEdit = (res: StudyResource) => {
    setEditingResource(res);
    setFormData({ ...res });
    setShowModal(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.subject) {
      setActionMsg({ type: 'error', text: 'Title and subject are required.' });
      return;
    }

    setLoading(true);
    setActionMsg(null);

    try {
      const url = editingResource
        ? `/api/admin/resources/${editingResource.id}`
        : '/api/admin/resources';
      const method = editingResource ? 'PUT' : 'POST';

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
        throw new Error(data.error || 'Failed to save resource');
      }

      setActionMsg({
        type: 'success',
        text: editingResource ? 'Resource updated successfully!' : 'New handwritten notes published!',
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
    if (!window.confirm(`Are you sure you want to permanently delete "${title}"?`)) return;

    try {
      const res = await fetch(`/api/admin/resources/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setActionMsg({ type: 'success', text: `Deleted "${title}"` });
        onRefresh();
      }
    } catch (err: any) {
      setActionMsg({ type: 'error', text: 'Failed to delete resource' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-600" />
            Handwritten Notes & Study Material CMS
          </h2>
          <p className="text-sm text-slate-600">
            Publish, edit, and categorize chapter notes, formula sheets, and reference booklets.
          </p>
        </div>
        <button
          id="admin-btn-add-resource"
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-xs"
        >
          <Plus className="w-4 h-4" />
          Publish New Notes
        </button>
      </div>

      {/* Action Notification */}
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

      {/* Search & Filter Bar */}
      <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            id="admin-search-notes"
            type="text"
            placeholder="Search notes by title or keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Subject Filter */}
          <select
            id="admin-filter-subject"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s === 'all' ? 'All Subjects' : s}
              </option>
            ))}
          </select>

          {/* Access Level Filter */}
          <select
            id="admin-filter-tier"
            value={selectedTier}
            onChange={(e) => setSelectedTier(e.target.value)}
            className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            {tiers.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Resource Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredResources.map((res) => {
          const tierColors: Record<string, string> = {
            free: 'bg-emerald-100 text-emerald-800 border-emerald-300',
            basic: 'bg-blue-100 text-blue-800 border-blue-300',
            pro: 'bg-purple-100 text-purple-800 border-purple-300',
            elite: 'bg-amber-100 text-amber-900 border-amber-300',
          };

          return (
            <div
              key={res.id}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                    {res.subject}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase border ${
                      tierColors[res.accessLevel] || 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {res.accessLevel}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 line-clamp-2 mb-1.5">{res.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-2 mb-3">{res.description || 'No description'}</p>

                <div className="flex items-center gap-3 text-[11px] text-slate-500 pb-3 border-b border-slate-100">
                  <span>📄 {res.pagesCount || 10} Pages</span>
                  <span>💾 {res.fileSize || '3.5 MB'}</span>
                  <span>📥 {res.downloadsCount || 0} Downloads</span>
                </div>
              </div>

              {/* Card Actions */}
              <div className="mt-4 pt-2 flex items-center justify-between gap-2">
                <button
                  id={`admin-btn-preview-res-${res.id}`}
                  onClick={() => setPreviewResource(res)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Preview
                </button>

                <div className="flex items-center gap-1">
                  <button
                    id={`admin-btn-edit-res-${res.id}`}
                    onClick={() => handleOpenEdit(res)}
                    className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition"
                    title="Edit Notes"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    id={`admin-btn-del-res-${res.id}`}
                    onClick={() => handleDelete(res.id, res.title)}
                    className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition"
                    title="Delete Notes"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-slate-700">No notes found</h3>
          <p className="text-xs text-slate-500 mt-1">Try adjusting your filters or search keywords.</p>
        </div>
      )}

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {editingResource ? 'Edit Study Material' : 'Publish Handwritten Notes'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Class 10 Science: Chemical Reactions & Equations (Handwritten Notes)"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subject *</label>
                  <select
                    value={formData.subject || 'Science'}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="Science">Science</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Social Science">Social Science</option>
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="General Knowledge">General Knowledge</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Access Level *</label>
                  <select
                    value={formData.accessLevel || 'basic'}
                    onChange={(e) => setFormData({ ...formData, accessLevel: e.target.value as PlanTier })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="free">Free for All</option>
                    <option value="basic">Basic (₹29/mo)</option>
                    <option value="pro">Pro (₹50/mo)</option>
                    <option value="elite">Elite (₹150/mo)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={formData.category || 'handwritten_notes'}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="handwritten_notes">Handwritten Notes</option>
                    <option value="formula_sheets">Formula Sheets</option>
                    <option value="questions">Question Bank</option>
                    <option value="pyq">Previous Year Papers</option>
                    <option value="reference_books">Reference Books</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pages Count</label>
                  <input
                    type="number"
                    value={formData.pagesCount || 10}
                    onChange={(e) => setFormData({ ...formData, pagesCount: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">File Size</label>
                  <input
                    type="text"
                    value={formData.fileSize || '3.5 MB'}
                    onChange={(e) => setFormData({ ...formData, fileSize: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Summary of chapters covered and exam highlights..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Preview Content (Markdown / Text visible to all)
                </label>
                <textarea
                  rows={3}
                  value={formData.previewContent || ''}
                  onChange={(e) => setFormData({ ...formData, previewContent: e.target.value })}
                  className="w-full font-mono text-xs px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Material Content (Markdown / Text unlocked for members)
                </label>
                <textarea
                  rows={5}
                  value={formData.fullContent || ''}
                  onChange={(e) => setFormData({ ...formData, fullContent: e.target.value })}
                  className="w-full font-mono text-xs px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="chk-featured"
                  checked={!!formData.isFeatured}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <label htmlFor="chk-featured" className="text-xs font-semibold text-slate-700">
                  Feature this resource on homepage hero section
                </label>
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
                  id="admin-btn-save-notes-submit"
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-xs disabled:opacity-60"
                >
                  <Save className="w-3.5 h-3.5" />
                  {loading ? 'Saving...' : 'Save & Publish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewResource && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                  {previewResource.subject} • {previewResource.accessLevel}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">{previewResource.title}</h3>
              </div>
              <button onClick={() => setPreviewResource(null)} className="text-slate-400 hover:text-slate-600 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 text-xs text-slate-800 pr-2">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-1">Public Preview:</h4>
                <pre className="whitespace-pre-wrap font-sans text-slate-700">{previewResource.previewContent}</pre>
              </div>

              <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-200">
                <h4 className="font-bold text-blue-950 mb-1">Full Member Content:</h4>
                <pre className="whitespace-pre-wrap font-sans text-slate-800">{previewResource.fullContent}</pre>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setPreviewResource(null)}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

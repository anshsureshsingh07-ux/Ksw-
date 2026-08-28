import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit,
  Eye,
  CheckCircle2,
  ExternalLink,
  Download,
  Save,
  X,
  BookOpen,
} from 'lucide-react';

interface Worksheet {
  id: string;
  title: string;
  subject: string;
  grade: string;
  questionsCount: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  hasAnswerKey: boolean;
  solutionPdfUrl?: string;
  downloadUrl?: string;
  downloadsCount?: number;
  accessLevel: 'free' | 'basic' | 'pro' | 'elite';
  description?: string;
}

interface AdminWorksheetsViewProps {
  worksheets: Worksheet[];
  token: string | null;
  onRefresh: () => void;
}

export const AdminWorksheetsView: React.FC<AdminWorksheetsViewProps> = ({
  worksheets,
  token,
  onRefresh,
}) => {
  const [search, setSearch] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [editingWorksheet, setEditingWorksheet] = useState<Worksheet | null>(null);
  const [loading, setLoading] = useState(false);
  const [actionMsg, setActionMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Worksheet>>({
    title: '',
    subject: 'Science',
    grade: 'Class 10',
    questionsCount: 25,
    difficulty: 'Medium',
    hasAnswerKey: true,
    accessLevel: 'free',
    description: 'Comprehensive practice worksheet covering high-probability numericals and case studies.',
    downloadUrl: '',
    solutionPdfUrl: '',
  });

  const subjects = ['all', 'Science', 'Mathematics', 'Social Science', 'English'];
  const difficulties = ['all', 'Easy', 'Medium', 'Hard'];

  const filtered = worksheets.filter((w) => {
    const matchesSearch =
      w.title.toLowerCase().includes(search.toLowerCase()) ||
      w.subject.toLowerCase().includes(search.toLowerCase()) ||
      w.grade.toLowerCase().includes(search.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || w.subject === selectedSubject;
    const matchesDiff = selectedDifficulty === 'all' || w.difficulty === selectedDifficulty;
    return matchesSearch && matchesSubject && matchesDiff;
  });

  const handleOpenAdd = () => {
    setEditingWorksheet(null);
    setFormData({
      title: '',
      subject: 'Science',
      grade: 'Class 10',
      questionsCount: 20,
      difficulty: 'Medium',
      hasAnswerKey: true,
      accessLevel: 'free',
      description: 'Practice questions with step-by-step answer key.',
      downloadUrl: '',
      solutionPdfUrl: '',
    });
    setShowModal(true);
  };

  const handleOpenEdit = (ws: Worksheet) => {
    setEditingWorksheet(ws);
    setFormData({ ...ws });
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
      const url = editingWorksheet
        ? `/api/admin/worksheets/${editingWorksheet.id}`
        : '/api/admin/worksheets';
      const method = editingWorksheet ? 'PUT' : 'POST';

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
        throw new Error(data.error || 'Failed to save worksheet');
      }

      setActionMsg({
        type: 'success',
        text: editingWorksheet ? 'Worksheet updated!' : 'New worksheet added!',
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
    if (!window.confirm(`Delete worksheet "${title}"?`)) return;

    try {
      const res = await fetch(`/api/admin/worksheets/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setActionMsg({ type: 'success', text: `Deleted "${title}"` });
        onRefresh();
      }
    } catch (err) {
      setActionMsg({ type: 'error', text: 'Failed to delete worksheet' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <FileSpreadsheet className="w-6 h-6 text-emerald-600" />
            Worksheets & Answer Keys CMS
          </h2>
          <p className="text-sm text-slate-600">
            Upload and manage printable practice sheets, chapter-wise problem sets, and solutions.
          </p>
        </div>
        <button
          id="admin-btn-add-worksheet"
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-xs"
        >
          <Plus className="w-4 h-4" />
          Create New Worksheet
        </button>
      </div>

      {/* Action Msg */}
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

      {/* Search & Filter */}
      <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            id="admin-search-worksheets"
            type="text"
            placeholder="Search worksheets by title or grade..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white font-medium text-slate-700"
          >
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s === 'all' ? 'All Subjects' : s}
              </option>
            ))}
          </select>

          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white font-medium text-slate-700"
          >
            {difficulties.map((d) => (
              <option key={d} value={d}>
                {d === 'all' ? 'All Difficulties' : `${d} Difficulty`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((ws) => {
          const diffBadge =
            ws.difficulty === 'Easy'
              ? 'bg-emerald-100 text-emerald-800'
              : ws.difficulty === 'Medium'
              ? 'bg-amber-100 text-amber-800'
              : 'bg-rose-100 text-rose-800';

          return (
            <div
              key={ws.id}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-700">
                    {ws.subject} • {ws.grade}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${diffBadge}`}>
                    {ws.difficulty}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 line-clamp-2 mb-1.5">{ws.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-2 mb-3">{ws.description}</p>

                <div className="flex items-center gap-3 text-[11px] text-slate-500 pb-3 border-b border-slate-100">
                  <span>❓ {ws.questionsCount} Questions</span>
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    {ws.hasAnswerKey ? 'Answer Key Included' : 'No Key'}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-slate-600">
                  Tier: <span className="uppercase text-blue-600">{ws.accessLevel}</span>
                </span>

                <div className="flex items-center gap-1">
                  <button
                    id={`admin-btn-edit-ws-${ws.id}`}
                    onClick={() => handleOpenEdit(ws)}
                    className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    id={`admin-btn-del-ws-${ws.id}`}
                    onClick={() => handleDelete(ws.id, ws.title)}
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

      {filtered.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-slate-700">No worksheets found</h3>
          <p className="text-xs text-slate-500 mt-1">Create your first worksheet practice set.</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {editingWorksheet ? 'Edit Worksheet' : 'Add New Worksheet'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Worksheet Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Class 10 Science: Optics Numerical Mastery Sheet"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                  <select
                    value={formData.subject || 'Science'}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="Science">Science</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Social Science">Social Science</option>
                    <option value="English">English</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Grade</label>
                  <input
                    type="text"
                    value={formData.grade || 'Class 10'}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Difficulty</label>
                  <select
                    value={formData.difficulty || 'Medium'}
                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Questions Count</label>
                  <input
                    type="number"
                    value={formData.questionsCount || 20}
                    onChange={(e) => setFormData({ ...formData, questionsCount: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Plan Access Level</label>
                  <select
                    value={formData.accessLevel || 'free'}
                    onChange={(e) => setFormData({ ...formData, accessLevel: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="free">Free</option>
                    <option value="basic">Basic (₹29)</option>
                    <option value="pro">Pro (₹50)</option>
                    <option value="elite">Elite (₹150)</option>
                  </select>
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

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="chk-answer-key"
                  checked={!!formData.hasAnswerKey}
                  onChange={(e) => setFormData({ ...formData, hasAnswerKey: e.target.checked })}
                  className="w-4 h-4 text-emerald-600 rounded"
                />
                <label htmlFor="chk-answer-key" className="text-xs font-semibold text-slate-700">
                  Include Verified Step-by-Step Answer Key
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
                  id="admin-btn-save-ws-submit"
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs disabled:opacity-60"
                >
                  <Save className="w-3.5 h-3.5" />
                  {loading ? 'Saving...' : 'Save Worksheet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

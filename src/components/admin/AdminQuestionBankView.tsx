import React, { useState } from 'react';
import {
  HelpCircle,
  Plus,
  Search,
  Trash2,
  Edit,
  Eye,
  CheckCircle2,
  Save,
  X,
  BookOpen,
  Filter,
  Check,
  Tag,
} from 'lucide-react';

interface QuestionItem {
  id: string;
  subject: string;
  chapter: string;
  questionType: 'mcq' | 'assertion_reason' | 'short_answer' | 'case_based';
  questionText: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  marks: number;
}

interface AdminQuestionBankViewProps {
  questions: QuestionItem[];
  token: string | null;
  onRefresh: () => void;
}

export const AdminQuestionBankView: React.FC<AdminQuestionBankViewProps> = ({
  questions,
  token,
  onRefresh,
}) => {
  const [search, setSearch] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<QuestionItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [actionMsg, setActionMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<QuestionItem>>({
    subject: 'Science',
    chapter: 'Light - Reflection and Refraction',
    questionType: 'mcq',
    questionText: '',
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctAnswer: 'Option A',
    explanation: 'Step-wise verified concept explanation.',
    difficulty: 'Medium',
    marks: 1,
  });

  const subjects = ['all', 'Science', 'Mathematics', 'Social Science', 'English'];
  const types = [
    { label: 'All Question Types', value: 'all' },
    { label: 'Multiple Choice (MCQ)', value: 'mcq' },
    { label: 'Assertion & Reason', value: 'assertion_reason' },
    { label: 'Short Answer (2-3 Marks)', value: 'short_answer' },
    { label: 'Case Study / Competency', value: 'case_based' },
  ];

  const filtered = questions.filter((q) => {
    const matchesSearch =
      q.questionText.toLowerCase().includes(search.toLowerCase()) ||
      q.chapter.toLowerCase().includes(search.toLowerCase()) ||
      q.subject.toLowerCase().includes(search.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || q.subject === selectedSubject;
    const matchesType = selectedType === 'all' || q.questionType === selectedType;
    return matchesSearch && matchesSubject && matchesType;
  });

  const handleOpenAdd = () => {
    setEditingQuestion(null);
    setFormData({
      subject: 'Science',
      chapter: 'Chemical Reactions and Equations',
      questionType: 'mcq',
      questionText: '',
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      correctAnswer: 'Option A',
      explanation: 'Detailed scientific reasoning.',
      difficulty: 'Medium',
      marks: 1,
    });
    setShowModal(true);
  };

  const handleOpenEdit = (q: QuestionItem) => {
    setEditingQuestion(q);
    setFormData({
      ...q,
      options: q.options && q.options.length ? q.options : ['Option A', 'Option B', 'Option C', 'Option D'],
    });
    setShowModal(true);
  };

  const handleOptionChange = (index: number, val: string) => {
    const opts = [...(formData.options || ['', '', '', ''])];
    opts[index] = val;
    setFormData({ ...formData, options: opts });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.questionText || !formData.subject || !formData.correctAnswer) {
      setActionMsg({ type: 'error', text: 'Question text, subject, and correct answer are required.' });
      return;
    }

    setLoading(true);
    setActionMsg(null);

    try {
      const url = editingQuestion
        ? `/api/admin/questions/${editingQuestion.id}`
        : '/api/admin/questions';
      const method = editingQuestion ? 'PUT' : 'POST';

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
        throw new Error(data.error || 'Failed to save question');
      }

      setActionMsg({
        type: 'success',
        text: editingQuestion ? 'Question updated successfully!' : 'Question added to bank!',
      });
      setShowModal(false);
      onRefresh();
    } catch (err: any) {
      setActionMsg({ type: 'error', text: err.message || 'Operation failed' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this question from question bank?')) return;

    try {
      const res = await fetch(`/api/admin/questions/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setActionMsg({ type: 'success', text: 'Question deleted' });
        onRefresh();
      }
    } catch (err) {
      setActionMsg({ type: 'error', text: 'Failed to delete question' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-indigo-600" />
            Chapter-wise Question Bank CMS
          </h2>
          <p className="text-sm text-slate-600">
            Curate MCQs, Assertion-Reason questions, and Competency-based problems.
          </p>
        </div>
        <button
          id="admin-btn-add-question"
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-xs"
        >
          <Plus className="w-4 h-4" />
          Add New Question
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

      {/* Filter Bar */}
      <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            id="admin-search-questions"
            type="text"
            placeholder="Search questions by text or chapter..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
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
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white font-medium text-slate-700"
          >
            {types.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-3">
        {filtered.map((q, idx) => (
          <div
            key={q.id}
            className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 transition space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-700">
                  {q.subject}
                </span>
                <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-blue-50 text-blue-700">
                  {q.chapter}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-purple-50 text-purple-700 border border-purple-200">
                  {q.questionType.replace('_', ' ')}
                </span>
                <span className="text-[11px] text-slate-400">({q.marks} Mark{q.marks > 1 ? 's' : ''})</span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  id={`admin-btn-edit-q-${q.id}`}
                  onClick={() => handleOpenEdit(q)}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
                >
                  <Edit className="w-3.5 h-3.5" />
                </button>
                <button
                  id={`admin-btn-del-q-${q.id}`}
                  onClick={() => handleDelete(q.id)}
                  className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p className="text-sm font-semibold text-slate-900 leading-relaxed">
              Q{idx + 1}. {q.questionText}
            </p>

            {/* Options for MCQ */}
            {q.options && q.options.length > 0 && q.questionType === 'mcq' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {q.options.map((opt, optIdx) => {
                  const isCorrect = opt === q.correctAnswer;
                  return (
                    <div
                      key={optIdx}
                      className={`p-2 rounded-lg text-xs flex items-center justify-between border ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      <span>
                        <strong className="mr-1.5">{String.fromCharCode(65 + optIdx)}.</strong> {opt}
                      </span>
                      {isCorrect && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Explanation */}
            {q.explanation && (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                <strong className="text-slate-800">Explanation: </strong>
                {q.explanation}
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
          <HelpCircle className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-slate-700">No questions found</h3>
          <p className="text-xs text-slate-500 mt-1">Start by adding chapter questions to the bank.</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {editingQuestion ? 'Edit Question' : 'Add Question to Bank'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
                  <label className="block text-xs font-bold text-slate-700 mb-1">Question Type</label>
                  <select
                    value={formData.questionType || 'mcq'}
                    onChange={(e) => setFormData({ ...formData, questionType: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="mcq">MCQ (Multiple Choice)</option>
                    <option value="assertion_reason">Assertion & Reason</option>
                    <option value="short_answer">Short Answer</option>
                    <option value="case_based">Case Study</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Difficulty & Marks</label>
                  <div className="flex gap-2">
                    <select
                      value={formData.difficulty || 'Medium'}
                      onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as any })}
                      className="w-2/3 px-2 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                    >
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                    <input
                      type="number"
                      value={formData.marks || 1}
                      onChange={(e) => setFormData({ ...formData, marks: Number(e.target.value) })}
                      className="w-1/3 px-2 py-2 text-xs rounded-lg border border-slate-300"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Chapter Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Life Processes"
                  value={formData.chapter || ''}
                  onChange={(e) => setFormData({ ...formData, chapter: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Question Text *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Type full question statement here..."
                  value={formData.questionText || ''}
                  onChange={(e) => setFormData({ ...formData, questionText: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              {/* Options if MCQ */}
              {formData.questionType === 'mcq' && (
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700">MCQ Options (4 Choices)</label>
                  {(formData.options || ['', '', '', '']).map((opt, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="w-6 text-xs font-bold text-slate-500 text-center">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <input
                        type="text"
                        value={opt}
                        onChange={(e) => handleOptionChange(i, e.target.value)}
                        placeholder={`Option ${String.fromCharCode(65 + i)}`}
                        className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-300"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Correct Answer *</label>
                <input
                  type="text"
                  required
                  placeholder="Exact string of correct answer or option text"
                  value={formData.correctAnswer || ''}
                  onChange={(e) => setFormData({ ...formData, correctAnswer: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Detailed Explanation</label>
                <textarea
                  rows={2}
                  value={formData.explanation || ''}
                  onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
                  placeholder="Explain why this answer is correct..."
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
                  id="admin-btn-save-q-submit"
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs disabled:opacity-60"
                >
                  <Save className="w-3.5 h-3.5" />
                  {loading ? 'Saving...' : 'Save Question'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

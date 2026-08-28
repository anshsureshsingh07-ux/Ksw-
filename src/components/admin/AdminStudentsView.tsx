import React, { useState, useEffect } from 'react';
import { User, PlanTier } from '../../types';
import {
  Users,
  Search,
  Filter,
  Shield,
  Crown,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  MoreVertical,
  Edit,
  Trash2,
  Lock,
  Unlock,
  RefreshCw,
  Mail,
  Phone,
  Calendar,
  X,
  Save,
} from 'lucide-react';

interface AdminStudentsViewProps {
  token: string | null;
  onRefresh: () => void;
}

export const AdminStudentsView: React.FC<AdminStudentsViewProps> = ({
  token,
  onRefresh,
}) => {
  const [members, setMembers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [selectedTier, setSelectedTier] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [loading, setLoading] = useState(false);
  const [actionMsg, setActionMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Edit / Suspend Modals
  const [suspendingUser, setSuspendingUser] = useState<User | null>(null);
  const [suspensionReason, setSuspensionReason] = useState('');
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editTier, setEditTier] = useState<PlanTier>('free');
  const [editExpiryDays, setEditExpiryDays] = useState<number>(30);
  const [editRole, setEditRole] = useState<'student' | 'admin'>('student');

  const fetchMembers = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await fetch('/api/admin/members', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setMembers(data.members || []);
      }
    } catch (err) {
      console.error('Failed to fetch members:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, [token]);

  const filtered = members.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      (m.email && m.email.toLowerCase().includes(search.toLowerCase())) ||
      (m.phone && m.phone.includes(search));
    const matchesTier = selectedTier === 'all' || m.membershipTier === selectedTier;
    const matchesStatus =
      selectedStatus === 'all' ||
      (selectedStatus === 'active' && m.membershipStatus === 'active' && !m.isSuspended) ||
      (selectedStatus === 'suspended' && m.isSuspended) ||
      (selectedStatus === 'expired' && m.membershipStatus === 'expired');
    return matchesSearch && matchesTier && matchesStatus;
  });

  const handleToggleSuspend = async () => {
    if (!suspendingUser) return;
    const newSuspendedState = !suspendingUser.isSuspended;

    try {
      const res = await fetch(`/api/admin/members/${suspendingUser.id}/suspend`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          suspended: newSuspendedState,
          reason: newSuspendedState ? suspensionReason || 'Administrative policy suspension' : '',
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update status');

      setActionMsg({
        type: 'success',
        text: `Student ${suspendingUser.name} has been ${newSuspendedState ? 'suspended' : 'restored'}.`,
      });
      setSuspendingUser(null);
      setSuspensionReason('');
      fetchMembers();
      onRefresh();
    } catch (err: any) {
      setActionMsg({ type: 'error', text: err.message });
    }
  };

  const handleUpdateMembership = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;

    try {
      const res = await fetch(`/api/admin/members/${editingUser.id}/membership`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          membershipTier: editTier,
          extendDays: editExpiryDays,
          status: editTier === 'free' ? 'inactive' : 'active',
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update membership');

      // Also update role if changed
      if (editRole !== editingUser.role) {
        await fetch(`/api/admin/members/${editingUser.id}/role`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ role: editRole }),
        });
      }

      setActionMsg({ type: 'success', text: `Updated details for ${editingUser.name}` });
      setEditingUser(null);
      fetchMembers();
      onRefresh();
    } catch (err: any) {
      setActionMsg({ type: 'error', text: err.message });
    }
  };

  const handleDeleteMember = async (id: string, name: string) => {
    if (!window.confirm(`Permanently remove student account "${name}"? This cannot be undone.`)) return;

    try {
      const res = await fetch(`/api/admin/members/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setActionMsg({ type: 'success', text: `Account for ${name} deleted` });
        fetchMembers();
        onRefresh();
      }
    } catch (err) {
      setActionMsg({ type: 'error', text: 'Failed to delete student account' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-blue-600" />
            Student & Member Directory
          </h2>
          <p className="text-sm text-slate-600">
            View registered learners, manage subscription tiers, extend access, or enforce safety suspensions.
          </p>
        </div>
        <button
          onClick={fetchMembers}
          disabled={loading}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold shadow-xs"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-blue-600' : ''}`} />
          Refresh Students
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
            id="admin-search-students"
            type="text"
            placeholder="Search by student name, email, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <select
            value={selectedTier}
            onChange={(e) => setSelectedTier(e.target.value)}
            className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white font-medium text-slate-700"
          >
            <option value="all">All Plans</option>
            <option value="free">Free</option>
            <option value="basic">Basic (₹29)</option>
            <option value="pro">Pro (₹50)</option>
            <option value="elite">Elite (₹150)</option>
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white font-medium text-slate-700"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active Members</option>
            <option value="expired">Expired</option>
            <option value="suspended">Suspended Accounts</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-4 py-3">Student Name</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Plan Tier</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Expiry Date</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((m) => {
                const isSuperAdmin = m.email?.toLowerCase() === 'anshsureshsingh07@gmail.com';
                const tierColor =
                  m.membershipTier === 'elite'
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : m.membershipTier === 'pro'
                    ? 'bg-purple-100 text-purple-800 border-purple-300'
                    : m.membershipTier === 'basic'
                    ? 'bg-blue-100 text-blue-800 border-blue-300'
                    : 'bg-slate-100 text-slate-700 border-slate-200';

                return (
                  <tr key={m.id} className="hover:bg-slate-50/60 transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs uppercase">
                          {m.name ? m.name.charAt(0) : 'U'}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-900">{m.name}</span>
                            {isSuperAdmin && (
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-extrabold bg-blue-600 text-white">
                                OWNER
                              </span>
                            )}
                            {m.role === 'admin' && !isSuperAdmin && (
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-purple-100 text-purple-800">
                                ADMIN
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-slate-400 font-mono">ID: {m.id}</span>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <div className="space-y-0.5 text-[11px] text-slate-600">
                        {m.email && (
                          <div className="flex items-center gap-1">
                            <Mail className="w-3 h-3 text-slate-400" />
                            <span>{m.email}</span>
                          </div>
                        )}
                        {m.phone && (
                          <div className="flex items-center gap-1 font-mono">
                            <Phone className="w-3 h-3 text-slate-400" />
                            <span>{m.phone}</span>
                          </div>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase border ${tierColor}`}>
                        {m.membershipTier || 'free'}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      {m.isSuspended ? (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300 flex items-center gap-1 w-max">
                          <Lock className="w-3 h-3" />
                          Suspended
                        </span>
                      ) : m.membershipStatus === 'active' ? (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1 w-max">
                          <CheckCircle2 className="w-3 h-3" />
                          Active
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600 border border-slate-200">
                          Inactive
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3 text-slate-600 text-[11px]">
                      {m.membershipExpiryDate ? (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          {new Date(m.membershipExpiryDate).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      ) : (
                        <span className="text-slate-400">No active plan</span>
                      )}
                    </td>

                    <td className="px-4 py-3 text-right">
                      {!isSuperAdmin && (
                        <div className="flex items-center justify-end gap-1">
                          <button
                            id={`admin-btn-edit-student-${m.id}`}
                            onClick={() => {
                              setEditingUser(m);
                              setEditTier(m.membershipTier || 'free');
                              setEditRole(m.role || 'student');
                              setEditExpiryDays(30);
                            }}
                            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                            title="Edit Plan & Access"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>

                          <button
                            id={`admin-btn-suspend-student-${m.id}`}
                            onClick={() => {
                              setSuspendingUser(m);
                              setSuspensionReason(m.suspensionReason || '');
                            }}
                            className={`p-1.5 rounded-lg transition ${
                              m.isSuspended
                                ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                                : 'bg-amber-50 hover:bg-amber-100 text-amber-700'
                            }`}
                            title={m.isSuspended ? 'Restore Account' : 'Suspend Account'}
                          >
                            {m.isSuspended ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                          </button>

                          <button
                            id={`admin-btn-del-student-${m.id}`}
                            onClick={() => handleDeleteMember(m.id, m.name)}
                            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition"
                            title="Delete Account"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Membership Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">Manage Student Access</h3>
                <p className="text-xs text-slate-500">{editingUser.name}</p>
              </div>
              <button onClick={() => setEditingUser(null)} className="text-slate-400 hover:text-slate-600 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateMembership} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Plan Tier</label>
                <select
                  value={editTier}
                  onChange={(e) => setEditTier(e.target.value as PlanTier)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white font-medium"
                >
                  <option value="free">Free Tier</option>
                  <option value="basic">Basic Plan (₹29/mo)</option>
                  <option value="pro">Pro Plan (₹50/mo)</option>
                  <option value="elite">Elite Plan (₹150/mo)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Extend Access (Days from now)</label>
                <input
                  type="number"
                  value={editExpiryDays}
                  onChange={(e) => setEditExpiryDays(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Account Role</label>
                <select
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                >
                  <option value="student">Student (Standard User)</option>
                  <option value="admin">Administrator (Authorized Admin)</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Suspend Confirmation Modal */}
      {suspendingUser && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {suspendingUser.isSuspended ? 'Restore Student Access' : 'Suspend Student Account'}
              </h3>
              <button onClick={() => setSuspendingUser(null)} className="text-slate-400 hover:text-slate-600 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              {suspendingUser.isSuspended
                ? `Restoring access for ${suspendingUser.name} will allow them to login and access their active study material again.`
                : `Suspending ${suspendingUser.name} will immediately block login sessions and display the suspension notice.`}
            </p>

            {!suspendingUser.isSuspended && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Suspension Reason</label>
                <textarea
                  rows={3}
                  placeholder="e.g. Terms violation or suspicious activity..."
                  value={suspensionReason}
                  onChange={(e) => setSuspensionReason(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
                />
              </div>
            )}

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSuspendingUser(null)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleToggleSuspend}
                className={`inline-flex items-center gap-2 px-5 py-2 rounded-lg text-white text-xs font-bold shadow-xs ${
                  suspendingUser.isSuspended
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                {suspendingUser.isSuspended ? 'Restore Account' : 'Confirm Suspension'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

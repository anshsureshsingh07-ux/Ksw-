import React, { useState } from 'react';
import {
  CreditCard,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  RefreshCw,
  X,
  HelpCircle,
  Maximize2,
  Calendar,
  IndianRupee,
} from 'lucide-react';

interface PaymentProof {
  id: string;
  userId: string;
  studentName?: string;
  studentEmail?: string;
  studentPhone?: string;
  planId: string;
  amount: number;
  utrNumber: string;
  screenshotUrl: string;
  status: 'pending' | 'approved' | 'rejected' | 'info_requested';
  submittedAt: string;
  reviewedAt?: string;
  rejectionReason?: string;
  adminNotes?: string;
}

interface AdminPaymentsViewProps {
  payments: PaymentProof[];
  token: string | null;
  onRefresh: () => void;
}

export const AdminPaymentsView: React.FC<AdminPaymentsViewProps> = ({
  payments,
  token,
  onRefresh,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('pending');
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [rejectingPayment, setRejectingPayment] = useState<PaymentProof | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [requestInfoPayment, setRequestInfoPayment] = useState<PaymentProof | null>(null);
  const [infoMessage, setInfoMessage] = useState('');
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [actionMsg, setActionMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const filtered = payments.filter((p) => {
    const matchesSearch =
      (p.studentName && p.studentName.toLowerCase().includes(search.toLowerCase())) ||
      (p.studentEmail && p.studentEmail.toLowerCase().includes(search.toLowerCase())) ||
      (p.utrNumber && p.utrNumber.toLowerCase().includes(search.toLowerCase())) ||
      p.planId.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = async (p: PaymentProof) => {
    if (!window.confirm(`Approve payment of ₹${p.amount} (UTR: ${p.utrNumber}) for ${p.studentName || 'Student'} and activate 30-day ${p.planId.toUpperCase()} membership?`)) {
      return;
    }

    setLoadingId(p.id);
    try {
      const res = await fetch(`/api/admin/payments/${p.id}/approve`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ days: 30 }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to approve payment');

      setActionMsg({
        type: 'success',
        text: `Payment approved! ${p.planId.toUpperCase()} membership activated for ${p.studentName || 'Student'}.`,
      });
      onRefresh();
    } catch (err: any) {
      setActionMsg({ type: 'error', text: err.message || 'Error approving payment' });
    } finally {
      setLoadingId(null);
    }
  };

  const handleReject = async () => {
    if (!rejectingPayment) return;
    setLoadingId(rejectingPayment.id);

    try {
      const res = await fetch(`/api/admin/payments/${rejectingPayment.id}/reject`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          reason: rejectionReason || 'Invalid UTR reference number or payment not found in bank statement.',
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to reject payment');

      setActionMsg({ type: 'success', text: `Payment rejected with reason provided.` });
      setRejectingPayment(null);
      setRejectionReason('');
      onRefresh();
    } catch (err: any) {
      setActionMsg({ type: 'error', text: err.message });
    } finally {
      setLoadingId(null);
    }
  };

  const handleRequestInfo = async () => {
    if (!requestInfoPayment) return;
    setLoadingId(requestInfoPayment.id);

    try {
      const res = await fetch(`/api/admin/payments/${requestInfoPayment.id}/request-info`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: infoMessage || 'Please upload a clearer screenshot showing the 12-digit UPI Reference / UTR number.',
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to request additional proof');

      setActionMsg({ type: 'success', text: 'Clarification request sent to student.' });
      setRequestInfoPayment(null);
      setInfoMessage('');
      onRefresh();
    } catch (err: any) {
      setActionMsg({ type: 'error', text: err.message });
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-amber-500" />
            Manual Payment Approval (MPA) Center
          </h2>
          <p className="text-sm text-slate-600">
            Verify student UPI transaction proofs, compare 12-digit UTR against bank deposits, and activate memberships.
          </p>
        </div>
        <button
          onClick={onRefresh}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold shadow-xs"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh Submissions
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
            id="admin-search-payments"
            type="text"
            placeholder="Search by student, UTR number, or plan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500/20"
          />
        </div>

        <div className="flex items-center gap-2">
          {['pending', 'approved', 'rejected', 'all'].map((st) => (
            <button
              key={st}
              id={`admin-filter-pay-${st}`}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition ${
                statusFilter === st
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st === 'pending' ? 'Pending Verification' : st}
            </button>
          ))}
        </div>
      </div>

      {/* Payments List / Cards */}
      <div className="space-y-3">
        {filtered.map((p) => {
          const isPending = p.status === 'pending';
          const isApproved = p.status === 'approved';
          const isRejected = p.status === 'rejected';

          return (
            <div
              key={p.id}
              className={`p-5 rounded-2xl bg-white border transition shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                isPending
                  ? 'border-amber-300 bg-amber-50/20'
                  : isApproved
                  ? 'border-emerald-200'
                  : 'border-slate-200 opacity-80'
              }`}
            >
              <div className="flex items-start gap-4 min-w-0">
                {/* Screenshot Thumbnail */}
                <div
                  onClick={() => setLightboxImg(p.screenshotUrl)}
                  className="w-20 h-20 rounded-xl bg-slate-900 border border-slate-300 overflow-hidden relative shrink-0 cursor-pointer group"
                >
                  <img
                    src={p.screenshotUrl}
                    alt="Payment Proof"
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <Maximize2 className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-slate-900">{p.studentName || 'Student'}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-blue-100 text-blue-800">
                      {p.planId} Plan
                    </span>
                    <span className="text-xs font-black text-slate-900">₹{p.amount}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                    <span className="font-mono font-bold bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                      UTR: {p.utrNumber}
                    </span>
                    {p.studentEmail && <span>{p.studentEmail}</span>}
                    {p.studentPhone && <span>📞 {p.studentPhone}</span>}
                  </div>

                  <p className="text-[11px] text-slate-400">
                    Submitted on{' '}
                    {new Date(p.submittedAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>

                  {p.rejectionReason && (
                    <p className="text-xs text-rose-700 font-medium">
                      <strong>Rejection note: </strong> {p.rejectionReason}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                {isPending ? (
                  <>
                    <button
                      id={`admin-btn-approve-pay-${p.id}`}
                      onClick={() => handleApprove(p)}
                      disabled={loadingId === p.id}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition disabled:opacity-60"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Approve & Activate
                    </button>

                    <button
                      id={`admin-btn-reject-pay-${p.id}`}
                      onClick={() => setRejectingPayment(p)}
                      disabled={loadingId === p.id}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition disabled:opacity-60"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Reject
                    </button>

                    <button
                      id={`admin-btn-reqinfo-pay-${p.id}`}
                      onClick={() => setRequestInfoPayment(p)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                      title="Request clearer screenshot"
                    >
                      <HelpCircle className="w-4 h-4" />
                    </button>
                  </>
                ) : isApproved ? (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified & Active
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold">
                    <XCircle className="w-3.5 h-3.5" />
                    Rejected
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
          <CheckCircle2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-slate-700">No payment records found</h3>
          <p className="text-xs text-slate-500 mt-1">All submissions have been reviewed.</p>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <div className="relative max-w-xl max-h-[90vh] bg-slate-900 rounded-2xl overflow-hidden shadow-2xl p-2">
            <img
              src={lightboxImg}
              alt="Payment Screenshot Preview"
              className="w-full h-auto max-h-[85vh] object-contain rounded-xl"
              referrerPolicy="no-referrer"
            />
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-black/60 text-white hover:bg-black"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Rejection Reason Modal */}
      {rejectingPayment && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Reject Payment Proof</h3>
              <button onClick={() => setRejectingPayment(null)} className="text-slate-400 hover:text-slate-600 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Explain why this transaction proof cannot be verified. The student will be notified and invited to resubmit valid proof.
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Reason for Rejection *</label>
              <textarea
                rows={3}
                required
                placeholder="e.g. UTR number not found in bank statement, amount mismatch, or cropped screenshot."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setRejectingPayment(null)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                className="px-5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Request Info Modal */}
      {requestInfoPayment && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Request Additional Proof</h3>
              <button onClick={() => setRequestInfoPayment(null)} className="text-slate-400 hover:text-slate-600 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Message to Student *</label>
              <textarea
                rows={3}
                placeholder="e.g. Please upload the full payment receipt showing the 12-digit UTR and timestamp clearly."
                value={infoMessage}
                onChange={(e) => setInfoMessage(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setRequestInfoPayment(null)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleRequestInfo}
                className="px-5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import {
  Users,
  CreditCard,
  Crown,
  FileText,
  FileSpreadsheet,
  Award,
  Youtube,
  Clock,
  CheckCircle2,
  TrendingUp,
  AlertTriangle,
  Flame,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  RefreshCw,
  PlusCircle,
  FolderArchive,
  Megaphone,
} from 'lucide-react';
import { AdminTab } from './AdminSidebar';

interface AdminOverviewViewProps {
  stats: any;
  onNavigateTab: (tab: AdminTab) => void;
  onRefresh: () => void;
  isLoading?: boolean;
}

export const AdminOverviewView: React.FC<AdminOverviewViewProps> = ({
  stats,
  onNavigateTab,
  onRefresh,
  isLoading,
}) => {
  const kpis = [
    {
      title: 'Total Students',
      value: stats?.totalStudents ?? 0,
      subtext: 'Registered learner accounts',
      icon: Users,
      color: 'from-blue-600 to-indigo-600',
      actionTab: 'students' as AdminTab,
    },
    {
      title: 'Active Members',
      value: stats?.activeMembers ?? 0,
      subtext: `Basic: ${stats?.basicMembers ?? 0} | Pro: ${stats?.proMembers ?? 0} | Elite: ${stats?.eliteMembers ?? 0}`,
      icon: Crown,
      color: 'from-emerald-600 to-teal-600',
      actionTab: 'memberships' as AdminTab,
    },
    {
      title: 'Pending MPA Approvals',
      value: stats?.pendingPayments ?? 0,
      subtext: 'Requires bank UTR verification',
      icon: CreditCard,
      color: (stats?.pendingPayments ?? 0) > 0 ? 'from-amber-600 to-orange-600' : 'from-slate-600 to-slate-700',
      isAlert: (stats?.pendingPayments ?? 0) > 0,
      actionTab: 'payments' as AdminTab,
    },
    {
      title: 'Verified Revenue',
      value: `₹${(stats?.totalVerifiedPayments ?? 0).toLocaleString('en-IN')}`,
      subtext: `${stats?.approvedPaymentsCount ?? 0} approved subscriptions`,
      icon: TrendingUp,
      color: 'from-indigo-600 to-violet-600',
      actionTab: 'payments' as AdminTab,
    },
  ];

  const contentSummary = [
    { title: 'Handwritten Notes', count: stats?.totalResources ?? 0, icon: FileText, tab: 'notes' as AdminTab },
    { title: 'Worksheets & Keys', count: stats?.totalWorksheets ?? 0, icon: FileSpreadsheet, tab: 'worksheets' as AdminTab },
    { title: 'Tests & Quizzes', count: stats?.totalTests ?? 0, icon: Award, tab: 'quizzes' as AdminTab },
    { title: 'YouTube Lectures', count: stats?.totalVideos ?? 0, icon: Youtube, tab: 'youtube' as AdminTab },
    { title: 'Question Bank Items', count: stats?.totalQuestions ?? 0, icon: FolderArchive, tab: 'questions' as AdminTab },
    { title: 'Announcements', count: stats?.totalAnnouncements ?? 0, icon: Megaphone, tab: 'announcements' as AdminTab },
  ];

  return (
    <div className="space-y-6">
      {/* Header with Title & Refresh */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Admin Dashboard & Command Center
          </h2>
          <p className="text-sm text-slate-600">
            Real-time management for Krishna Study Wallah platform, student access, and manual payment verification.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            id="admin-btn-refresh-stats"
            onClick={onRefresh}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition shadow-xs disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-blue-600' : ''}`} />
            Refresh Data
          </button>
        </div>
      </div>

      {/* Pending Payments Alert Banner */}
      {(stats?.pendingPayments ?? 0) > 0 && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-100 text-amber-700 shrink-0">
              <Clock className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-amber-900">
                {stats.pendingPayments} Manual Payment{stats.pendingPayments > 1 ? 's' : ''} Awaiting Verification
              </h3>
              <p className="text-xs text-amber-700 mt-0.5">
                Students have submitted UPI transaction proofs. Verify bank deposits and activate memberships.
              </p>
            </div>
          </div>
          <button
            id="admin-btn-goto-pending"
            onClick={() => onNavigateTab('payments')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition shadow-xs shrink-0"
          >
            Review Payments
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* System Status Flags */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
            <span className="text-xs font-semibold text-slate-800">RBAC Security Guard</span>
          </div>
          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            ENFORCED
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-semibold text-slate-800">Diwali Free Mode</span>
          </div>
          <span
            className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
              stats?.diwaliFreeActive
                ? 'bg-amber-100 text-amber-800 border-amber-300'
                : 'bg-slate-100 text-slate-600 border-slate-200'
            }`}
          >
            {stats?.diwaliFreeActive ? 'ACTIVE 🪔' : 'DISABLED'}
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-semibold text-slate-800">Maintenance Mode</span>
          </div>
          <span
            className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
              stats?.maintenanceModeActive
                ? 'bg-rose-100 text-rose-800 border-rose-300 animate-pulse'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
            }`}
          >
            {stats?.maintenanceModeActive ? 'LIVE PAUSED' : 'LIVE ONLINE'}
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              onClick={() => onNavigateTab(kpi.actionTab)}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition cursor-pointer group relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {kpi.title}
                </span>
                <div
                  className={`w-9 h-9 rounded-xl bg-gradient-to-br ${kpi.color} flex items-center justify-center text-white shadow-xs`}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-black text-slate-900 tracking-tight">
                  {kpi.value}
                </span>
                <p className="text-xs text-slate-500 mt-1 truncate">{kpi.subtext}</p>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-blue-600 group-hover:text-blue-700">
                <span>Manage {kpi.title.split(' ')[0]}</span>
                <ArrowRight className="w-3.5 h-3.5 transition group-hover:translate-x-1" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Content Library Summary & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Content Breakdown */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 tracking-tight">
              Study Content & Resource Distribution
            </h3>
            <span className="text-xs text-slate-500">Live published items</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {contentSummary.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => onNavigateTab(item.tab)}
                  className="p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50/50 border border-slate-200/80 hover:border-blue-200 transition text-left group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon className="w-4 h-4 text-slate-500 group-hover:text-blue-600 transition" />
                    <span className="text-base font-black text-slate-900 group-hover:text-blue-700">
                      {item.count}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-700 truncate">{item.title}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Administrator Actions */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 text-white shadow-xs space-y-4">
          <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
            <PlusCircle className="w-4 h-4 text-blue-400" />
            Quick Admin Shortcuts
          </h3>
          <p className="text-xs text-slate-300">
            Instantly publish fresh study material or broadcast platform announcements.
          </p>

          <div className="space-y-2">
            <button
              onClick={() => onNavigateTab('notes')}
              className="w-full flex items-center justify-between p-2.5 rounded-lg bg-slate-800/80 hover:bg-blue-600 transition text-xs font-semibold text-slate-200 hover:text-white"
            >
              <span className="flex items-center gap-2">
                <FileText className="w-3.5 h-3.5" />
                + Add Handwritten Notes
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => onNavigateTab('worksheets')}
              className="w-full flex items-center justify-between p-2.5 rounded-lg bg-slate-800/80 hover:bg-blue-600 transition text-xs font-semibold text-slate-200 hover:text-white"
            >
              <span className="flex items-center gap-2">
                <FileSpreadsheet className="w-3.5 h-3.5" />
                + Create New Worksheet
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => onNavigateTab('youtube')}
              className="w-full flex items-center justify-between p-2.5 rounded-lg bg-slate-800/80 hover:bg-blue-600 transition text-xs font-semibold text-slate-200 hover:text-white"
            >
              <span className="flex items-center gap-2">
                <Youtube className="w-3.5 h-3.5" />
                + Embed YouTube Video
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => onNavigateTab('announcements')}
              className="w-full flex items-center justify-between p-2.5 rounded-lg bg-slate-800/80 hover:bg-blue-600 transition text-xs font-semibold text-slate-200 hover:text-white"
            >
              <span className="flex items-center gap-2">
                <Megaphone className="w-3.5 h-3.5" />
                + Post Global Announcement
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

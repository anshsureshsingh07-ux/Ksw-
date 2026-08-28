import React from 'react';
import {
  LayoutDashboard,
  FileText,
  FileSpreadsheet,
  HelpCircle,
  Award,
  Youtube,
  FolderArchive,
  Users,
  CreditCard,
  Crown,
  Globe,
  Megaphone,
  Search,
  Palette,
  Power,
  Sparkles,
  Zap,
  ShieldCheck,
  History,
  Lock,
  LogOut,
  ChevronRight,
  ExternalLink,
  Flame,
  CheckCircle2,
} from 'lucide-react';
import { User } from '../../types';

export type AdminTab =
  | 'overview'
  | 'notes'
  | 'worksheets'
  | 'questions'
  | 'quizzes'
  | 'youtube'
  | 'storage'
  | 'students'
  | 'memberships'
  | 'payments'
  | 'homepage'
  | 'announcements'
  | 'seo'
  | 'design'
  | 'maintenance'
  | 'promotions'
  | 'brainrot'
  | 'logs'
  | 'security';

interface AdminSidebarProps {
  currentTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  pendingPaymentsCount: number;
  user: User | null;
  onNavigateHome: () => void;
  onLogout: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

interface NavSection {
  title: string;
  items: {
    id: AdminTab;
    label: string;
    icon: React.ElementType;
    badge?: number | string;
    badgeColor?: string;
  }[];
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  currentTab,
  onSelectTab,
  pendingPaymentsCount,
  user,
  onNavigateHome,
  onLogout,
  isMobileOpen = false,
  onCloseMobile,
}) => {
  const navSections: NavSection[] = [
    {
      title: 'DASHBOARD',
      items: [
        { id: 'overview', label: 'Overview & KPIs', icon: LayoutDashboard },
      ],
    },
    {
      title: 'CONTENT & STUDY MATERIAL',
      items: [
        { id: 'notes', label: 'Handwritten Notes', icon: FileText },
        { id: 'worksheets', label: 'Worksheets & Keys', icon: FileSpreadsheet },
        { id: 'questions', label: 'Question Bank', icon: HelpCircle },
        { id: 'quizzes', label: 'Tests & Quizzes', icon: Award },
        { id: 'youtube', label: 'YouTube Lectures', icon: Youtube },
        { id: 'storage', label: 'Files & Storage Library', icon: FolderArchive },
      ],
    },
    {
      title: 'STUDENTS & FINANCE',
      items: [
        {
          id: 'payments',
          label: 'MPA Payment Approvals',
          icon: CreditCard,
          badge: pendingPaymentsCount > 0 ? pendingPaymentsCount : undefined,
          badgeColor: 'bg-amber-500 text-slate-950 font-bold',
        },
        { id: 'students', label: 'Student Directory', icon: Users },
        { id: 'memberships', label: 'Membership Plans & QR', icon: Crown },
      ],
    },
    {
      title: 'WEBSITE & CMS CONTROLS',
      items: [
        { id: 'homepage', label: 'Homepage Hero & Banner', icon: Globe },
        { id: 'announcements', label: 'Announcements', icon: Megaphone },
        { id: 'seo', label: 'SEO & Meta Tags', icon: Search },
        { id: 'design', label: 'Design & Branding', icon: Palette },
        { id: 'maintenance', label: 'Maintenance Mode', icon: Power },
      ],
    },
    {
      title: 'CAMPAIGNS & FUN MODES',
      items: [
        { id: 'promotions', label: 'Festival & Diwali Free Mode', icon: Sparkles },
        { id: 'brainrot', label: 'Brainrot Mode Controls', icon: Flame },
      ],
    },
    {
      title: 'SYSTEM AUDIT & SECURITY',
      items: [
        { id: 'logs', label: 'Activity Logs', icon: History },
        { id: 'security', label: 'Security & Access Status', icon: ShieldCheck },
      ],
    },
  ];

  const handleItemClick = (tab: AdminTab) => {
    onSelectTab(tab);
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        id="admin-sidebar"
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-slate-900 text-slate-200 border-r border-slate-800 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-5 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 font-black text-lg tracking-wider">
              KSW
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-sm font-bold text-white tracking-wide truncate">
                KRISHNA STUDY WALLAH
              </h1>
              <p className="text-xs text-blue-400 font-medium flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                CMS & Admin Control
              </p>
            </div>
          </div>

          {/* Admin Identity Card */}
          <div className="mt-4 p-2.5 rounded-lg bg-slate-800/80 border border-slate-700/60 flex items-center justify-between">
            <div className="min-w-0 pr-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-xs font-semibold text-white truncate">Ansh Singh</span>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">Primary Administrator</span>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
              SUPER
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin scrollbar-thumb-slate-700">
          {navSections.map((sec, secIdx) => (
            <div key={secIdx} className="space-y-1">
              <h3 className="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                {sec.title}
              </h3>
              <div className="space-y-0.5">
                {sec.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentTab === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`admin-nav-${item.id}`}
                      onClick={() => handleItemClick(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-sm font-semibold'
                          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge !== undefined && (
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] leading-none ${
                            item.badgeColor || 'bg-blue-500/20 text-blue-300'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/40 space-y-1.5">
          <button
            id="admin-btn-view-site"
            onClick={onNavigateHome}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              View Public Website
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
          </button>
          <button
            id="admin-btn-logout"
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-rose-400 hover:bg-rose-500/10 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out Admin
          </button>
        </div>
      </aside>
    </>
  );
};

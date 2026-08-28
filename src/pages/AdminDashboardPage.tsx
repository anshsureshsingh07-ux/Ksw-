import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  AdminSidebar,
  AdminTab,
} from '../components/admin/AdminSidebar';
import { AdminOverviewView } from '../components/admin/AdminOverviewView';
import { AdminNotesView } from '../components/admin/AdminNotesView';
import { AdminWorksheetsView } from '../components/admin/AdminWorksheetsView';
import { AdminQuestionBankView } from '../components/admin/AdminQuestionBankView';
import { AdminQuizzesView } from '../components/admin/AdminQuizzesView';
import { AdminYouTubeView } from '../components/admin/AdminYouTubeView';
import { AdminStorageView } from '../components/admin/AdminStorageView';
import { AdminStudentsView } from '../components/admin/AdminStudentsView';
import { AdminMembershipsView } from '../components/admin/AdminMembershipsView';
import { AdminPaymentsView } from '../components/admin/AdminPaymentsView';
import { AdminHomepageCmsView } from '../components/admin/AdminHomepageCmsView';
import { AdminAnnouncementsView } from '../components/admin/AdminAnnouncementsView';
import { AdminSeoView } from '../components/admin/AdminSeoView';
import { AdminDesignView } from '../components/admin/AdminDesignView';
import { AdminMaintenanceView } from '../components/admin/AdminMaintenanceView';
import { AdminPromotionsView } from '../components/admin/AdminPromotionsView';
import { AdminBrainrotView } from '../components/admin/AdminBrainrotView';
import { AdminLogsView } from '../components/admin/AdminLogsView';
import { AdminSecurityView } from '../components/admin/AdminSecurityView';
import {
  Menu,
  ShieldCheck,
  Bell,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Lock,
  LogOut,
  RefreshCw,
} from 'lucide-react';
import { StudyResource, YouTubeVideo } from '../types';

interface AdminDashboardPageProps {
  onNavigate: (page: string) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onNavigate }) => {
  const { user, token, settings, logout } = useAuth();
  const [currentTab, setCurrentTab] = useState<AdminTab>('overview');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Loaded collections
  const [stats, setStats] = useState<any>(null);
  const [payments, setPayments] = useState<any[]>([]);
  const [resources, setResources] = useState<StudyResource[]>([]);
  const [worksheets, setWorksheets] = useState<any[]>([]);
  const [questions, setQuestions] = useState<any[]>([]);
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [storageFiles, setStorageFiles] = useState<any[]>([]);

  const isAdmin =
    user &&
    (user.role === 'admin' || user.email?.toLowerCase() === 'anshsureshsingh07@gmail.com');

  const loadAllData = async () => {
    if (!token || !isAdmin) return;
    setIsLoading(true);

    try {
      const [
        resStats,
        resPayments,
        resResources,
        resWorksheets,
        resQuestions,
        resQuizzes,
        resVideos,
        resAnnouncements,
        resStorage,
      ] = await Promise.allSettled([
        fetch('/api/admin/stats', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/admin/payments', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/resources'),
        fetch('/api/admin/worksheets', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/admin/questions', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/admin/quizzes', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/youtube'),
        fetch('/api/admin/announcements', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/admin/storage', { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      if (resStats.status === 'fulfilled' && resStats.value.ok) {
        setStats(await resStats.value.json());
      }
      if (resPayments.status === 'fulfilled' && resPayments.value.ok) {
        const data = await resPayments.value.json();
        setPayments(data.payments || []);
      }
      if (resResources.status === 'fulfilled' && resResources.value.ok) {
        const data = await resResources.value.json();
        setResources(data.resources || []);
      }
      if (resWorksheets.status === 'fulfilled' && resWorksheets.value.ok) {
        const data = await resWorksheets.value.json();
        setWorksheets(data.worksheets || []);
      }
      if (resQuestions.status === 'fulfilled' && resQuestions.value.ok) {
        const data = await resQuestions.value.json();
        setQuestions(data.questions || []);
      }
      if (resQuizzes.status === 'fulfilled' && resQuizzes.value.ok) {
        const data = await resQuizzes.value.json();
        setQuizzes(data.quizzes || []);
      }
      if (resVideos.status === 'fulfilled' && resVideos.value.ok) {
        const data = await resVideos.value.json();
        setVideos(data.videos || []);
      }
      if (resAnnouncements.status === 'fulfilled' && resAnnouncements.value.ok) {
        const data = await resAnnouncements.value.json();
        setAnnouncements(data.announcements || []);
      }
      if (resStorage.status === 'fulfilled' && resStorage.value.ok) {
        const data = await resStorage.value.json();
        setStorageFiles(data.files || []);
      }
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, [token, isAdmin]);

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-4 shadow-2xl text-slate-200">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Admin Authorization Required</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            This dashboard is restricted to Krishna Study Wallah administrator. Please authenticate with your authorized admin credentials.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('login')}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-md shadow-blue-600/20"
            >
              Sign In with Admin Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  const pendingPaymentsCount = payments.filter((p) => p.status === 'pending').length;

  const tabTitles: Record<AdminTab, string> = {
    overview: 'Overview & KPIs',
    notes: 'Handwritten Notes',
    worksheets: 'Worksheets & Keys',
    questions: 'Question Bank',
    quizzes: 'Tests & Quizzes',
    youtube: 'YouTube Lectures',
    storage: 'Files & Storage',
    students: 'Student Directory',
    memberships: 'Membership Plans',
    payments: 'MPA Payment Approvals',
    homepage: 'Homepage CMS',
    announcements: 'Announcements',
    seo: 'SEO & Meta Tags',
    design: 'Design & Branding',
    maintenance: 'Maintenance Mode',
    promotions: 'Festival & Diwali Free Mode',
    brainrot: 'Brainrot Mode',
    logs: 'Activity Logs',
    security: 'Security & Status',
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <AdminSidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        pendingPaymentsCount={pendingPaymentsCount}
        user={user}
        onNavigateHome={() => onNavigate('home')}
        onLogout={() => {
          logout();
          onNavigate('home');
        }}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3 min-w-0">
            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Breadcrumbs */}
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium truncate">
              <span>Admin</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-bold text-slate-900 truncate">{tabTitles[currentTab]}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Status Pill */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-[11px] text-slate-600 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Ansh Singh (Super Admin)</span>
            </div>

            {/* View Site Quick Link */}
            <button
              onClick={() => onNavigate('home')}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 transition border border-slate-200"
            >
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              Live Site
            </button>
          </div>
        </header>

        {/* Dynamic Tab Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {currentTab === 'overview' && (
            <AdminOverviewView
              stats={stats}
              onNavigateTab={setCurrentTab}
              onRefresh={loadAllData}
              isLoading={isLoading}
            />
          )}

          {currentTab === 'notes' && (
            <AdminNotesView
              resources={resources}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'worksheets' && (
            <AdminWorksheetsView
              worksheets={worksheets}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'questions' && (
            <AdminQuestionBankView
              questions={questions}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'quizzes' && (
            <AdminQuizzesView
              quizzes={quizzes}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'youtube' && (
            <AdminYouTubeView
              videos={videos}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'storage' && (
            <AdminStorageView
              files={storageFiles}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'students' && (
            <AdminStudentsView
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'memberships' && (
            <AdminMembershipsView
              settings={settings}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'payments' && (
            <AdminPaymentsView
              payments={payments}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'homepage' && (
            <AdminHomepageCmsView
              settings={settings}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'announcements' && (
            <AdminAnnouncementsView
              announcements={announcements}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'seo' && (
            <AdminSeoView
              settings={settings}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'design' && (
            <AdminDesignView
              settings={settings}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'maintenance' && (
            <AdminMaintenanceView
              settings={settings}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'promotions' && (
            <AdminPromotionsView
              settings={settings}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'brainrot' && (
            <AdminBrainrotView
              settings={settings}
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'logs' && (
            <AdminLogsView
              token={token}
              onRefresh={loadAllData}
            />
          )}

          {currentTab === 'security' && (
            <AdminSecurityView
              token={token}
              onRefresh={loadAllData}
            />
          )}
        </main>
      </div>
    </div>
  );
};

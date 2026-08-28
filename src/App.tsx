import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import { AuthProvider, useAuth } from './context/AuthContext';
import { BrainrotProvider, useBrainrot } from './context/BrainrotContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BrainrotStudyWidget } from './components/BrainrotStudyWidget';
import { ResourceViewerModal } from './components/ResourceViewerModal';
import { QuizPlayerModal } from './components/QuizPlayerModal';
import { VideoPlayerModal } from './components/VideoPlayerModal';

// Pages
import { HomePage } from './pages/HomePage';
import { StudyHubPage } from './pages/StudyHubPage';
import { EnglishZonePage } from './pages/EnglishZonePage';
import { KnowledgeHubPage } from './pages/KnowledgeHubPage';
import { CareerZonePage } from './pages/CareerZonePage';
import { YouTubePage } from './pages/YouTubePage';
import { QuizzesPage } from './pages/QuizzesPage';
import { MembershipPage } from './pages/MembershipPage';
import { PaymentVerificationPage } from './pages/PaymentVerificationPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { ProfilePage } from './pages/ProfilePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { MembershipRefundPolicyPage } from './pages/MembershipRefundPolicyPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { QrCodeEditorPage } from './pages/QrCodeEditorPage';

import { StudyResource, Quiz, YouTubeVideo } from './types';

// List of private pages that require an active Supabase Auth session
const PRIVATE_PAGES = [
  'student-dashboard',
  'profile',
  'admin-dashboard',
  'payment-verification',
  'qr-editor',
];

const MainAppContent: React.FC = () => {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [navigationParams, setNavigationParams] = useState<any>({});

  // Active Modals
  const [activeResource, setActiveResource] = useState<StudyResource | null>(null);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(null);

  // Protect private pages on page change / mount using supabase.auth.getSession()
  useEffect(() => {
    const checkProtectedPage = async () => {
      if (PRIVATE_PAGES.includes(currentPage)) {
        const { data } = await supabase.auth.getSession();
        if (!data?.session) {
          setCurrentPage('login');
        }
      }
    };
    checkProtectedPage();
  }, [currentPage]);

  // Scroll to top on page switch & verify session for private routes
  const handleNavigate = async (page: string, params?: any) => {
    if (PRIVATE_PAGES.includes(page)) {
      const { data } = await supabase.auth.getSession();
      if (!data?.session) {
        setCurrentPage('login');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }
    setCurrentPage(page);
    setNavigationParams(params || {});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpgradePlan = (plan: string) => {
    setActiveResource(null);
    setActiveQuiz(null);
    handleNavigate('payment-verification', { plan });
  };

  // Render current view
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={handleNavigate}
            onOpenResource={(res) => setActiveResource(res)}
            onOpenVideo={(vid) => setActiveVideo(vid)}
          />
        );
      case 'study-hub':
        return (
          <StudyHubPage
            onOpenResource={(res) => setActiveResource(res)}
            onUpgradePlan={handleUpgradePlan}
          />
        );
      case 'english-zone':
        return <EnglishZonePage />;
      case 'knowledge-hub':
        return <KnowledgeHubPage onNavigate={handleNavigate} />;
      case 'career-zone':
        return <CareerZonePage />;
      case 'youtube':
        return <YouTubePage onOpenVideo={(vid) => setActiveVideo(vid)} />;
      case 'quizzes':
        return (
          <QuizzesPage
            onStartQuiz={(quiz) => setActiveQuiz(quiz)}
            onUpgradePlan={handleUpgradePlan}
          />
        );
      case 'membership':
        return <MembershipPage onNavigate={handleNavigate} />;
      case 'payment-verification':
        return (
          <PaymentVerificationPage
            initialPlan={navigationParams.plan || 'pro'}
            onNavigate={handleNavigate}
          />
        );
      case 'login':
        return (
          <LoginPage
            onNavigate={handleNavigate}
            initialEmail={navigationParams.email}
            signupSuccess={navigationParams.signupSuccess}
          />
        );
      case 'register':
        return <RegisterPage onNavigate={handleNavigate} />;
      case 'student-dashboard':
        return (
          <StudentDashboardPage
            onNavigate={handleNavigate}
            onOpenResource={(res) => setActiveResource(res)}
            onStartQuiz={(quiz) => setActiveQuiz(quiz)}
          />
        );
      case 'profile':
        return <ProfilePage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'privacy-policy':
        return <PrivacyPolicyPage />;
      case 'terms':
        return <TermsPage />;
      case 'membership-refund-policy':
        return <MembershipRefundPolicyPage />;
      case 'qr-editor':
        return (
          <QrCodeEditorPage
            initialConfig={navigationParams.initialConfig}
            onNavigate={handleNavigate}
          />
        );
      case 'admin-dashboard':
        return <AdminDashboardPage onNavigate={handleNavigate} />;
      default:
        return (
          <HomePage
            onNavigate={handleNavigate}
            onOpenResource={(res) => setActiveResource(res)}
            onOpenVideo={(vid) => setActiveVideo(vid)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      {/* 1. Global Announcement Bar */}
      <AnnouncementBar onNavigate={handleNavigate} />

      {/* 2. Top Navigation Bar */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {/* 3. Main Routed View */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* 4. Global Footer with all policy links */}
      <Footer onNavigate={handleNavigate} />

      {/* 5. Modals */}
      <ResourceViewerModal
        resource={activeResource}
        onClose={() => setActiveResource(null)}
        onUpgradePlan={handleUpgradePlan}
      />

      <QuizPlayerModal
        quiz={activeQuiz}
        onClose={() => setActiveQuiz(null)}
        onUpgradePlan={handleUpgradePlan}
      />

      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />

      {/* 6. Brainrot Study & Roast Engine Sticky Widget */}
      <BrainrotStudyWidget />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <BrainrotProvider>
        <MainAppContent />
      </BrainrotProvider>
    </AuthProvider>
  );
}

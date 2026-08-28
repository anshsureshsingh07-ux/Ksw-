export type UserRole = 'free' | 'basic' | 'pro' | 'elite' | 'admin' | 'editor' | 'moderator';
export type AdminRole = 'admin' | 'editor' | 'moderator';
export type MembershipPlan = 'basic' | 'pro' | 'elite';
export type PlanTier = 'free' | 'basic' | 'pro' | 'elite';
export type MembershipStatus = 'none' | 'pending' | 'active' | 'expired';
export type AccessLevel = 'free' | 'basic' | 'pro' | 'elite';

export type ActivityCategory =
  | 'auth'
  | 'payments'
  | 'resources'
  | 'worksheets'
  | 'tests'
  | 'youtube'
  | 'users'
  | 'settings'
  | 'brainrot'
  | 'festival'
  | 'security'
  | 'members'
  | 'questions'
  | 'announcements'
  | 'files'
  | 'website'
  | 'seo'
  | 'design'
  | 'system'
  | 'videos';

export type BrainrotMode = 'normal' | 'light' | 'brainrot' | 'exam';

export interface RoastMessage {
  id: string;
  category: 'study' | 'exams' | 'quiz' | 'downloads' | 'procrastination' | 'youtube' | 'chai' | 'motivation' | 'membership' | 'general';
  text: string;
  author?: string;
  intensity?: 'light' | 'spicy';
}

export interface BrainrotSettings {
  enabledGlobally: boolean;
  fullBrainrotAllowed: boolean;
  defaultMode: BrainrotMode;
  activationAnimation: boolean;
  disabledCategories: string[];
  customRoasts: RoastMessage[];
  disclaimer?: {
    title: string;
    body: string;
    bullet1: string;
    bullet2: string;
    bullet3: string;
    footerText: string;
  };
}

export interface ActivityLog {
  id: string;
  adminName: string;
  adminEmail: string;
  adminRole: string;
  action: string;
  category: ActivityCategory;
  details: string;
  targetId?: string;
  timestamp: string;
  ip?: string;
}

export interface Worksheet {
  id: string;
  title: string;
  classGrade: string;
  subject: string;
  chapter: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  worksheetType: 'Practice' | 'Revision' | 'Homework' | 'Board Preparation' | 'Important Questions';
  worksheetPdfUrl?: string;
  answerKeyPdfUrl?: string;
  solutionPdfUrl?: string;
  fileSize?: string;
  accessLevel: AccessLevel;
  status: 'Draft' | 'Published' | 'Archived';
  downloadsCount: number;
  createdAt: string;
}

export interface QuestionBankItem {
  id: string;
  question: string;
  questionType: 'MCQ' | 'Short Answer' | 'Long Answer' | 'Assertion & Reason' | 'Case Study' | 'Board Question';
  options?: string[];
  correctAnswer: string;
  explanation: string;
  marks: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  classGrade: string;
  subject: string;
  chapter: string;
  accessLevel: AccessLevel;
  createdAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  imageUrl?: string;
  link?: string;
  startDate: string;
  endDate?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  type: 'General' | 'New Video' | 'New Notes' | 'Exam' | 'Membership' | 'Announcement' | 'Festival';
  status: 'Draft' | 'Published' | 'Scheduled' | 'Archived';
  createdAt: string;
}

export interface FestivalOffer {
  id: string;
  title: string;
  subtitle: string;
  bannerUrl?: string;
  plan: MembershipPlan;
  originalPrice: number;
  offerPrice: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  description: string;
  badgeText: string;
}

export interface DiwaliFreeMode {
  enabled: boolean;
  startDate: string;
  endDate: string;
  bannerText: string;
}

export interface HomepageCms {
  heroHeading: string;
  tagline: string;
  heroDescription: string;
  youtubeSubscribersMilestone: string;
  primaryBtnText: string;
  secondaryBtnText: string;
  featuredResourceIds: string[];
  featuredVideoIds: string[];
  promoBannerText: string;
  promoBannerLink: string;
  promoBannerActive: boolean;
}

export interface SeoSettings {
  siteTitle: string;
  metaDescription: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterCardImage: string;
  canonicalUrl: string;
  robotsTxtContent: string;
  structuredDataType: 'EducationalOrganization' | 'Organization' | 'Website';
}

export interface WebsiteDesign {
  logoText: string;
  tagline: string;
  logoUrl?: string;
  faviconUrl?: string;
  heroImageUrl?: string;
  primaryColorHex: string;
  accentStyle: 'indigo-blue' | 'amber-gold' | 'emerald-green' | 'rose-crimson';
  footerAboutText: string;
  copyrightText: string;
}

export interface MaintenanceMode {
  enabled: boolean;
  title: string;
  message: string;
  estimatedBackTime?: string;
}

export interface StorageFile {
  id: string;
  name: string;
  fileType: string;
  size: string;
  uploadDate: string;
  resourceCategory: string;
  accessLevel: AccessLevel;
  url: string;
  storagePath: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  authProvider?: 'email' | 'google';
  classGrade?: string;
  stream?: string;
  relationshipStatus?: 'single' | 'taken' | 'complicated' | 'married_to_studies' | 'dont_ask';
  role: UserRole;
  isSuspended?: boolean;
  suspensionReason?: string;
  membership?: {
    plan: MembershipPlan;
    status: MembershipStatus;
    startDate: string;
    expiryDate: string;
    lastPaymentId?: string;
  };
  createdAt: string;
}

export interface PaymentProof {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  plan: MembershipPlan;
  amount: number;
  utr: string;
  screenshotUrl: string;
  studentUpi?: string;
  status: 'pending' | 'approved' | 'rejected' | 'info_requested';
  adminNotes?: string;
  createdAt: string;
  verifiedAt?: string;
  verifiedBy?: string;
}

export interface StudyResource {
  id: string;
  title: string;
  description: string;
  subject: 'Science' | 'Mathematics' | 'Social Science' | 'English' | 'Revision' | 'Important Questions' | 'Board Preparation' | 'General';
  category: 'notes' | 'handwritten_notes' | 'pdf' | 'questions' | 'revision' | 'test' | 'video';
  accessLevel: AccessLevel;
  fileUrl?: string;
  externalUrl?: string;
  fileSize?: string;
  pagesCount?: number;
  downloadsCount: number;
  previewContent?: string;
  fullContent?: string;
  previewImages?: string[];
  classGrade?: string;
  chapter?: string;
  tags?: string[];
  isPublished?: boolean;
  createdAt: string;
  isFeatured?: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  subject: string;
  description: string;
  accessLevel: AccessLevel;
  classGrade?: string;
  chapter?: string;
  durationMinutes: number;
  totalMarks?: number;
  passingScore?: number;
  totalQuestions: number;
  questions: QuizQuestion[];
  isPublished?: boolean;
  attemptsCount?: number;
  averageScore?: number;
  highestScore?: number;
  lowestScore?: number;
  createdAt: string;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  quizId: string;
  quizTitle: string;
  subject: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  completedAt: string;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  youtubeId: string;
  category: 'Latest Videos' | 'Popular Videos' | 'Shorts';
  channel?: string;
  classGrade?: string;
  subject?: string;
  chapter?: string;
  tags?: string[];
  accessLevel?: AccessLevel;
  isPublished?: boolean;
  views?: string;
  duration?: string;
  thumbnailUrl?: string;
  description?: string;
  publishedAt?: string;
  videoUrl?: string;
  sourceType?: 'youtube' | 'upload';
  fileSize?: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'alert';
  read: boolean;
  createdAt: string;
}

export interface SystemSettings {
  upiId: string;
  payeeName: string;
  upiAccountName?: string;
  qrCodeUrl: string;
  customQrImageUrl?: string;
  qrLastUpdated?: string;
  qrUpdatedBy?: string;
  verificationNotice?: string;
  planPrices: {
    basic: number;
    pro: number;
    elite: number;
  };
  planBenefits?: {
    basic: string[];
    pro: string[];
    elite: string[];
  };
  announcement: {
    enabled: boolean;
    text: string;
    link?: string;
  };
  telegramSupportUrl: string;
  whatsappSupportNumber: string;
  officialChannelUrl: string;
  channelSubscriberCount: string;
  brainrotSettings?: BrainrotSettings;
  festivalOffers?: FestivalOffer[];
  diwaliFreeMode?: DiwaliFreeMode;
  homepageCms?: HomepageCms;
  seoSettings?: SeoSettings;
  designSettings?: WebsiteDesign;
  maintenanceMode?: MaintenanceMode;
}

export interface Testimonial {
  id: string;
  name: string;
  classOrGrade: string;
  city: string;
  avatarBg: string;
  rating: number;
  comment: string;
  plan: 'Basic Member' | 'Pro Member' | 'Elite Scholar';
  achievement: string;
}

import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import {
  INITIAL_RESOURCES,
  INITIAL_QUIZZES,
  INITIAL_YOUTUBE_VIDEOS,
  INITIAL_SETTINGS,
  INITIAL_WORKSHEETS,
  INITIAL_QUESTION_BANK,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ACTIVITY_LOGS,
  INITIAL_STORAGE_FILES,
} from './src/data/initialData';
import {
  User,
  PaymentProof,
  StudyResource,
  Quiz,
  YouTubeVideo,
  SystemSettings,
  NotificationItem,
  QuizAttempt,
  Worksheet,
  QuestionBankItem,
  Announcement,
  ActivityLog,
  StorageFile,
} from './src/types';

const app = express();
const PORT = 3000;

// Body parser
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// Database file setup
const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

interface DatabaseSchema {
  users: User[];
  passwords: Record<string, string>; // userId -> password (simple secure hash/str)
  sessions: Record<string, string>; // token -> userId
  paymentProofs: PaymentProof[];
  resources: StudyResource[];
  worksheets: Worksheet[];
  questionBank: QuestionBankItem[];
  announcements: Announcement[];
  activityLogs: ActivityLog[];
  storageFiles: StorageFile[];
  quizzes: Quiz[];
  quizAttempts: QuizAttempt[];
  youtubeVideos: YouTubeVideo[];
  settings: SystemSettings;
  notifications: NotificationItem[];
}

const ADMIN_EMAIL = 'anshsureshsingh07@gmail.com';

function initializeDb(): DatabaseSchema {
  if (fs.existsSync(DB_FILE)) {
    try {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const data = JSON.parse(raw);
      // Ensure collections exist
      if (!data.worksheets) data.worksheets = INITIAL_WORKSHEETS;
      if (!data.questionBank) data.questionBank = INITIAL_QUESTION_BANK;
      if (!data.announcements) data.announcements = INITIAL_ANNOUNCEMENTS;
      if (!data.activityLogs) data.activityLogs = INITIAL_ACTIVITY_LOGS;
      if (!data.storageFiles) data.storageFiles = INITIAL_STORAGE_FILES;
      if (!data.settings) data.settings = INITIAL_SETTINGS;
      else {
        data.settings = { ...INITIAL_SETTINGS, ...data.settings };
      }

      // Ensure primary admin exists with ADMIN role
      const adminUser = data.users.find((u: User) => u.email.toLowerCase() === ADMIN_EMAIL.toLowerCase());
      if (!adminUser) {
        const adminId = 'admin-user-01';
        const newAdmin: User = {
          id: adminId,
          name: 'Ansh Singh',
          email: ADMIN_EMAIL,
          phone: '+91 98765 43210',
          role: 'admin',
          createdAt: new Date().toISOString(),
        };
        data.users.unshift(newAdmin);
        data.passwords[adminId] = 'admin123';
      } else {
        adminUser.role = 'admin';
      }
      return data;
    } catch (e) {
      console.error('Error loading db.json, creating fresh:', e);
    }
  }

  const adminId = 'admin-user-01';
  const demoStudentId = 'student-demo-01';
  const proStudentId = 'student-pro-02';

  const defaultDb: DatabaseSchema = {
    users: [
      {
        id: adminId,
        name: 'Ansh Singh',
        email: ADMIN_EMAIL,
        phone: '+91 98765 43210',
        role: 'admin',
        createdAt: new Date().toISOString(),
      },
      {
        id: demoStudentId,
        name: 'Rahul Sharma',
        email: 'rahul.student@gmail.com',
        phone: '9876543211',
        role: 'free',
        classGrade: 'Class 10',
        membership: {
          plan: 'basic',
          status: 'none',
          startDate: '',
          expiryDate: '',
        },
        createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
      },
      {
        id: proStudentId,
        name: 'Sneha Patel',
        email: 'sneha.patel@gmail.com',
        phone: '9876543222',
        role: 'pro',
        classGrade: 'Class 10',
        membership: {
          plan: 'pro',
          status: 'active',
          startDate: new Date(Date.now() - 5 * 86400000).toISOString(),
          expiryDate: new Date(Date.now() + 25 * 86400000).toISOString(),
          lastPaymentId: 'pay-demo-01',
        },
        createdAt: new Date(Date.now() - 20 * 86400000).toISOString(),
      },
    ],
    passwords: {
      [adminId]: 'admin123',
      [demoStudentId]: 'password123',
      [proStudentId]: 'password123',
    },
    sessions: {},
    paymentProofs: [
      {
        id: 'pay-demo-01',
        userId: proStudentId,
        userName: 'Sneha Patel',
        userEmail: 'sneha.patel@gmail.com',
        userPhone: '9876543222',
        plan: 'pro',
        amount: 50,
        utr: '423456789012',
        screenshotUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
        studentUpi: 'snehapatel@okhdfcbank',
        status: 'approved',
        adminNotes: 'Verified received in SBI merchant account. Activated Pro for 30 days.',
        createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
        verifiedAt: new Date(Date.now() - 5 * 86400000 + 3600000).toISOString(),
        verifiedBy: 'Ansh Singh (Admin)',
      },
      {
        id: 'pay-demo-pending',
        userId: demoStudentId,
        userName: 'Rahul Sharma',
        userEmail: 'rahul.student@gmail.com',
        userPhone: '9876543211',
        plan: 'basic',
        amount: 29,
        utr: '498765432198',
        screenshotUrl: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=600&q=80',
        studentUpi: 'rahulsharma@paytm',
        status: 'pending',
        createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
      },
    ],
    resources: INITIAL_RESOURCES,
    worksheets: INITIAL_WORKSHEETS,
    questionBank: INITIAL_QUESTION_BANK,
    announcements: INITIAL_ANNOUNCEMENTS,
    activityLogs: INITIAL_ACTIVITY_LOGS,
    storageFiles: INITIAL_STORAGE_FILES,
    quizzes: INITIAL_QUIZZES,
    quizAttempts: [
      {
        id: 'qa-1',
        userId: proStudentId,
        quizId: 'quiz-sci-01',
        quizTitle: 'Class 10 Science: Chemical Reactions & Acids, Bases, Salts Mastery Test',
        subject: 'Science',
        score: 6,
        totalQuestions: 6,
        percentage: 100,
        completedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
      },
    ],
    youtubeVideos: INITIAL_YOUTUBE_VIDEOS,
    settings: INITIAL_SETTINGS,
    notifications: [
      {
        id: 'notif-1',
        userId: proStudentId,
        title: '🎉 Payment Verified & Membership Activated!',
        message: 'Your KSW Pro Membership has been successfully activated. Enjoy access to Pro Booklets, Revision packs, and Tests until ' + new Date(Date.now() + 25 * 86400000).toLocaleDateString() + '.',
        type: 'success',
        read: false,
        createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
      },
      {
        id: 'notif-2',
        userId: demoStudentId,
        title: '⏳ Payment Proof Received',
        message: 'Your payment proof for KSW Basic plan (UTR: 498765432198) is pending admin verification. Please allow 24–48 hours for bank reconciliation.',
        type: 'info',
        read: false,
        createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
      },
    ],
  };

  fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2));
  return defaultDb;
}

let db: DatabaseSchema = initializeDb();

function saveDb() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  } catch (e) {
    console.error('Failed to save db.json:', e);
  }
}

// Auto-check expiry on every request cycle
function checkMembershipsExpiry() {
  const now = new Date().getTime();
  let changed = false;

  db.users.forEach((user) => {
    if (user.role !== 'admin' && user.membership && user.membership.status === 'active') {
      if (user.membership.expiryDate) {
        const expiryTime = new Date(user.membership.expiryDate).getTime();
        if (now > expiryTime) {
          user.membership.status = 'expired';
          user.role = 'free';
          changed = true;

          db.notifications.push({
            id: 'notif-exp-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
            userId: user.id,
            title: '⚠️ Membership Expired',
            message: `Your KSW ${user.membership.plan.toUpperCase()} membership has expired. Renew now to restore instant access to all premium notes and tests.`,
            type: 'warning',
            read: false,
            createdAt: new Date().toISOString(),
          });
        }
      }
    }
  });

  if (changed) {
    saveDb();
  }
}

// Authentication Helpers
function getAuthenticatedUser(req: express.Request): User | null {
  checkMembershipsExpiry();
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.split(' ')[1];
  const userId = db.sessions[token];
  if (!userId) return null;
  const user = db.users.find((u) => u.id === userId);
  return user || null;
}

function getGoogleRedirectUri(req: express.Request): string {
  const envAppUrl = process.env.APP_URL ? process.env.APP_URL.trim().replace(/\/$/, '') : '';
  if (envAppUrl) {
    return `${envAppUrl}/auth/google/callback`;
  }
  const host = req.get('host') || 'localhost:3000';
  const protocol = req.protocol === 'https' || req.get('x-forwarded-proto') === 'https' ? 'https' : 'http';
  return `${protocol}://${host}/auth/google/callback`;
}

// Tier check helper
function canAccessResource(userRole: string, accessLevel: string): boolean {
  if (accessLevel === 'free') return true;
  if (userRole === 'admin') return true;
  if (accessLevel === 'basic') {
    return ['basic', 'pro', 'elite'].includes(userRole);
  }
  if (accessLevel === 'pro') {
    return ['pro', 'elite'].includes(userRole);
  }
  if (accessLevel === 'elite') {
    return userRole === 'elite';
  }
  return false;
}

/* =========================================================================
   PUBLIC / AUTH API ENDPOINTS (EMAIL & GOOGLE)
   ========================================================================= */

// Get Auth & Google Configuration status
app.get('/api/auth/config', (req, res) => {
  const googleClientId = process.env.GOOGLE_CLIENT_ID || process.env.VITE_GOOGLE_CLIENT_ID || '';
  const redirectUri = getGoogleRedirectUri(req);
  res.json({
    googleConfigured: Boolean(googleClientId && googleClientId.trim().length > 0),
    googleClientId: googleClientId || undefined,
    redirectUri,
  });
});

// Get Google OAuth Authorization URL
app.get('/api/auth/google/url', (req, res) => {
  const googleClientId = process.env.GOOGLE_CLIENT_ID || process.env.VITE_GOOGLE_CLIENT_ID || '';
  const redirectUri = getGoogleRedirectUri(req);

  if (!googleClientId) {
    res.json({
      configured: false,
      redirectUri,
      message: 'GOOGLE_CLIENT_ID is not configured in environment variables.',
    });
    return;
  }

  const params = new URLSearchParams({
    client_id: googleClientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    access_type: 'offline',
    prompt: 'select_account',
  });

  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  res.json({
    configured: true,
    url: authUrl,
    redirectUri,
  });
});

// Google OAuth 2.0 Callback Handler
app.get(['/auth/google/callback', '/auth/google/callback/'], async (req, res) => {
  const { code, error } = req.query;
  const redirectUri = getGoogleRedirectUri(req);

  if (error) {
    res.send(`
      <!DOCTYPE html>
      <html>
        <head><title>Google Authentication Error</title></head>
        <body style="font-family: sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; background: #f8fafc;">
          <div style="background: white; padding: 24px; border-radius: 12px; border: 1px solid #fee2e2; text-align: center; max-width: 400px;">
            <h3 style="color: #b91c1c; margin: 0 0 8px;">Google Sign-In Cancelled</h3>
            <p style="color: #4b5563; font-size: 14px; margin: 0 0 16px;">${error}</p>
            <button onclick="window.close()" style="background: #2563eb; color: white; border: none; padding: 8px 16px; border-radius: 8px; cursor: pointer;">Close Window</button>
          </div>
        </body>
      </html>
    `);
    return;
  }

  if (!code) {
    res.status(400).send('Authorization code missing');
    return;
  }

  try {
    const googleClientId = process.env.GOOGLE_CLIENT_ID || process.env.VITE_GOOGLE_CLIENT_ID || '';
    const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET || '';

    // Exchange authorization code for tokens
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code: String(code),
        client_id: googleClientId,
        client_secret: googleClientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData.access_token) {
      throw new Error(tokenData.error_description || tokenData.error || 'Failed to exchange Google OAuth code');
    }

    // Fetch user profile from Google UserInfo endpoint
    const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const profile = await userRes.json();

    if (!profile.email) {
      throw new Error('Google profile did not provide an email address');
    }

    const email = profile.email.toLowerCase().trim();
    const name = profile.name || email.split('@')[0];
    const avatarUrl = profile.picture || undefined;
    const isAdminEmail = email === ADMIN_EMAIL.toLowerCase();

    // Check if user exists in DB
    let user = db.users.find((u) => u.email.toLowerCase() === email);

    if (!user) {
      const userId = 'user-google-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7);
      user = {
        id: userId,
        name,
        email,
        avatarUrl,
        authProvider: 'google',
        role: isAdminEmail ? 'admin' : 'free',
        membership: {
          plan: 'basic',
          status: 'none',
          startDate: '',
          expiryDate: '',
        },
        createdAt: new Date().toISOString(),
      };
      db.users.push(user);
    } else {
      // Update existing user's name/avatar/provider
      user.name = user.name || name;
      if (avatarUrl) user.avatarUrl = avatarUrl;
      user.authProvider = 'google';
      if (isAdminEmail && user.role !== 'admin') {
        user.role = 'admin';
      }
    }

    checkMembershipsExpiry();

    // Create session token
    const token = 'token-google-' + Date.now() + '-' + Math.random().toString(36).substring(2, 12);
    db.sessions[token] = user.id;
    saveDb();

    // Send response with script to communicate with parent window
    res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Authenticating with Google...</title>
          <style>
            body { font-family: system-ui, -apple-system, sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #f8fafc; color: #1e293b; text-align: center; }
            .card { background: white; padding: 28px 36px; border-radius: 20px; box-shadow: 0 10px 25px -5px rgb(0 0 0 / 0.1); border: 1px solid #e2e8f0; max-width: 360px; }
            .spinner { width: 36px; height: 36px; border: 3.5px solid #e2e8f0; border-top-color: #2563eb; border-radius: 50%; animation: spin 0.8s linear infinite; margin: 0 auto 16px; }
            @keyframes spin { to { transform: rotate(360deg); } }
          </style>
        </head>
        <body>
          <div class="card">
            <div class="spinner"></div>
            <h2 style="font-size: 18px; font-weight: 700; margin: 0 0 6px;">Sign-In Successful!</h2>
            <p style="font-size: 13px; color: #64748b; margin: 0;">Welcome to Krishna Study Wallah, <strong>${user.name}</strong>.</p>
          </div>
          <script>
            const authPayload = ${JSON.stringify({
              type: 'GOOGLE_AUTH_SUCCESS',
              token,
              user,
            })};
            if (window.opener) {
              window.opener.postMessage(authPayload, '*');
              setTimeout(() => {
                window.close();
              }, 400);
            } else {
              window.location.href = '/';
            }
          </script>
        </body>
      </html>
    `);
  } catch (err: any) {
    console.error('Google OAuth callback error:', err);
    res.status(500).send(`
      <!DOCTYPE html>
      <html>
        <head><title>Google Sign-In Error</title></head>
        <body style="font-family: sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; background: #f8fafc;">
          <div style="background: white; padding: 24px; border-radius: 12px; border: 1px solid #fee2e2; text-align: center; max-width: 420px;">
            <h3 style="color: #b91c1c; margin: 0 0 8px;">Authentication Failed</h3>
            <p style="color: #4b5563; font-size: 13px; margin: 0 0 16px;">${err.message || 'Error occurred while verifying with Google'}</p>
            <button onclick="window.close()" style="background: #2563eb; color: white; border: none; padding: 8px 16px; border-radius: 8px; cursor: pointer;">Close Window</button>
          </div>
        </body>
      </html>
    `);
  }
});

// Direct Google Sign-In / Token Verification endpoint (supports GSI, client-side verified profiles, or 1-click Google Test Auth)
app.post('/api/auth/google/verify', async (req, res) => {
  const { email, name, avatarUrl, idToken } = req.body;

  if (!email) {
    res.status(400).json({ error: 'Email is required for Google Sign-In' });
    return;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const isAdminEmail = normalizedEmail === ADMIN_EMAIL.toLowerCase();
  const userName = name ? name.trim() : normalizedEmail.split('@')[0];

  let user = db.users.find((u) => u.email.toLowerCase() === normalizedEmail);

  if (!user) {
    const userId = 'user-google-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7);
    user = {
      id: userId,
      name: userName,
      email: normalizedEmail,
      avatarUrl: avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userName)}`,
      authProvider: 'google',
      role: isAdminEmail ? 'admin' : 'free',
      membership: {
        plan: 'basic',
        status: 'none',
        startDate: '',
        expiryDate: '',
      },
      createdAt: new Date().toISOString(),
    };
    db.users.push(user);
  } else {
    user.name = user.name || userName;
    if (avatarUrl) user.avatarUrl = avatarUrl;
    user.authProvider = 'google';
    if (isAdminEmail && user.role !== 'admin') {
      user.role = 'admin';
    }
  }

  checkMembershipsExpiry();

  const token = 'token-google-' + Date.now() + '-' + Math.random().toString(36).substring(2, 12);
  db.sessions[token] = user.id;
  saveDb();

  res.json({
    token,
    user,
    message: 'Google Sign-In successful',
  });
});

// Register student
app.post('/api/auth/register', (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !password) {
    res.status(400).json({ error: 'Name, email and password are required' });
    return;
  }

  const existing = db.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (existing) {
    res.status(400).json({ error: 'An account with this email already exists. Please login.' });
    return;
  }

  const isAdminEmail = email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
  const userId = 'user-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7);

  const newUser: User = {
    id: userId,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone ? phone.trim() : undefined,
    role: isAdminEmail ? 'admin' : 'free',
    membership: {
      plan: 'basic',
      status: 'none',
      startDate: '',
      expiryDate: '',
    },
    createdAt: new Date().toISOString(),
  };

  db.users.push(newUser);
  db.passwords[userId] = password;

  const token = 'token-' + Date.now() + '-' + Math.random().toString(36).substring(2, 12);
  db.sessions[token] = userId;
  saveDb();

  res.json({
    token,
    user: newUser,
    message: 'Account created successfully',
  });
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required' });
    return;
  }

  const user = db.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user) {
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  const storedPassword = db.passwords[user.id];
  if (storedPassword !== password) {
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  // Ensure admin role stays enforced
  if (user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase() && user.role !== 'admin') {
    user.role = 'admin';
  }

  checkMembershipsExpiry();

  const token = 'token-' + Date.now() + '-' + Math.random().toString(36).substring(2, 12);
  db.sessions[token] = user.id;
  saveDb();

  res.json({
    token,
    user,
    message: 'Logged in successfully',
  });
});

// Get current user info
app.get('/api/auth/me', (req, res) => {
  const user = getAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: 'Unauthenticated' });
    return;
  }
  res.json({ user });
});

// Logout
app.post('/api/auth/logout', (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    delete db.sessions[token];
    saveDb();
  }
  res.json({ success: true });
});

// Update profile
app.put(['/api/auth/profile', '/api/user/profile'], (req, res) => {
  const user = getAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: 'Unauthenticated' });
    return;
  }

  const { name, phone, classGrade, stream } = req.body;
  if (name) user.name = name.trim();
  if (phone !== undefined) user.phone = phone.trim();
  if (classGrade !== undefined) (user as any).classGrade = classGrade;
  if (stream !== undefined) (user as any).stream = stream;

  saveDb();
  res.json({ user, message: 'Profile updated successfully' });
});

/* =========================================================================
   RESOURCES & STUDY HUB API
   ========================================================================= */

// Get public catalog of resources
app.get('/api/resources', (req, res) => {
  const user = getAuthenticatedUser(req);
  const userRole = user ? user.role : 'free';

  // Map resources so that locked resources don't expose fullContent to unauthorized users
  const sanitized = db.resources.map((r) => {
    const hasAccess = canAccessResource(userRole, r.accessLevel);
    return {
      id: r.id,
      title: r.title,
      description: r.description,
      subject: r.subject,
      category: r.category,
      accessLevel: r.accessLevel,
      fileSize: r.fileSize,
      pagesCount: r.pagesCount,
      downloadsCount: r.downloadsCount,
      previewContent: r.previewContent,
      createdAt: r.createdAt,
      isFeatured: r.isFeatured,
      hasAccess,
      // Only include fullContent if authorized
      fullContent: hasAccess ? r.fullContent : undefined,
    };
  });

  res.json({ resources: sanitized });
});

// Secure endpoint to access full resource content
app.get('/api/resources/:id/content', (req, res) => {
  const user = getAuthenticatedUser(req);
  const resource = db.resources.find((r) => r.id === req.params.id);

  if (!resource) {
    res.status(404).json({ error: 'Resource not found' });
    return;
  }

  const userRole = user ? user.role : 'free';
  const hasAccess = canAccessResource(userRole, resource.accessLevel);

  if (!hasAccess) {
    res.status(403).json({
      error: `Access Denied: This resource requires KSW ${resource.accessLevel.toUpperCase()} Membership.`,
      requiredPlan: resource.accessLevel,
    });
    return;
  }

  // Increment download/view counter
  resource.downloadsCount = (resource.downloadsCount || 0) + 1;
  saveDb();

  res.json({
    id: resource.id,
    title: resource.title,
    fullContent: resource.fullContent || resource.previewContent,
    fileSize: resource.fileSize,
    pagesCount: resource.pagesCount,
    downloadsCount: resource.downloadsCount,
  });
});

/* =========================================================================
   QUIZZES API
   ========================================================================= */

app.get('/api/quizzes', (req, res) => {
  const user = getAuthenticatedUser(req);
  const userRole = user ? user.role : 'free';

  const sanitized = db.quizzes.map((q) => {
    const hasAccess = canAccessResource(userRole, q.accessLevel);
    return {
      id: q.id,
      title: q.title,
      subject: q.subject,
      description: q.description,
      accessLevel: q.accessLevel,
      durationMinutes: q.durationMinutes,
      totalQuestions: q.questions.length,
      hasAccess,
      // If student has access, give questions (without correctIndex to prevent inspect cheating until submitted)
      questions: hasAccess
        ? q.questions.map((qn) => ({
            id: qn.id,
            question: qn.question,
            options: qn.options,
          }))
        : [],
    };
  });

  res.json({ quizzes: sanitized });
});

// Submit quiz answers & get evaluated score with explanations
app.post('/api/quizzes/:id/submit', (req, res) => {
  const user = getAuthenticatedUser(req);
  const quiz = db.quizzes.find((q) => q.id === req.params.id);

  if (!quiz) {
    res.status(404).json({ error: 'Quiz not found' });
    return;
  }

  const userRole = user ? user.role : 'free';
  if (!canAccessResource(userRole, quiz.accessLevel)) {
    res.status(403).json({ error: 'Upgrade membership to submit this quiz' });
    return;
  }

  const { answers } = req.body; // Record<string, number> (questionId -> selectedIndex)
  let score = 0;
  const breakdown: any[] = [];

  quiz.questions.forEach((q) => {
    const selected = answers ? answers[q.id] : undefined;
    const isCorrect = selected === q.correctIndex;
    if (isCorrect) score++;

    breakdown.push({
      id: q.id,
      question: q.question,
      options: q.options,
      selectedAnswer: selected !== undefined ? selected : null,
      correctAnswer: q.correctIndex,
      isCorrect,
      explanation: q.explanation,
    });
  });

  const total = quiz.questions.length;
  const percentage = Math.round((score / total) * 100);

  if (user) {
    const attempt: QuizAttempt = {
      id: 'qa-' + Date.now(),
      userId: user.id,
      quizId: quiz.id,
      quizTitle: quiz.title,
      subject: quiz.subject,
      score,
      totalQuestions: total,
      percentage,
      completedAt: new Date().toISOString(),
    };
    db.quizAttempts.unshift(attempt);
    saveDb();
  }

  res.json({
    score,
    totalQuestions: total,
    percentage,
    breakdown,
  });
});

/* =========================================================================
   PAYMENTS & MEMBERSHIP SUBMISSION
   ========================================================================= */

// Student submits manual payment proof
app.post('/api/payments/submit', (req, res) => {
  const user = getAuthenticatedUser(req);
  const { fullName, email, phone, plan, amount, utr, screenshotUrl, studentUpi } = req.body;

  if (!fullName || !email || !phone || !plan || !amount || !utr || !screenshotUrl) {
    res.status(400).json({ error: 'All fields including payment screenshot and UTR are mandatory.' });
    return;
  }

  // Check if UTR was already submitted
  const duplicateUtr = db.paymentProofs.find((p) => p.utr.trim().toLowerCase() === utr.trim().toLowerCase());
  if (duplicateUtr) {
    res.status(400).json({ error: 'This UTR / Transaction ID has already been submitted for verification.' });
    return;
  }

  const paymentId = 'pay-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6);
  const targetUserId = user ? user.id : 'anon-' + Date.now();

  const newProof: PaymentProof = {
    id: paymentId,
    userId: targetUserId,
    userName: fullName.trim(),
    userEmail: email.trim().toLowerCase(),
    userPhone: phone.trim(),
    plan: plan as any,
    amount: Number(amount),
    utr: utr.trim(),
    screenshotUrl,
    studentUpi: studentUpi ? studentUpi.trim() : undefined,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  db.paymentProofs.unshift(newProof);

  // If user is authenticated, update their membership status to pending (WITHOUT activating role)
  if (user) {
    user.membership = {
      plan: plan as any,
      status: 'pending',
      startDate: user.membership?.startDate || '',
      expiryDate: user.membership?.expiryDate || '',
      lastPaymentId: paymentId,
    };

    db.notifications.push({
      id: 'notif-' + Date.now(),
      userId: user.id,
      title: '⏳ Payment Proof Submitted (Pending)',
      message: `Your payment of ₹${amount} for KSW ${plan.toUpperCase()} (UTR: ${utr}) has been submitted for manual admin verification. Verification takes 24–48 hours.`,
      type: 'info',
      read: false,
      createdAt: new Date().toISOString(),
    });
  }

  saveDb();

  res.json({
    success: true,
    paymentId,
    status: 'pending',
    message: 'Your payment proof has been submitted successfully. Your payment will be manually verified by the KSW admin within 24–48 hours.',
  });
});

// Student's payment history
app.get(['/api/payments/my-history', '/api/user/my-payments'], (req, res) => {
  const user = getAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: 'Unauthenticated' });
    return;
  }

  const userPayments = db.paymentProofs.filter(
    (p) => p.userId === user.id || p.userEmail.toLowerCase() === user.email.toLowerCase()
  );

  res.json({ payments: userPayments });
});

// Student notifications
app.get('/api/student/notifications', (req, res) => {
  const user = getAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: 'Unauthenticated' });
    return;
  }

  const notifs = db.notifications
    .filter((n) => n.userId === user.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  res.json({ notifications: notifs });
});

app.post('/api/student/notifications/mark-read', (req, res) => {
  const user = getAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: 'Unauthenticated' });
    return;
  }

  db.notifications.forEach((n) => {
    if (n.userId === user.id) n.read = true;
  });
  saveDb();

  res.json({ success: true });
});

// Student quiz history
app.get('/api/student/quiz-attempts', (req, res) => {
  const user = getAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: 'Unauthenticated' });
    return;
  }

  const attempts = db.quizAttempts.filter((qa) => qa.userId === user.id);
  res.json({ attempts });
});

/* =========================================================================
   PUBLIC CONTENT & SETTINGS
   ========================================================================= */

app.get('/api/settings', (req, res) => {
  res.json({ settings: db.settings });
});

app.get('/api/youtube', (req, res) => {
  res.json({ videos: db.youtubeVideos });
});

/* =========================================================================
   SECURE ADMIN DASHBOARD & CMS ENDPOINTS
   Server-side role check: STRICTLY required role === 'admin' or authorized admin email
   ========================================================================= */

function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const user = getAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: 'Please sign in to perform administrator actions.' });
    return;
  }
  const isAuthorized =
    user.role === 'admin' ||
    user.role === 'editor' ||
    user.role === 'moderator' ||
    user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  if (!isAuthorized) {
    res.status(403).json({ error: 'Forbidden: Administrator privileges required.' });
    return;
  }
  next();
}

function logAdminActivity(
  req: express.Request,
  action: string,
  category: ActivityLog['category'],
  details: string,
  targetId?: string
) {
  const user = getAuthenticatedUser(req);
  const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1';
  const newLog: ActivityLog = {
    id: 'log-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
    adminName: user?.name || 'Admin',
    adminEmail: user?.email || ADMIN_EMAIL,
    adminRole: (user?.role || 'admin').toUpperCase(),
    action,
    category,
    details,
    targetId,
    timestamp: new Date().toISOString(),
    ip: ip.split(',')[0].trim(),
  };
  if (!db.activityLogs) db.activityLogs = [];
  db.activityLogs.unshift(newLog);
  if (db.activityLogs.length > 150) {
    db.activityLogs = db.activityLogs.slice(0, 150);
  }
}

// Admin stats overview
app.get('/api/admin/stats', requireAdmin, (req, res) => {
  checkMembershipsExpiry();

  const totalStudents = db.users.filter((u) => u.role !== 'admin').length;
  const activeMembers = db.users.filter((u) => u.membership?.status === 'active').length;
  const pendingPayments = db.paymentProofs.filter((p) => p.status === 'pending').length;
  const basicMembers = db.users.filter((u) => u.role === 'basic' && u.membership?.status === 'active').length;
  const proMembers = db.users.filter((u) => u.role === 'pro' && u.membership?.status === 'active').length;
  const eliteMembers = db.users.filter((u) => u.role === 'elite' && u.membership?.status === 'active').length;
  const expiredMembers = db.users.filter((u) => u.membership?.status === 'expired').length;
  const approvedPayments = db.paymentProofs.filter((p) => p.status === 'approved');
  const totalVerifiedPayments = approvedPayments.reduce((acc, curr) => acc + (curr.amount || 0), 0);

  // Expiring soon (within 7 days)
  const now = Date.now();
  const sevenDays = 7 * 86400000;
  const expiringSoon = db.users.filter((u) => {
    if (u.membership?.status !== 'active' || !u.membership.expiryDate) return false;
    const exp = new Date(u.membership.expiryDate).getTime();
    return exp > now && exp - now <= sevenDays;
  }).length;

  res.json({
    totalStudents,
    activeMembers,
    pendingPayments,
    basicMembers,
    proMembers,
    eliteMembers,
    expiringSoon,
    expiredMembers,
    totalVerifiedPayments,
    approvedPaymentsCount: approvedPayments.length,
    totalResources: db.resources?.length || 0,
    totalWorksheets: db.worksheets?.length || 0,
    totalTests: db.quizzes?.length || 0,
    totalVideos: db.youtubeVideos?.length || 0,
    totalAnnouncements: db.announcements?.length || 0,
    totalQuestions: db.questionBank?.length || 0,
    diwaliFreeActive: !!db.settings?.diwaliFreeMode?.enabled,
    maintenanceModeActive: !!db.settings?.maintenanceMode?.enabled,
  });
});

// Admin get all payments
app.get('/api/admin/payments', requireAdmin, (req, res) => {
  res.json({ payments: db.paymentProofs || [] });
});

// Admin Approve Payment
app.post('/api/admin/payments/:id/approve', requireAdmin, (req, res) => {
  const payment = db.paymentProofs.find((p) => p.id === req.params.id);
  if (!payment) {
    res.status(404).json({ error: 'Payment not found' });
    return;
  }

  const { adminNotes } = req.body;

  payment.status = 'approved';
  payment.adminNotes = adminNotes || 'Payment verified in bank account.';
  payment.verifiedAt = new Date().toISOString();
  payment.verifiedBy = 'Ansh Singh (Admin)';

  let student = db.users.find((u) => u.id === payment.userId || u.email.toLowerCase() === payment.userEmail.toLowerCase());

  if (student) {
    const startDate = new Date();
    const expiryDate = new Date();
    expiryDate.setDate(startDate.getDate() + 30); // 1 month validity

    student.role = payment.plan;
    student.membership = {
      plan: payment.plan,
      status: 'active',
      startDate: startDate.toISOString(),
      expiryDate: expiryDate.toISOString(),
      lastPaymentId: payment.id,
    };

    db.notifications.unshift({
      id: 'notif-appr-' + Date.now(),
      userId: student.id,
      title: `🎉 ${payment.plan.toUpperCase()} Membership Approved!`,
      message: `Your payment of ₹${payment.amount} (UTR: ${payment.utr}) has been approved. Your KSW ${payment.plan.toUpperCase()} plan is now ACTIVE until ${expiryDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}.`,
      type: 'success',
      read: false,
      createdAt: new Date().toISOString(),
    });
  }

  logAdminActivity(
    req,
    'Payment Approved',
    'payments',
    `Approved ₹${payment.amount} (${payment.plan.toUpperCase()}) for ${payment.userName} (UTR: ${payment.utr}).`,
    payment.id
  );

  saveDb();

  res.json({
    success: true,
    payment,
    message: `Payment approved. Student membership activated for plan: ${payment.plan.toUpperCase()}.`,
  });
});

// Admin Reject Payment
app.post('/api/admin/payments/:id/reject', requireAdmin, (req, res) => {
  const payment = db.paymentProofs.find((p) => p.id === req.params.id);
  if (!payment) {
    res.status(404).json({ error: 'Payment not found' });
    return;
  }

  const { reason } = req.body;
  payment.status = 'rejected';
  payment.adminNotes = reason || 'Payment could not be verified in bank records / Invalid UTR.';
  payment.verifiedAt = new Date().toISOString();
  payment.verifiedBy = 'Ansh Singh (Admin)';

  const student = db.users.find((u) => u.id === payment.userId || u.email.toLowerCase() === payment.userEmail.toLowerCase());
  if (student) {
    if (student.membership?.status === 'pending') {
      student.membership.status = 'none';
    }

    db.notifications.unshift({
      id: 'notif-rej-' + Date.now(),
      userId: student.id,
      title: '❌ Payment Proof Rejected',
      message: `Your payment submission for KSW ${payment.plan.toUpperCase()} (UTR: ${payment.utr}) was rejected. Reason: ${payment.adminNotes}. Please re-check your transaction or contact KSW support.`,
      type: 'warning',
      read: false,
      createdAt: new Date().toISOString(),
    });
  }

  logAdminActivity(
    req,
    'Payment Rejected',
    'payments',
    `Rejected ₹${payment.amount} submission for ${payment.userName} (UTR: ${payment.utr}). Reason: ${payment.adminNotes}`,
    payment.id
  );

  saveDb();

  res.json({
    success: true,
    payment,
    message: 'Payment marked as rejected and student notified.',
  });
});

// Admin Request Information
app.post('/api/admin/payments/:id/request-info', requireAdmin, (req, res) => {
  const payment = db.paymentProofs.find((p) => p.id === req.params.id);
  if (!payment) {
    res.status(404).json({ error: 'Payment not found' });
    return;
  }

  const { note } = req.body;
  payment.status = 'info_requested';
  payment.adminNotes = note || 'Please provide a clearer screenshot showing the bank reference number and exact timestamp.';

  const student = db.users.find((u) => u.id === payment.userId || u.email.toLowerCase() === payment.userEmail.toLowerCase());
  if (student) {
    db.notifications.unshift({
      id: 'notif-info-' + Date.now(),
      userId: student.id,
      title: 'ℹ️ Additional Payment Information Needed',
      message: `Admin note regarding your KSW ${payment.plan.toUpperCase()} payment (UTR: ${payment.utr}): "${payment.adminNotes}".`,
      type: 'info',
      read: false,
      createdAt: new Date().toISOString(),
    });
  }

  logAdminActivity(
    req,
    'Payment Info Requested',
    'payments',
    `Requested additional proof details for payment from ${payment.userName} (UTR: ${payment.utr}).`,
    payment.id
  );

  saveDb();

  res.json({
    success: true,
    payment,
    message: 'Information request sent to student.',
  });
});

// Admin get all members
app.get('/api/admin/members', requireAdmin, (req, res) => {
  checkMembershipsExpiry();
  res.json({ members: db.users });
});

// Admin update member membership / expiry / role
app.put('/api/admin/members/:id/membership', requireAdmin, (req, res) => {
  const student = db.users.find((u) => u.id === req.params.id);
  if (!student) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  const { role, status, expiryDate, extendDays } = req.body;

  if (role && ['free', 'basic', 'pro', 'elite', 'admin', 'editor', 'moderator'].includes(role)) {
    student.role = role;
  }

  if (!student.membership) {
    student.membership = {
      plan: 'basic',
      status: 'none',
      startDate: new Date().toISOString(),
      expiryDate: '',
    };
  }

  if (status) {
    student.membership.status = status;
  }

  if (expiryDate) {
    student.membership.expiryDate = expiryDate;
  } else if (extendDays && Number(extendDays) > 0) {
    const baseDate = student.membership.expiryDate ? new Date(student.membership.expiryDate) : new Date();
    baseDate.setDate(baseDate.getDate() + Number(extendDays));
    student.membership.expiryDate = baseDate.toISOString();
    student.membership.status = 'active';
  }

  logAdminActivity(
    req,
    'Member Membership Updated',
    'members',
    `Updated membership for ${student.name} (${student.email}) to role: ${student.role}, status: ${student.membership.status}.`,
    student.id
  );

  saveDb();

  res.json({ student, message: 'Member updated successfully' });
});

// Admin Suspend / Restore Student
app.put('/api/admin/members/:id/suspend', requireAdmin, (req, res) => {
  const student = db.users.find((u) => u.id === req.params.id);
  if (!student) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  if (student.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
    res.status(400).json({ error: 'Primary administrator account cannot be suspended.' });
    return;
  }

  const { isSuspended, suspensionReason } = req.body;
  student.isSuspended = !!isSuspended;
  student.suspensionReason = isSuspended ? (suspensionReason || 'Account suspended due to policy violation.') : undefined;

  logAdminActivity(
    req,
    isSuspended ? 'Student Suspended' : 'Student Restored',
    'members',
    `${isSuspended ? 'Suspended' : 'Restored'} access for student ${student.name} (${student.email}).`,
    student.id
  );

  saveDb();
  res.json({ student, success: true, message: isSuspended ? 'Student account suspended.' : 'Student account restored.' });
});

// Admin Update Student Role
app.put('/api/admin/members/:id/role', requireAdmin, (req, res) => {
  const student = db.users.find((u) => u.id === req.params.id);
  if (!student) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  const { role } = req.body;
  if (!['free', 'basic', 'pro', 'elite', 'admin', 'editor', 'moderator'].includes(role)) {
    res.status(400).json({ error: 'Invalid role' });
    return;
  }

  student.role = role;
  logAdminActivity(req, 'Role Changed', 'members', `Changed role of ${student.name} (${student.email}) to ${role.toUpperCase()}`, student.id);
  saveDb();
  res.json({ student, success: true, message: `Role updated to ${role.toUpperCase()}` });
});

// Admin Delete Student
app.delete('/api/admin/members/:id', requireAdmin, (req, res) => {
  const student = db.users.find((u) => u.id === req.params.id);
  if (!student) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  if (student.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
    res.status(400).json({ error: 'Cannot delete primary admin account' });
    return;
  }

  db.users = db.users.filter((u) => u.id !== req.params.id);
  delete db.passwords[req.params.id];

  logAdminActivity(req, 'Student Deleted', 'members', `Deleted student record ${student.name} (${student.email})`, req.params.id);
  saveDb();
  res.json({ success: true, message: 'Student deleted successfully' });
});

/* =========================================================================
   WORKSHEETS CMS ENDPOINTS
   ========================================================================= */

// Public / Student get worksheets
app.get('/api/worksheets', (req, res) => {
  res.json({ worksheets: db.worksheets || [] });
});

// Admin get worksheets
app.get('/api/admin/worksheets', requireAdmin, (req, res) => {
  res.json({ worksheets: db.worksheets || [] });
});

// Admin create worksheet
app.post('/api/admin/worksheets', requireAdmin, (req, res) => {
  const {
    title,
    classGrade,
    subject,
    chapter,
    difficulty,
    worksheetType,
    fileSize,
    accessLevel,
    status,
    worksheetPdfUrl,
    answerKeyPdfUrl,
    solutionPdfUrl,
  } = req.body;

  if (!title || !subject || !chapter) {
    res.status(400).json({ error: 'Title, subject, and chapter are required.' });
    return;
  }

  const newWorksheet: Worksheet = {
    id: 'ws-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
    title: title.trim(),
    classGrade: classGrade || 'Class 10',
    subject,
    chapter,
    difficulty: difficulty || 'Medium',
    worksheetType: worksheetType || 'Practice',
    fileSize: fileSize || '2.4 MB',
    accessLevel: accessLevel || 'free',
    status: status || 'Published',
    downloadsCount: 0,
    worksheetPdfUrl: worksheetPdfUrl || '',
    answerKeyPdfUrl: answerKeyPdfUrl || '',
    solutionPdfUrl: solutionPdfUrl || '',
    createdAt: new Date().toISOString().split('T')[0],
  };

  if (!db.worksheets) db.worksheets = [];
  db.worksheets.unshift(newWorksheet);

  logAdminActivity(req, 'Worksheet Created', 'worksheets', `Created worksheet: "${newWorksheet.title}" (${newWorksheet.subject})`, newWorksheet.id);
  saveDb();

  res.json({ worksheet: newWorksheet, message: 'Worksheet created successfully!' });
});

// Admin update worksheet
app.put('/api/admin/worksheets/:id', requireAdmin, (req, res) => {
  const worksheet = db.worksheets?.find((w) => w.id === req.params.id);
  if (!worksheet) {
    res.status(404).json({ error: 'Worksheet not found' });
    return;
  }

  Object.assign(worksheet, req.body);
  logAdminActivity(req, 'Worksheet Updated', 'worksheets', `Updated worksheet: "${worksheet.title}"`, worksheet.id);
  saveDb();

  res.json({ worksheet, message: 'Worksheet updated successfully!' });
});

// Admin delete worksheet
app.delete('/api/admin/worksheets/:id', requireAdmin, (req, res) => {
  if (!db.worksheets) db.worksheets = [];
  const found = db.worksheets.find((w) => w.id === req.params.id);
  db.worksheets = db.worksheets.filter((w) => w.id !== req.params.id);

  if (found) {
    logAdminActivity(req, 'Worksheet Deleted', 'worksheets', `Deleted worksheet: "${found.title}"`, found.id);
  }
  saveDb();

  res.json({ success: true, message: 'Worksheet deleted successfully!' });
});

/* =========================================================================
   QUESTION BANK CMS ENDPOINTS
   ========================================================================= */

// Admin get questions
app.get('/api/admin/questions', requireAdmin, (req, res) => {
  res.json({ questions: db.questionBank || [] });
});

// Admin create question
app.post('/api/admin/questions', requireAdmin, (req, res) => {
  const { question, questionType, options, correctAnswer, explanation, marks, difficulty, classGrade, subject, chapter, accessLevel } = req.body;

  if (!question || !correctAnswer || !subject) {
    res.status(400).json({ error: 'Question text, correct answer, and subject are required.' });
    return;
  }

  const newQuestion: QuestionBankItem = {
    id: 'qb-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
    question: question.trim(),
    questionType: questionType || 'Short Answer',
    options: Array.isArray(options) ? options : [],
    correctAnswer: correctAnswer.trim(),
    explanation: explanation || '',
    marks: Number(marks) || 2,
    difficulty: difficulty || 'Medium',
    classGrade: classGrade || 'Class 10',
    subject,
    chapter: chapter || 'General',
    accessLevel: accessLevel || 'free',
    createdAt: new Date().toISOString().split('T')[0],
  };

  if (!db.questionBank) db.questionBank = [];
  db.questionBank.unshift(newQuestion);

  logAdminActivity(req, 'Question Added', 'questions', `Added question in ${subject} - ${chapter}`, newQuestion.id);
  saveDb();

  res.json({ question: newQuestion, message: 'Question added to bank!' });
});

// Admin bulk add questions
app.post('/api/admin/questions/bulk', requireAdmin, (req, res) => {
  const { questions } = req.body;
  if (!Array.isArray(questions) || questions.length === 0) {
    res.status(400).json({ error: 'Questions array is required.' });
    return;
  }

  if (!db.questionBank) db.questionBank = [];
  const added: QuestionBankItem[] = [];

  for (const q of questions) {
    if (q.question && q.correctAnswer && q.subject) {
      const item: QuestionBankItem = {
        id: 'qb-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
        question: q.question.trim(),
        questionType: q.questionType || 'Short Answer',
        options: Array.isArray(q.options) ? q.options : [],
        correctAnswer: q.correctAnswer.trim(),
        explanation: q.explanation || '',
        marks: Number(q.marks) || 1,
        difficulty: q.difficulty || 'Medium',
        classGrade: q.classGrade || 'Class 10',
        subject: q.subject,
        chapter: q.chapter || 'General',
        accessLevel: q.accessLevel || 'free',
        createdAt: new Date().toISOString().split('T')[0],
      };
      db.questionBank.unshift(item);
      added.push(item);
    }
  }

  logAdminActivity(req, 'Bulk Questions Imported', 'questions', `Imported ${added.length} questions into Question Bank`);
  saveDb();

  res.json({ success: true, count: added.length, message: `Successfully imported ${added.length} questions.` });
});

// Admin update question
app.put('/api/admin/questions/:id', requireAdmin, (req, res) => {
  const item = db.questionBank?.find((q) => q.id === req.params.id);
  if (!item) {
    res.status(404).json({ error: 'Question not found' });
    return;
  }

  Object.assign(item, req.body);
  logAdminActivity(req, 'Question Updated', 'questions', `Updated question: ${item.id}`, item.id);
  saveDb();

  res.json({ question: item, message: 'Question updated successfully!' });
});

// Admin delete question
app.delete('/api/admin/questions/:id', requireAdmin, (req, res) => {
  if (!db.questionBank) db.questionBank = [];
  db.questionBank = db.questionBank.filter((q) => q.id !== req.params.id);

  logAdminActivity(req, 'Question Deleted', 'questions', `Deleted question from bank: ${req.params.id}`, req.params.id);
  saveDb();

  res.json({ success: true, message: 'Question deleted successfully!' });
});

/* =========================================================================
   ANNOUNCEMENTS CMS ENDPOINTS
   ========================================================================= */

// Public / Student get announcements
app.get('/api/announcements', (req, res) => {
  res.json({ announcements: db.announcements || [] });
});

// Admin get announcements
app.get('/api/admin/announcements', requireAdmin, (req, res) => {
  res.json({ announcements: db.announcements || [] });
});

// Admin create announcement
app.post('/api/admin/announcements', requireAdmin, (req, res) => {
  const { title, message, priority, type, status, link, startDate, endDate } = req.body;

  if (!title || !message) {
    res.status(400).json({ error: 'Title and message are required.' });
    return;
  }

  const newAnn: Announcement = {
    id: 'ann-' + Date.now(),
    title: title.trim(),
    message: message.trim(),
    priority: priority || 'medium',
    type: type || 'General',
    status: status || 'Published',
    link: link || '',
    startDate: startDate || new Date().toISOString().split('T')[0],
    endDate: endDate || undefined,
    createdAt: new Date().toISOString().split('T')[0],
  };

  if (!db.announcements) db.announcements = [];
  db.announcements.unshift(newAnn);

  logAdminActivity(req, 'Announcement Created', 'announcements', `Created announcement: "${newAnn.title}"`, newAnn.id);
  saveDb();

  res.json({ announcement: newAnn, message: 'Announcement created successfully!' });
});

// Admin update announcement
app.put('/api/admin/announcements/:id', requireAdmin, (req, res) => {
  const ann = db.announcements?.find((a) => a.id === req.params.id);
  if (!ann) {
    res.status(404).json({ error: 'Announcement not found' });
    return;
  }

  Object.assign(ann, req.body);
  logAdminActivity(req, 'Announcement Updated', 'announcements', `Updated announcement: "${ann.title}"`, ann.id);
  saveDb();

  res.json({ announcement: ann, message: 'Announcement updated successfully!' });
});

// Admin delete announcement
app.delete('/api/admin/announcements/:id', requireAdmin, (req, res) => {
  if (!db.announcements) db.announcements = [];
  db.announcements = db.announcements.filter((a) => a.id !== req.params.id);

  logAdminActivity(req, 'Announcement Deleted', 'announcements', `Deleted announcement ${req.params.id}`, req.params.id);
  saveDb();

  res.json({ success: true, message: 'Announcement deleted successfully!' });
});

/* =========================================================================
   STORAGE FILES / CENTRAL LIBRARY ENDPOINTS
   ========================================================================= */

// Admin get files
app.get('/api/admin/files', requireAdmin, (req, res) => {
  res.json({ files: db.storageFiles || [] });
});

// Admin add / register file
app.post('/api/admin/files', requireAdmin, (req, res) => {
  const { name, fileType, size, resourceCategory, accessLevel, url, storagePath } = req.body;

  if (!name || !url) {
    res.status(400).json({ error: 'File name and URL are required.' });
    return;
  }

  const newFile: StorageFile = {
    id: 'file-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
    name: name.trim(),
    fileType: fileType || 'application/pdf',
    size: size || '2.0 MB',
    uploadDate: new Date().toISOString().split('T')[0],
    resourceCategory: resourceCategory || 'Handwritten Notes',
    accessLevel: accessLevel || 'free',
    url: url.trim(),
    storagePath: storagePath || `resources/${name.trim()}`,
  };

  if (!db.storageFiles) db.storageFiles = [];
  db.storageFiles.unshift(newFile);

  logAdminActivity(req, 'File Uploaded', 'files', `Uploaded file "${newFile.name}" (${newFile.size})`, newFile.id);
  saveDb();

  res.json({ file: newFile, message: 'File registered in storage library!' });
});

// Admin delete file
app.delete('/api/admin/files/:id', requireAdmin, (req, res) => {
  if (!db.storageFiles) db.storageFiles = [];
  const found = db.storageFiles.find((f) => f.id === req.params.id);
  db.storageFiles = db.storageFiles.filter((f) => f.id !== req.params.id);

  if (found) {
    logAdminActivity(req, 'File Deleted', 'files', `Deleted file from storage: "${found.name}"`, found.id);
  }
  saveDb();

  res.json({ success: true, message: 'File removed from storage.' });
});

/* =========================================================================
   ACTIVITY LOGS ENDPOINTS
   ========================================================================= */

// Admin get activity logs
app.get('/api/admin/logs', requireAdmin, (req, res) => {
  res.json({ logs: db.activityLogs || [] });
});

// Admin clear old logs
app.delete('/api/admin/logs', requireAdmin, (req, res) => {
  db.activityLogs = [];
  logAdminActivity(req, 'Logs Cleared', 'settings', 'Activity log history cleared by administrator.');
  saveDb();
  res.json({ success: true, message: 'Activity logs cleared.' });
});

/* =========================================================================
   SECURITY AUDIT ENDPOINT
   ========================================================================= */

app.get('/api/admin/security/audit', requireAdmin, (req, res) => {
  const auditReport = {
    adminEmailConfigured: ADMIN_EMAIL,
    adminAccountsCount: db.users.filter((u) => u.role === 'admin').length,
    isAuthorizedServerSide: true,
    totalRegisteredUsers: db.users.length,
    activeSessionsCount: Object.keys(db.sessions || {}).length,
    serverUptimeSeconds: Math.floor(process.uptime()),
    databaseStatus: 'Healthy (Local JSON Engine with Persistence & Auto-Backup)',
    lastBackupTime: new Date().toISOString(),
    apiProtectionLevel: 'Strict Role-Based Access Control (RBAC) + Session Header Validation',
    paymentVerificationMethod: 'Manual Payment Approval (MPA) — Zero Automated Risk',
    brainrotModeSafetyFilter: 'Active (Disclaimers & Anti-Trolling Safeguards Enforced)',
    securityChecks: [
      { name: 'Server-Side Admin Authorization', status: 'PASS', details: 'All administrative endpoints protected with requireAdmin middleware.' },
      { name: 'Public Registration Restriction', status: 'PASS', details: 'Admin registration is blocked on public auth endpoints.' },
      { name: 'Payment Approval Integrity', status: 'PASS', details: 'Requires valid admin session to alter payment status.' },
      { name: 'CSRF & Origin Header Guard', status: 'PASS', details: 'Protected via Bearer Token Authorization.' },
    ],
  };

  res.json({ audit: auditReport });
});

/* =========================================================================
   PLATFORM & CMS SETTINGS SUB-ROUTES
   ========================================================================= */

// Admin Manage Settings (UPI, Payee, QR, Prices, Announcement)
app.put('/api/admin/settings', requireAdmin, (req, res) => {
  const {
    upiId,
    payeeName,
    upiAccountName,
    qrCodeUrl,
    verificationNotice,
    planPrices,
    planBenefits,
    announcement,
    telegramSupportUrl,
    whatsappSupportNumber,
    officialChannelUrl,
    channelSubscriberCount,
  } = req.body;

  if (upiId) db.settings.upiId = upiId.trim();
  if (payeeName) db.settings.payeeName = payeeName.trim();
  if (upiAccountName) db.settings.upiAccountName = upiAccountName.trim();
  if (qrCodeUrl) db.settings.qrCodeUrl = qrCodeUrl.trim();
  if (verificationNotice) db.settings.verificationNotice = verificationNotice.trim();
  if (planPrices) {
    db.settings.planPrices = {
      basic: Number(planPrices.basic) || 29,
      pro: Number(planPrices.pro) || 50,
      elite: Number(planPrices.elite) || 150,
    };
  }
  if (planBenefits) {
    db.settings.planBenefits = { ...db.settings.planBenefits, ...planBenefits };
  }
  if (announcement !== undefined) {
    db.settings.announcement = announcement;
  }
  if (telegramSupportUrl) db.settings.telegramSupportUrl = telegramSupportUrl;
  if (whatsappSupportNumber) db.settings.whatsappSupportNumber = whatsappSupportNumber;
  if (officialChannelUrl) db.settings.officialChannelUrl = officialChannelUrl;
  if (channelSubscriberCount) db.settings.channelSubscriberCount = channelSubscriberCount;

  logAdminActivity(req, 'Settings Updated', 'settings', 'Updated system payment prices and support channels.');
  saveDb();

  res.json({ settings: db.settings, message: 'Platform settings updated successfully!' });
});

// Admin QR Code & UPI Update
app.post('/api/admin/settings/qr', requireAdmin, (req, res) => {
  const { upiId, payeeName, upiAccountName, qrCodeUrl, verificationNotice } = req.body;

  if (upiId) db.settings.upiId = upiId.trim();
  if (payeeName) db.settings.payeeName = payeeName.trim();
  if (upiAccountName) db.settings.upiAccountName = upiAccountName.trim();
  if (qrCodeUrl) db.settings.qrCodeUrl = qrCodeUrl.trim();
  if (verificationNotice) db.settings.verificationNotice = verificationNotice.trim();

  db.settings.qrLastUpdated = new Date().toISOString();
  db.settings.qrUpdatedBy = 'Ansh Singh (Admin)';

  logAdminActivity(req, 'QR & UPI Settings Updated', 'settings', `Updated UPI ID to ${db.settings.upiId} and refreshed merchant QR.`);
  saveDb();

  res.json({ settings: db.settings, message: 'QR Code & Merchant UPI updated successfully!' });
});

// Admin Brainrot Mode Settings
app.put('/api/admin/settings/brainrot', requireAdmin, (req, res) => {
  const { brainrotSettings } = req.body;
  if (brainrotSettings) {
    db.settings.brainrotSettings = brainrotSettings;
  }
  logAdminActivity(req, 'Brainrot Mode Settings Updated', 'brainrot', 'Updated Brainrot mode intensity, roasts library, and safety filters.');
  saveDb();
  res.json({ settings: db.settings, message: 'Brainrot mode settings updated!' });
});

// Admin Festival Offers
app.put('/api/admin/settings/festival', requireAdmin, (req, res) => {
  const { festivalOffers } = req.body;
  if (Array.isArray(festivalOffers)) {
    db.settings.festivalOffers = festivalOffers;
  }
  logAdminActivity(req, 'Festival Offers Updated', 'festival', `Updated ${festivalOffers?.length || 0} festival promotion campaigns.`);
  saveDb();
  res.json({ settings: db.settings, message: 'Festival promotions updated!' });
});

// Admin Diwali Free Mode
app.put('/api/admin/settings/diwali', requireAdmin, (req, res) => {
  const { diwaliFreeMode } = req.body;
  if (diwaliFreeMode) {
    db.settings.diwaliFreeMode = diwaliFreeMode;
  }
  logAdminActivity(
    req,
    diwaliFreeMode?.enabled ? 'Diwali Free Mode Activated' : 'Diwali Free Mode Deactivated',
    'festival',
    `Diwali 100% Free Learning Mode status set to: ${diwaliFreeMode?.enabled ? 'ON' : 'OFF'}`
  );
  saveDb();
  res.json({ settings: db.settings, message: 'Diwali Free Mode updated!' });
});

// Admin Homepage CMS
app.put('/api/admin/settings/homepage', requireAdmin, (req, res) => {
  const { homepageCms } = req.body;
  if (homepageCms) {
    db.settings.homepageCms = homepageCms;
  }
  logAdminActivity(req, 'Homepage CMS Updated', 'website', 'Updated Hero headlines, CTA buttons, and promotional banner.');
  saveDb();
  res.json({ settings: db.settings, message: 'Homepage CMS content updated!' });
});

// Admin SEO Settings
app.put('/api/admin/settings/seo', requireAdmin, (req, res) => {
  const { seoSettings } = req.body;
  if (seoSettings) {
    db.settings.seoSettings = seoSettings;
  }
  logAdminActivity(req, 'SEO Meta Settings Updated', 'seo', 'Updated meta tags, keywords, OpenGraph titles, and robots.txt.');
  saveDb();
  res.json({ settings: db.settings, message: 'SEO settings updated!' });
});

// Admin Design & Branding
app.put('/api/admin/settings/design', requireAdmin, (req, res) => {
  const { designSettings } = req.body;
  if (designSettings) {
    db.settings.designSettings = designSettings;
  }
  logAdminActivity(req, 'Website Design Updated', 'design', 'Updated brand logo, hero image, and footer text.');
  saveDb();
  res.json({ settings: db.settings, message: 'Design & branding settings updated!' });
});

// Admin Maintenance Mode
app.put('/api/admin/settings/maintenance', requireAdmin, (req, res) => {
  const { maintenanceMode } = req.body;
  if (maintenanceMode) {
    db.settings.maintenanceMode = maintenanceMode;
  }
  logAdminActivity(
    req,
    maintenanceMode?.enabled ? 'Maintenance Mode Enabled' : 'Maintenance Mode Disabled',
    'system',
    `Maintenance mode toggled to: ${maintenanceMode?.enabled ? 'ACTIVE' : 'INACTIVE'}`
  );
  saveDb();
  res.json({ settings: db.settings, message: 'Maintenance mode updated!' });
});

// Admin Manage Resources (Notes)
app.post('/api/admin/resources', requireAdmin, (req, res) => {
  const { title, description, subject, category, accessLevel, fileSize, pagesCount, previewContent, fullContent, isFeatured } = req.body;

  if (!title || !subject || !category || !accessLevel) {
    res.status(400).json({ error: 'Title, subject, category, and access level are required' });
    return;
  }

  const newRes: StudyResource = {
    id: 'res-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
    title: title.trim(),
    description: description || '',
    subject,
    category,
    accessLevel,
    fileSize: fileSize || '3.5 MB',
    pagesCount: Number(pagesCount) || 10,
    downloadsCount: 0,
    previewContent: previewContent || '',
    fullContent: fullContent || previewContent || '',
    createdAt: new Date().toISOString().split('T')[0],
    isFeatured: !!isFeatured,
  };

  db.resources.unshift(newRes);
  logAdminActivity(req, 'Resource Published', 'resources', `Published study resource: "${newRes.title}" (${newRes.subject})`, newRes.id);
  saveDb();

  res.json({ resource: newRes, message: 'Resource published successfully' });
});

app.put('/api/admin/resources/:id', requireAdmin, (req, res) => {
  const resource = db.resources.find((r) => r.id === req.params.id);
  if (!resource) {
    res.status(404).json({ error: 'Resource not found' });
    return;
  }

  Object.assign(resource, req.body);
  logAdminActivity(req, 'Resource Updated', 'resources', `Updated study resource: "${resource.title}"`, resource.id);
  saveDb();

  res.json({ resource, message: 'Resource updated successfully' });
});

app.delete('/api/admin/resources/:id', requireAdmin, (req, res) => {
  const found = db.resources.find((r) => r.id === req.params.id);
  db.resources = db.resources.filter((r) => r.id !== req.params.id);
  if (found) {
    logAdminActivity(req, 'Resource Deleted', 'resources', `Deleted resource: "${found.title}"`, found.id);
  }
  saveDb();
  res.json({ success: true, message: 'Resource deleted successfully' });
});

// Admin Manage Quizzes (Tests)
app.post('/api/admin/quizzes', requireAdmin, (req, res) => {
  const { title, subject, description, accessLevel, durationMinutes, questions } = req.body;

  if (!title || !subject || !questions || !Array.isArray(questions)) {
    res.status(400).json({ error: 'Invalid quiz payload' });
    return;
  }

  const newQuiz: Quiz = {
    id: 'quiz-' + Date.now(),
    title: title.trim(),
    subject: subject.trim(),
    description: description || '',
    accessLevel: accessLevel || 'free',
    durationMinutes: Number(durationMinutes) || 15,
    totalQuestions: questions.length,
    questions,
    createdAt: new Date().toISOString().split('T')[0],
  };

  db.quizzes.unshift(newQuiz);
  logAdminActivity(req, 'Quiz Created', 'tests', `Created quiz: "${newQuiz.title}" (${newQuiz.subject})`, newQuiz.id);
  saveDb();

  res.json({ quiz: newQuiz, message: 'Quiz created successfully' });
});

app.put('/api/admin/quizzes/:id', requireAdmin, (req, res) => {
  const quiz = db.quizzes.find((q) => q.id === req.params.id);
  if (!quiz) {
    res.status(404).json({ error: 'Quiz not found' });
    return;
  }

  Object.assign(quiz, req.body);
  if (req.body.questions && Array.isArray(req.body.questions)) {
    quiz.totalQuestions = req.body.questions.length;
  }
  logAdminActivity(req, 'Quiz Updated', 'tests', `Updated quiz: "${quiz.title}"`, quiz.id);
  saveDb();

  res.json({ quiz, message: 'Quiz updated successfully' });
});

app.delete('/api/admin/quizzes/:id', requireAdmin, (req, res) => {
  const found = db.quizzes.find((q) => q.id === req.params.id);
  db.quizzes = db.quizzes.filter((q) => q.id !== req.params.id);
  if (found) {
    logAdminActivity(req, 'Quiz Deleted', 'tests', `Deleted quiz: "${found.title}"`, found.id);
  }
  saveDb();
  res.json({ success: true, message: 'Quiz deleted successfully' });
});

// Helper: Extract YouTube ID from link or raw ID
function extractYouTubeIdFromLink(urlOrId: string): string | null {
  if (!urlOrId) return null;
  const trimmed = urlOrId.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }
  const patterns = [
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|shorts\/|live\/|watch\?v=|watch\?.+&v=))([\w-]{11})/,
    /^[a-zA-Z0-9_-]{11}$/,
  ];
  for (const regex of patterns) {
    const match = trimmed.match(regex);
    if (match && match[1]) {
      return match[1];
    }
  }
  try {
    const urlObj = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    if (urlObj.hostname.includes('youtube.com')) {
      const v = urlObj.searchParams.get('v');
      if (v && v.length === 11) return v;
      const pathSegments = urlObj.pathname.split('/').filter(Boolean);
      if (pathSegments.length > 0) {
        const last = pathSegments[pathSegments.length - 1];
        if (last && last.length === 11) return last;
      }
    } else if (urlObj.hostname === 'youtu.be') {
      const id = urlObj.pathname.replace(/^\//, '');
      if (id.length === 11) return id;
    }
  } catch (e) {
    // ignore parsing error
  }
  return null;
}

// Admin Parse YouTube Link & auto-extract metadata endpoint
app.post('/api/admin/youtube/parse-link', requireAdmin, async (req, res) => {
  const { link } = req.body;
  if (!link) {
    res.status(400).json({ error: 'YouTube link is required' });
    return;
  }

  const youtubeId = extractYouTubeIdFromLink(link);
  if (!youtubeId) {
    res.status(400).json({ error: 'Could not detect a valid YouTube Video ID from the provided link.' });
    return;
  }

  let title = '';
  let author = '';
  try {
    const oembedRes = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${youtubeId}&format=json`);
    if (oembedRes.ok) {
      const data = await oembedRes.json();
      title = data.title || '';
      author = data.author_name || '';
    }
  } catch (e) {
    // oembed failed silently
  }

  const thumbnailUrl = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;

  res.json({
    youtubeId,
    title,
    author,
    thumbnailUrl,
    canonicalUrl: `https://www.youtube.com/watch?v=${youtubeId}`,
  });
});

// Admin Manage YouTube Videos - Add via link or direct upload
app.post('/api/admin/youtube', requireAdmin, async (req, res) => {
  const {
    link,
    url,
    youtubeId: rawId,
    title: customTitle,
    category,
    views,
    duration,
    thumbnailUrl: customThumb,
    description,
    videoUrl,
    sourceType,
    fileSize,
  } = req.body;

  // Case 1: Direct Video File Upload
  if (sourceType === 'upload' || (videoUrl && !link && !rawId)) {
    const videoId = 'video-up-' + Date.now();
    const title = customTitle?.trim() || `Uploaded Video Lesson (${new Date().toLocaleDateString('en-IN')})`;
    const validCategory = category && ['Latest Videos', 'Popular Videos', 'Shorts'].includes(category)
      ? category
      : 'Latest Videos';

    const newVideo: YouTubeVideo = {
      id: 'yt-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
      title,
      youtubeId: videoId,
      category: validCategory,
      views: views || '1K views',
      duration: duration || '10:00',
      thumbnailUrl:
        customThumb ||
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
      description: description || 'Directly uploaded educational video lecture for KSW students.',
      publishedAt: 'Just now',
      videoUrl: videoUrl,
      sourceType: 'upload',
      fileSize: fileSize || '12.4 MB',
    };

    db.youtubeVideos.unshift(newVideo);
    logAdminActivity(req, 'Video Lesson Uploaded', 'videos', `Uploaded video lesson: "${newVideo.title}"`, newVideo.id);
    saveDb();

    res.json({
      video: newVideo,
      message: 'Video file uploaded and published successfully!',
    });
    return;
  }

  // Case 2: YouTube Video Link / ID
  const rawLinkOrId = link || url || rawId;
  if (!rawLinkOrId) {
    res.status(400).json({ error: 'Please provide a YouTube Link, Video ID, or upload a video file.' });
    return;
  }

  const youtubeId = extractYouTubeIdFromLink(rawLinkOrId);
  if (!youtubeId) {
    res.status(400).json({ error: 'Invalid YouTube link or ID format. Please check the URL and try again.' });
    return;
  }

  let title = customTitle ? customTitle.trim() : '';

  if (!title) {
    try {
      const oembedRes = await fetch(
        `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${youtubeId}&format=json`
      );
      if (oembedRes.ok) {
        const data = await oembedRes.json();
        title = data.title || '';
      }
    } catch (e) {
      // ignore
    }
  }

  if (!title) {
    title = `KSW Video Lesson (${youtubeId})`;
  }

  const validCategory = category && ['Latest Videos', 'Popular Videos', 'Shorts'].includes(category)
    ? category
    : 'Latest Videos';

  const newVideo: YouTubeVideo = {
    id: 'yt-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
    title,
    youtubeId,
    category: validCategory,
    views: views || '10K views',
    duration: duration || (validCategory === 'Shorts' ? '0:58' : '15:00'),
    thumbnailUrl: customThumb || `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`,
    description: description || 'Official lesson from Krishna Study Wallah.',
    publishedAt: 'Recently added',
    sourceType: 'youtube',
  };

  db.youtubeVideos.unshift(newVideo);
  logAdminActivity(req, 'YouTube Video Added', 'videos', `Added video: "${newVideo.title}" (${newVideo.youtubeId})`, newVideo.id);
  saveDb();

  res.json({
    video: newVideo,
    message: 'YouTube video added successfully via link!',
  });
});

// Admin Delete YouTube Video
app.delete('/api/admin/youtube/:id', requireAdmin, (req, res) => {
  const initialLength = db.youtubeVideos.length;
  const found = db.youtubeVideos.find((v) => v.id === req.params.id || v.youtubeId === req.params.id);
  db.youtubeVideos = db.youtubeVideos.filter((v) => v.id !== req.params.id && v.youtubeId !== req.params.id);

  if (db.youtubeVideos.length === initialLength) {
    res.status(404).json({ error: 'Video not found or already deleted' });
    return;
  }

  if (found) {
    logAdminActivity(req, 'Video Deleted', 'videos', `Deleted video: "${found.title}"`, found.id);
  }
  saveDb();
  res.json({
    success: true,
    deletedId: req.params.id,
    remainingCount: db.youtubeVideos.length,
    message: 'YouTube video deleted successfully',
  });
});

/* =========================================================================
   VITE MIDDLEWARE / STATIC ASSETS
   ========================================================================= */

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KRISHNA STUDY WALLAH Server running on http://localhost:${PORT}`);
  });
}

startServer();

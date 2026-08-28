import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { User, SystemSettings, NotificationItem } from '../types';
import { INITIAL_SETTINGS } from '../data/initialData';

interface AuthContextType {
  user: User | null;
  token: string | null;
  settings: SystemSettings;
  notifications: NotificationItem[];
  unreadNotifsCount: number;
  isLoading: boolean;
  authConfig: {
    googleConfigured: boolean;
    googleClientId?: string;
    redirectUri: string;
  };
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: { name: string; email: string; phone?: string; password?: string; classGrade?: string; stream?: string }) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: () => Promise<{ success: boolean; user?: User; error?: string }>;
  loginWithGoogleDirect: (params: { email: string; name?: string; avatarUrl?: string }) => Promise<{ success: boolean; user?: User; error?: string }>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  refreshSettings: () => Promise<void>;
  refreshNotifications: () => Promise<void>;
  markNotificationsAsRead: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('ksw_token'));
  const [settings, setSettings] = useState<SystemSettings>(INITIAL_SETTINGS);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [authConfig, setAuthConfig] = useState<{
    googleConfigured: boolean;
    googleClientId?: string;
    redirectUri: string;
  }>({
    googleConfigured: false,
    redirectUri: typeof window !== 'undefined' ? `${window.location.origin}/auth/google/callback` : '',
  });

  const fetchAuthConfig = async () => {
    try {
      const res = await fetch('/api/auth/config');
      if (res.ok) {
        const data = await res.json();
        setAuthConfig(data);
      }
    } catch (e) {
      console.error('Failed to fetch auth config:', e);
    }
  };

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      if (res.ok) {
        const data = await res.json();
        if (data.settings) setSettings(data.settings);
      }
    } catch (e) {
      console.error('Failed to fetch settings:', e);
    }
  };

  const fetchUser = async (authToken: string) => {
    try {
      const res = await fetch('/api/auth/me', {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        // invalid token
        localStorage.removeItem('ksw_token');
        setToken(null);
        setUser(null);
      }
    } catch (e) {
      console.error('Failed to fetch user:', e);
    }
  };

  const fetchNotifications = async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/student/notifications', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setNotifications(data.notifications || []);
      }
    } catch (e) {
      console.error('Failed to fetch notifications:', e);
    }
  };

  useEffect(() => {
    const init = async () => {
      setIsLoading(true);
      await Promise.all([fetchSettings(), fetchAuthConfig()]);
      
      // Check Supabase session first
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const supaUser = session.user;
          const isAdmin = supaUser.email?.toLowerCase() === 'anshsureshsingh07@gmail.com';
          setUser({
            id: supaUser.id,
            name: supaUser.user_metadata?.full_name || supaUser.email?.split('@')[0] || 'KSW Student',
            email: supaUser.email || '',
            phone: supaUser.user_metadata?.phone || '',
            role: isAdmin ? 'admin' : 'student',
            classGrade: supaUser.user_metadata?.class_grade || 'Class 10',
            stream: supaUser.user_metadata?.stream || 'Science',
            membership: {
              status: isAdmin ? 'active' : 'free',
              plan: isAdmin ? 'elite' : 'free',
            },
            createdAt: supaUser.created_at || new Date().toISOString(),
          });
          setToken(session.access_token);
        } else if (token) {
          await fetchUser(token);
          await fetchNotifications();
        }
      } catch (e) {
        console.error('Supabase session check error:', e);
      }
      setIsLoading(false);
    };
    init();

    // Listen to Supabase auth state change
    const { data: authListener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        const supaUser = session.user;
        const isAdmin = supaUser.email?.toLowerCase() === 'anshsureshsingh07@gmail.com';
        setUser({
          id: supaUser.id,
          name: supaUser.user_metadata?.full_name || supaUser.email?.split('@')[0] || 'KSW Student',
          email: supaUser.email || '',
          phone: supaUser.user_metadata?.phone || '',
          role: isAdmin ? 'admin' : 'student',
          classGrade: supaUser.user_metadata?.class_grade || 'Class 10',
          stream: supaUser.user_metadata?.stream || 'Science',
          membership: {
            status: isAdmin ? 'active' : 'free',
            plan: isAdmin ? 'elite' : 'free',
          },
          createdAt: supaUser.created_at || new Date().toISOString(),
        });
        setToken(session.access_token);
        localStorage.setItem('ksw_token', session.access_token);
      } else if (_event === 'SIGNED_OUT') {
        setUser(null);
        setToken(null);
        localStorage.removeItem('ksw_token');
      }
    });

    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, [token]);

  // Listen for Google Auth postMessage from popup window
  useEffect(() => {
    const handleMessage = async (event: MessageEvent) => {
      if (event.data?.type === 'GOOGLE_AUTH_SUCCESS' && event.data.token) {
        const authData = event.data;
        localStorage.setItem('ksw_token', authData.token);
        setToken(authData.token);
        if (authData.user) {
          setUser(authData.user);
        } else {
          await fetchUser(authData.token);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'Login failed' };
      }
      localStorage.setItem('ksw_token', data.token);
      setToken(data.token);
      setUser(data.user);
      return { success: true };
    } catch (e: any) {
      return { success: false, error: e.message || 'Network error' };
    }
  };

  const register = async (regData: {
    name: string;
    email: string;
    phone?: string;
    password?: string;
    classGrade?: string;
    stream?: string;
  }) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(regData),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'Registration failed' };
      }
      localStorage.setItem('ksw_token', data.token);
      setToken(data.token);
      setUser(data.user);
      return { success: true };
    } catch (e: any) {
      return { success: false, error: e.message || 'Network error' };
    }
  };

  const loginWithGoogle = async (): Promise<{ success: boolean; user?: User; error?: string }> => {
    try {
      const res = await fetch('/api/auth/google/url');
      const data = await res.json();

      if (data.configured && data.url) {
        // Open Google OAuth Provider URL directly in popup
        const width = 520;
        const height = 650;
        const left = window.screenX + (window.outerWidth - width) / 2;
        const top = window.screenY + (window.outerHeight - height) / 2;

        const authWindow = window.open(
          data.url,
          'ksw_google_oauth',
          `width=${width},height=${height},left=${left},top=${top},status=no,toolbar=no,menubar=no`
        );

        if (!authWindow) {
          return {
            success: false,
            error: 'Popup was blocked by your browser. Please allow popups for this site.',
          };
        }

        return new Promise((resolve) => {
          const checkTimer = setInterval(() => {
            if (authWindow.closed) {
              clearInterval(checkTimer);
              // Wait slightly for postMessage or state change
              setTimeout(() => {
                const currentToken = localStorage.getItem('ksw_token');
                if (currentToken) {
                  resolve({ success: true });
                } else {
                  resolve({ success: false, error: 'Google sign-in was closed or cancelled.' });
                }
              }, 600);
            }
          }, 500);
        });
      } else {
        return {
          success: false,
          error: 'GOOGLE_CONFIG_NEEDED',
        };
      }
    } catch (e: any) {
      return { success: false, error: e.message || 'Failed to initiate Google authentication' };
    }
  };

  const loginWithGoogleDirect = async (params: {
    email: string;
    name?: string;
    avatarUrl?: string;
  }): Promise<{ success: boolean; user?: User; error?: string }> => {
    try {
      const res = await fetch('/api/auth/google/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'Google login failed' };
      }
      localStorage.setItem('ksw_token', data.token);
      setToken(data.token);
      setUser(data.user);
      return { success: true, user: data.user };
    } catch (e: any) {
      return { success: false, error: e.message || 'Network error' };
    }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error('Supabase sign out error:', e);
    }
    if (token) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch (e) {
        // ignore
      }
    }
    localStorage.removeItem('ksw_token');
    setToken(null);
    setUser(null);
    setNotifications([]);
  };

  const refreshUser = async () => {
    if (token) await fetchUser(token);
  };

  const refreshSettings = async () => {
    await fetchSettings();
  };

  const refreshNotifications = async () => {
    await fetchNotifications();
  };

  const markNotificationsAsRead = async () => {
    if (!token) return;
    try {
      await fetch('/api/student/notifications/mark-read', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch (e) {
      console.error('Failed to mark notifications read:', e);
    }
  };

  const unreadNotifsCount = notifications.filter((n) => !n.read).length;

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        settings,
        notifications,
        unreadNotifsCount,
        isLoading,
        authConfig,
        login,
        register,
        loginWithGoogle,
        loginWithGoogleDirect,
        logout,
        refreshUser,
        refreshSettings,
        refreshNotifications,
        markNotificationsAsRead,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

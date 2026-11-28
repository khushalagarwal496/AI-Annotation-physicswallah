import React, { createContext, useContext, useState, useEffect } from 'react';
import { TeacherProfile, TeacherRegistrationPayload } from '../types/auth';

const AUTH_STORAGE_KEY = 'ai_annotation_teacher_profile_v2';
const AUTH_STATE_KEY = 'ai_annotation_is_authenticated_v2';

export const DEFAULT_TEACHER_PROFILE: TeacherProfile = {
  id: 'PW-FAC-2026-084',
  name: 'Prof. Alok Sharma',
  email: 'alok.sharma@pw.live',
  mobile: '+91 98765 43210',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face',
  institution: 'Physics Wallah Kota Center',
  role: 'Coaching Faculty',
  designation: 'Senior Faculty & Subject Matter Expert',
  experience: '8+ Years',
  location: 'Kota, Rajasthan, India',
  primarySubject: 'Physics',
  subjects: ['Physics', 'Mathematics'],
  classesTaught: ['Class 11', 'Class 12', 'Dropper / Repeater'],
  competitiveExamsTaught: ['JEE Main', 'JEE Advanced', 'NEET UG', 'BITSAT'],
  bio: 'Senior Physics educator at PW Kota. Mentoring thousands of engineering aspirants with synchronized digital whiteboard derivations and authentic voice pedagogy.',
  preferences: {
    emailNotifications: true,
    videoRenderAlerts: true,
    studentQuestionAlerts: true,
    twoFactorAuth: false
  },
  createdAt: '2026-01-15T09:00:00.000Z'
};

interface AuthContextType {
  user: TeacherProfile | null;
  isAuthenticated: boolean;
  isDemoSession: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<{ success: boolean; error?: string }>;
  register: (payload: TeacherRegistrationPayload) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (updated: Partial<TeacherProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<TeacherProfile | null>(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Failed to parse stored teacher profile', e);
    }
    return DEFAULT_TEACHER_PROFILE;
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      const authState = localStorage.getItem(AUTH_STATE_KEY);
      return authState !== null ? authState === 'true' : true; // Default to true in demo mode
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
    localStorage.setItem(AUTH_STATE_KEY, String(isAuthenticated));
  }, [user, isAuthenticated]);

  const login = async (
    email: string,
    password: string,
    _rememberMe = true
  ): Promise<{ success: boolean; error?: string }> => {
    // Artificial demo delay for smooth UX
    await new Promise((r) => setTimeout(r, 600));

    if (!email || !password) {
      return { success: false, error: 'Email and password are required.' };
    }

    if (password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters.' };
    }

    // Demo Mode: If user already exists in storage or matches email, keep profile, else create
    let profileToSet = user;
    if (!profileToSet || profileToSet.email.toLowerCase() !== email.toLowerCase()) {
      profileToSet = {
        ...DEFAULT_TEACHER_PROFILE,
        email,
        name: email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) || 'Educator'
      };
    }

    setUser(profileToSet);
    setIsAuthenticated(true);
    return { success: true };
  };

  const register = async (
    payload: TeacherRegistrationPayload
  ): Promise<{ success: boolean; error?: string }> => {
    await new Promise((r) => setTimeout(r, 700));

    if (!payload.name.trim() || !payload.email.trim()) {
      return { success: false, error: 'Full Name and Professional Email are required.' };
    }

    const year = new Date().getFullYear();
    const randomSuffix = Math.floor(Math.random() * 900) + 100;
    const generatedTeacherId = `PW-FAC-${year}-${randomSuffix}`;

    const newProfile: TeacherProfile = {
      id: generatedTeacherId,
      name: payload.name.trim(),
      email: payload.email.trim(),
      mobile: payload.mobile.trim() || '+91 98765 00000',
      avatar:
        payload.avatar ||
        `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(payload.name.trim())}&backgroundColor=5A4BDA`,
      institution: payload.institution.trim() || 'Physics Wallah Center',
      role: payload.role || 'Coaching Faculty',
      designation: payload.designation?.trim() || `${payload.role} • ${payload.primarySubject}`,
      experience: payload.experience || '3-5 Years',
      primarySubject: payload.primarySubject || 'Physics',
      subjects: payload.subjects.length > 0 ? payload.subjects : [payload.primarySubject || 'Physics'],
      classesTaught: payload.classesTaught.length > 0 ? payload.classesTaught : ['Class 11', 'Class 12'],
      competitiveExamsTaught:
        payload.competitiveExamsTaught.length > 0
          ? payload.competitiveExamsTaught
          : ['JEE Main', 'NEET UG'],
      bio: `Educator specializing in ${payload.primarySubject} at ${payload.institution || 'Physics Wallah'}. Dedicated to simplifying concepts through synchronized interactive whiteboard solutions.`,
      preferences: {
        emailNotifications: true,
        videoRenderAlerts: true,
        studentQuestionAlerts: true,
        twoFactorAuth: false
      },
      createdAt: new Date().toISOString()
    };

    setUser(newProfile);
    setIsAuthenticated(true);
    return { success: true };
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.setItem(AUTH_STATE_KEY, 'false');
  };

  const updateProfile = (updated: Partial<TeacherProfile>) => {
    setUser((prev) => {
      if (!prev) return null;
      const next = { ...prev, ...updated };
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isDemoSession: true,
        login,
        register,
        logout,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

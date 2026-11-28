export type TeacherRole =
  | 'School Teacher'
  | 'Coaching Faculty'
  | 'Independent Educator'
  | 'Institute Administrator'
  | 'Other';

export interface TeacherPreferences {
  emailNotifications: boolean;
  videoRenderAlerts: boolean;
  studentQuestionAlerts: boolean;
  twoFactorAuth: boolean;
}

export interface TeacherProfile {
  id: string; // Unique Teacher ID (e.g. PW-FAC-2026-084)
  name: string;
  email: string;
  mobile: string;
  avatar: string;
  institution: string;
  role: TeacherRole;
  designation: string;
  experience: string;
  location?: string;
  primarySubject: string;
  subjects: string[];
  classesTaught: string[];
  competitiveExamsTaught: string[];
  bio?: string;
  preferences: TeacherPreferences;
  createdAt: string;
}

export interface TeacherRegistrationPayload {
  name: string;
  email: string;
  mobile: string;
  password?: string;
  institution: string;
  role: TeacherRole;
  designation?: string;
  primarySubject: string;
  subjects: string[];
  experience: string;
  classesTaught: string[];
  competitiveExamsTaught: string[];
  avatar?: string;
}

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Eye,
  EyeOff,
  User,
  Mail,
  Phone,
  Lock,
  Building2,
  GraduationCap,
  Award,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Camera,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { TeacherRole } from '../types/auth';
import { Navbar } from '../components/common/Navbar';
import { PrimaryButton } from '../components/common/PrimaryButton';

const ROLE_OPTIONS: TeacherRole[] = [
  'School Teacher',
  'Coaching Faculty',
  'Independent Educator',
  'Institute Administrator',
  'Other'
];

const SUBJECT_OPTIONS = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'General Science'];
const EXPERIENCE_OPTIONS = ['0-2 Years', '3-5 Years', '5-10 Years', '10+ Years'];
const CLASS_OPTIONS = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Dropper / Repeaters'];
const EXAM_OPTIONS = ['JEE Main', 'JEE Advanced', 'NEET UG', 'BITSAT', 'NDA', 'CUET UG', 'GATE', 'Other'];

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face'
];

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [institution, setInstitution] = useState('');
  const [role, setRole] = useState<TeacherRole>('Coaching Faculty');
  const [experience, setExperience] = useState('3-5 Years');

  const [primarySubject, setPrimarySubject] = useState('Physics');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['Physics']);
  const [selectedClasses, setSelectedClasses] = useState<string[]>(['Class 11', 'Class 12']);
  const [selectedExams, setSelectedExams] = useState<string[]>(['JEE Main', 'JEE Advanced']);

  const [avatar, setAvatar] = useState(AVATAR_PRESETS[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Field validation touched states
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    mobile: false,
    password: false,
    confirmPassword: false,
    institution: false
  });

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isPasswordValid = password.length >= 6;
  const isPasswordMatch = password === confirmPassword;

  // Toggle helpers for multi-select
  const toggleSubject = (s: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(s) ? (prev.length > 1 ? prev.filter((item) => item !== s) : prev) : [...prev, s]
    );
  };

  const toggleClass = (c: string) => {
    setSelectedClasses((prev) =>
      prev.includes(c) ? (prev.length > 1 ? prev.filter((item) => item !== c) : prev) : [...prev, c]
    );
  };

  const toggleExam = (e: string) => {
    setSelectedExams((prev) =>
      prev.includes(e) ? (prev.length > 1 ? prev.filter((item) => item !== e) : prev) : [...prev, e]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      mobile: true,
      password: true,
      confirmPassword: true,
      institution: true
    });

    if (!name.trim()) {
      setErrorMsg('Full Name is required.');
      return;
    }
    if (!email.trim() || !isEmailValid) {
      setErrorMsg('Please enter a valid institutional email address.');
      return;
    }
    if (!isPasswordValid) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    if (!isPasswordMatch) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    if (!institution.trim()) {
      setErrorMsg('Institution or coaching name is required.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMsg(null);

      const res = await register({
        name: name.trim(),
        email: email.trim(),
        mobile: mobile.trim(),
        password,
        institution: institution.trim(),
        role,
        primarySubject,
        subjects: selectedSubjects,
        experience,
        classesTaught: selectedClasses,
        competitiveExamsTaught: selectedExams,
        avatar
      });

      if (res.success) {
        navigate('/profile?registered=true');
      } else {
        setErrorMsg(res.error || 'Registration failed.');
      }
    } catch {
      setErrorMsg('An unexpected error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Demo 1-click Preset Fill
  const handleQuickDemoFill = () => {
    setName('Dr. Priya Saxena');
    setEmail('priya.saxena@pw.live');
    setMobile('+91 98234 56789');
    setPassword('physicswallah2026');
    setConfirmPassword('physicswallah2026');
    setInstitution('Physics Wallah Vidyapeeth');
    setRole('Coaching Faculty');
    setPrimarySubject('Mathematics');
    setSelectedSubjects(['Mathematics', 'Physics']);
    setExperience('5-10 Years');
    setSelectedClasses(['Class 10', 'Class 11', 'Class 12']);
    setSelectedExams(['JEE Main', 'JEE Advanced', 'BITSAT']);
    setAvatar(AVATAR_PRESETS[2]);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />

      <main className="flex-1 py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-4xl w-full mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-brand-purple uppercase tracking-wider bg-brand-lavender px-3 py-1 rounded-full">
            Faculty Onboarding
          </span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-brand-textPrimary">
            Create Verified Teacher Account
          </h1>
          <p className="text-xs sm:text-sm text-brand-textSecondary max-w-xl mx-auto">
            Join the Physics Wallah AI Annotation educator network. Transform spoken voice notes into synchronized, handwritten digital teaching videos.
          </p>
        </div>

        {/* Demo Mode Notice Banner & Quick Fill */}
        <div className="p-4 rounded-pw bg-purple-50/80 border border-brand-purple/30 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-brand-purple text-white flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-brand-yellow" />
            </div>
            <div>
              <p className="text-xs font-bold text-brand-textPrimary">
                Demo Onboarding Mode
              </p>
              <p className="text-[11px] text-brand-textSecondary">
                Creates a verified local educator profile in your browser storage. No real credentials needed.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleQuickDemoFill}
            className="text-xs font-bold text-brand-purple bg-white hover:bg-brand-lavender border border-brand-purple/40 px-3 py-1.5 rounded-pw-sm shadow-2xs transition-colors whitespace-nowrap self-stretch sm:self-auto text-center"
          >
            ⚡ Auto-Fill Sample Faculty Profile
          </button>
        </div>

        {/* Registration Card */}
        <div className="bg-white rounded-pw border border-brand-border shadow-card p-6 sm:p-8">
          {errorMsg && (
            <div className="mb-6 p-3 rounded-pw-sm bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Section 1: Basic Personal Info */}
            <div className="space-y-4">
              <h2 className="font-heading font-bold text-sm text-brand-textPrimary border-b border-brand-border pb-2 flex items-center gap-2">
                <User className="w-4 h-4 text-brand-purple" />
                <span>1. Personal & Contact Details</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={() => setTouched((p) => ({ ...p, name: true }))}
                    placeholder="e.g. Prof. Rajesh Gupta"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                  />
                  {touched.name && !name.trim() && (
                    <p className="text-[11px] text-rose-600 mt-1">Full name is required.</p>
                  )}
                </div>

                {/* Professional Email */}
                <div>
                  <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                    Professional Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                    placeholder="e.g. rajesh.gupta@pw.live"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                  />
                  {touched.email && (!email.trim() || !isEmailValid) && (
                    <p className="text-[11px] text-rose-600 mt-1">Valid email is required.</p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                  />
                </div>

                {/* Profile Photo Preset Selector */}
                <div>
                  <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                    Profile Avatar Preset
                  </label>
                  <div className="flex items-center gap-2 pt-1">
                    {AVATAR_PRESETS.map((imgUrl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setAvatar(imgUrl)}
                        className={`w-9 h-9 rounded-full overflow-hidden border-2 transition-transform ${
                          avatar === imgUrl
                            ? 'border-brand-purple ring-2 ring-purple-200 scale-105'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={imgUrl} alt={`Avatar option ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                    <span className="text-[11px] text-brand-textSecondary ml-1">Click to choose avatar</span>
                  </div>
                </div>
              </div>

              {/* Password & Confirm */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-brand-textPrimary">
                      Account Password <span className="text-rose-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-[11px] text-brand-purple font-medium"
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() => setTouched((p) => ({ ...p, password: true }))}
                    placeholder="Min 6 characters"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                  />
                  {touched.password && !isPasswordValid && (
                    <p className="text-[11px] text-rose-600 mt-1">Min 6 characters required.</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                    Confirm Password <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    onBlur={() => setTouched((p) => ({ ...p, confirmPassword: true }))}
                    placeholder="Re-enter password"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                  />
                  {touched.confirmPassword && !isPasswordMatch && (
                    <p className="text-[11px] text-rose-600 mt-1">Passwords do not match.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Section 2: Institutional & Teaching Role */}
            <div className="space-y-4 pt-4">
              <h2 className="font-heading font-bold text-sm text-brand-textPrimary border-b border-brand-border pb-2 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-brand-purple" />
                <span>2. Institution & Educator Role</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Institution / Coaching */}
                <div className="sm:col-span-1">
                  <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                    Institution / Coaching <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    onBlur={() => setTouched((p) => ({ ...p, institution: true }))}
                    placeholder="e.g. PW Vidyapeeth Kota"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                  />
                  {touched.institution && !institution.trim() && (
                    <p className="text-[11px] text-rose-600 mt-1">Institution is required.</p>
                  )}
                </div>

                {/* Teacher Role */}
                <div>
                  <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                    Teacher Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as TeacherRole)}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border border-brand-border bg-white focus:border-brand-purple focus:outline-none"
                  >
                    {ROLE_OPTIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Experience */}
                <div>
                  <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                    Teaching Experience
                  </label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border border-brand-border bg-white focus:border-brand-purple focus:outline-none"
                  >
                    {EXPERIENCE_OPTIONS.map((exp) => (
                      <option key={exp} value={exp}>
                        {exp}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Section 3: Subject & Batch Specializations */}
            <div className="space-y-4 pt-4">
              <h2 className="font-heading font-bold text-sm text-brand-textPrimary border-b border-brand-border pb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-brand-purple" />
                <span>3. Academic Specializations & Syllabi</span>
              </h2>

              {/* Primary Subject */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-brand-textPrimary">
                  Primary Subject & Multiple Subjects Taught (Select all that apply)
                </label>
                <div className="flex flex-wrap gap-2">
                  {SUBJECT_OPTIONS.map((sub) => {
                    const isSelected = selectedSubjects.includes(sub);
                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => {
                          toggleSubject(sub);
                          if (!selectedSubjects.includes(sub)) setPrimarySubject(sub);
                        }}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-pw-sm border transition-colors ${
                          isSelected
                            ? 'bg-purple-100 border-brand-purple text-brand-purple shadow-2xs font-bold'
                            : 'bg-white border-brand-border text-brand-textSecondary hover:border-purple-300'
                        }`}
                      >
                        {isSelected && '✓ '}
                        {sub}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Classes Taught */}
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-bold text-brand-textPrimary">
                  Classes / Student Batches Taught (Multi-select)
                </label>
                <div className="flex flex-wrap gap-2">
                  {CLASS_OPTIONS.map((cls) => {
                    const isSelected = selectedClasses.includes(cls);
                    return (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => toggleClass(cls)}
                        className={`text-xs font-medium px-2.5 py-1 rounded border transition-colors ${
                          isSelected
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold'
                            : 'bg-white border-brand-border text-brand-textSecondary hover:border-emerald-300'
                        }`}
                      >
                        {isSelected && '✓ '}
                        {cls}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Competitive Exams Taught */}
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-bold text-brand-textPrimary">
                  Competitive Entrance Exams Taught (Multi-select)
                </label>
                <div className="flex flex-wrap gap-2">
                  {EXAM_OPTIONS.map((exam) => {
                    const isSelected = selectedExams.includes(exam);
                    return (
                      <button
                        key={exam}
                        type="button"
                        onClick={() => toggleExam(exam)}
                        className={`text-xs font-medium px-2.5 py-1 rounded border transition-colors ${
                          isSelected
                            ? 'bg-amber-50 border-amber-500 text-amber-900 font-bold'
                            : 'bg-white border-brand-border text-brand-textSecondary hover:border-amber-300'
                        }`}
                      >
                        {isSelected && '✓ '}
                        {exam}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Terms & Submit */}
            <div className="pt-4 border-t border-brand-border space-y-4">
              <p className="text-[11px] text-brand-textSecondary leading-relaxed">
                By creating a teacher account, you acknowledge that in this prototype session, data is safely kept in local client storage.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link to="/login" className="text-xs font-semibold text-brand-purple hover:underline order-2 sm:order-1">
                  Already registered? Sign In
                </Link>

                <PrimaryButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                  isLoading={isSubmitting}
                  icon={<ArrowRight className="w-4 h-4 text-brand-yellow" />}
                  iconPosition="right"
                  className="w-full sm:w-auto min-w-[220px] order-1 sm:order-2"
                >
                  {isSubmitting ? 'Initializing Faculty Account...' : 'Complete Teacher Registration'}
                </PrimaryButton>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

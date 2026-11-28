import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  Building2,
  GraduationCap,
  Award,
  Video,
  Clock,
  CheckCircle2,
  Edit3,
  Copy,
  Check,
  Shield,
  Bell,
  Lock,
  LogOut,
  Sparkles,
  MapPin,
  Calendar,
  Layers,
  ArrowRight,
  ExternalLink,
  Save,
  KeyRound,
  FileCheck2,
  Trash2,
  BookOpen,
  Camera,
  Upload,
  X,
  Image as ImageIcon
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProjects } from '../context/ProjectContext';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { StatusBadge } from '../components/common/StatusBadge';
import { TeacherRole, TeacherPreferences } from '../types/auth';

type TabType = 'overview' | 'professional' | 'subjects' | 'videos' | 'settings';

const AVATAR_PRESETS = [
  { id: '1', label: 'Faculty Portrait 1', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=280&q=80' },
  { id: '2', label: 'Faculty Portrait 2', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=280&q=80' },
  { id: '3', label: 'Faculty Portrait 3', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=280&q=80' },
  { id: '4', label: 'Faculty Portrait 4', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=280&q=80' },
  { id: '5', label: 'Faculty Portrait 5', url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=280&q=80' },
  { id: '6', label: 'Faculty Portrait 6', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=280&q=80' }
];

export const TeacherProfilePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, updateProfile } = useAuth();
  const { projects } = useProjects();

  const tabParam = (searchParams.get('tab') as TabType) || 'overview';
  const [activeTab, setActiveTab] = useState<TabType>(tabParam);
  const [copiedId, setCopiedId] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(!!searchParams.get('registered'));

  // Edit Mode state
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editDesignation, setEditDesignation] = useState(user?.designation || '');
  const [editInstitution, setEditInstitution] = useState(user?.institution || '');
  const [editMobile, setEditMobile] = useState(user?.mobile || '');
  const [editLocation, setEditLocation] = useState(user?.location || 'Kota, Rajasthan, India');
  const [editBio, setEditBio] = useState(user?.bio || '');
  const [editExperience, setEditExperience] = useState(user?.experience || '8+ Years');
  const [editRole, setEditRole] = useState<TeacherRole>(user?.role || 'Coaching Faculty');

  // Password Change UI state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // Photo / DP Upload state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [photoCustomUrl, setPhotoCustomUrl] = useState<string>('');
  const [photoUploadError, setPhotoUploadError] = useState<string>('');

  const handleOpenPhotoModal = () => {
    setPhotoPreview(user?.avatar || '');
    setPhotoCustomUrl('');
    setPhotoUploadError('');
    setIsPhotoModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setPhotoUploadError('File size exceeds 5MB limit. Please choose a smaller image.');
      return;
    }

    if (!file.type.startsWith('image/')) {
      setPhotoUploadError('Please select a valid image file (PNG, JPG, JPEG, WEBP).');
      return;
    }

    setPhotoUploadError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
        setPhotoCustomUrl('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSavePhoto = () => {
    const finalAvatar = photoCustomUrl.trim() || photoPreview || user?.avatar || '';
    if (finalAvatar) {
      updateProfile({ avatar: finalAvatar });
    }
    setIsPhotoModalOpen(false);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 4000);
  };

  // Sync activeTab with URL query param
  useEffect(() => {
    if (searchParams.get('tab')) {
      setActiveTab(searchParams.get('tab') as TabType);
    }
  }, [searchParams]);

  const handleTabChange = (t: TabType) => {
    setActiveTab(t);
    setSearchParams({ tab: t });
  };

  // Copy Teacher ID
  const handleCopyTeacherId = async () => {
    if (!user?.id) return;
    try {
      await navigator.clipboard.writeText(user.id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch (e) {
      console.warn('Failed to copy', e);
    }
  };

  // Save Profile Edits
  const handleSaveProfile = () => {
    updateProfile({
      name: editName.trim() || user?.name,
      designation: editDesignation.trim() || user?.designation,
      institution: editInstitution.trim() || user?.institution,
      mobile: editMobile.trim() || user?.mobile,
      location: editLocation.trim(),
      bio: editBio.trim(),
      experience: editExperience,
      role: editRole
    });
    setIsEditing(false);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  // Password change demo
  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    if (!currentPassword) {
      setPasswordError('Please enter your current password.');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }
    setPasswordSuccess(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPasswordSuccess(false), 4000);
  };

  // Toggle Preferences
  const handleTogglePref = (key: keyof TeacherPreferences) => {
    if (!user) return;
    const nextPrefs = { ...user.preferences, [key]: !user.preferences[key] };
    updateProfile({ preferences: nextPrefs });
  };

  // Calculate Real Project Statistics
  const totalVideos = projects.length;
  const completedProjects = projects.filter((p) => p.status === 'completed').length;
  const totalDurationSeconds = projects.reduce((acc, p) => acc + (p.duration || 0), 0);
  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = Math.floor(secs % 60);
    return mins > 0 ? `${mins}m ${rem}s` : `${rem}s`;
  };

  if (!user && !isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col bg-brand-bg">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-6 text-center">
          <div className="bg-white p-8 rounded-pw border border-brand-border max-w-md w-full space-y-4 shadow-card">
            <User className="w-12 h-12 text-brand-purple mx-auto" />
            <h2 className="font-heading font-bold text-xl text-brand-textPrimary">Teacher Login Required</h2>
            <p className="text-xs text-brand-textSecondary">
              Sign in with your faculty credentials to manage your profile and digital whiteboard projects.
            </p>
            <Link to="/login">
              <PrimaryButton variant="primary" className="w-full justify-center">
                Sign In to Teacher Portal
              </PrimaryButton>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const currentTeacher = user!;

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar className="hidden md:flex" />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          {/* Notification Toast */}
          {showSuccessToast && (
            <div className="p-3.5 rounded-pw bg-emerald-50 border border-emerald-300 text-xs text-emerald-800 flex items-center justify-between shadow-2xs animate-in fade-in">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span className="font-medium">
                  Teacher Profile verified and active in local educator session!
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowSuccessToast(false)}
                className="text-emerald-700 hover:text-emerald-900 font-bold ml-2 text-xs"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Profile Header Card */}
          <div className="bg-white rounded-pw border border-brand-border shadow-card overflow-hidden">
            {/* Cover Banner */}
            <div className="h-32 sm:h-40 bg-gradient-to-r from-brand-purple via-[#6855F8] to-[#8675FF] relative overflow-hidden">
              {/* Subtle ambient light shapes */}
              <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/15 blur-xl pointer-events-none" />
              <div className="absolute -bottom-8 left-1/3 w-36 h-36 rounded-full bg-brand-yellow/20 blur-lg pointer-events-none" />
              <div className="absolute top-1/2 right-1/4 w-24 h-24 rounded-full bg-white/10 blur-md pointer-events-none" />

              <div className="absolute top-3 right-3 flex items-center gap-2">
                <span className="text-[11px] font-bold text-white bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/25 flex items-center gap-1.5 shadow-sm">
                  <Shield className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>Physics Wallah Verified Faculty</span>
                </span>
              </div>
            </div>

            {/* Profile Info Row */}
            <div className="px-6 pb-6 pt-0 relative">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-14 sm:-mt-16 mb-4">
                {/* Avatar & Core Badges */}
                <div className="flex items-end gap-4">
                  <div
                    className="relative group cursor-pointer"
                    onClick={handleOpenPhotoModal}
                    title="Click to update Profile Picture (DP)"
                  >
                    <img
                      src={currentTeacher.avatar}
                      alt={currentTeacher.name}
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-white object-cover shadow-card bg-white group-hover:brightness-90 transition-all"
                    />
                    <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[11px] font-bold gap-0.5">
                      <Camera className="w-5 h-5 text-white" />
                      <span className="bg-black/50 px-2 py-0.5 rounded-full text-[10px]">Change DP</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenPhotoModal();
                      }}
                      className="absolute bottom-1 right-1 p-2 rounded-full bg-brand-purple text-white shadow-soft-purple hover:scale-110 transition-transform"
                      title="Update Profile Photo (DP)"
                    >
                      <Camera className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-1 mb-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-brand-textPrimary">
                        {currentTeacher.name}
                      </h1>
                      {/* Teacher ID with Copy */}
                      <button
                        type="button"
                        onClick={handleCopyTeacherId}
                        className="font-mono text-xs font-bold text-brand-purple bg-purple-50 hover:bg-purple-100 px-2.5 py-0.5 rounded border border-purple-200 flex items-center gap-1 transition-colors"
                        title="Copy Teacher ID"
                      >
                        <span>{currentTeacher.id}</span>
                        {copiedId ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3 text-slate-400" />
                        )}
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm font-semibold text-brand-textSecondary">
                      {currentTeacher.designation}
                    </p>

                    <div className="flex items-center gap-3 text-xs text-brand-textSecondary pt-0.5 flex-wrap">
                      <span className="flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-brand-purple" />
                        <span>{currentTeacher.institution}</span>
                      </span>
                      {currentTeacher.location && (
                        <span className="flex items-center gap-1 hidden sm:inline-flex">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{currentTeacher.location}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Header CTA Buttons */}
                <div className="flex items-center gap-2 self-start sm:self-end">
                  <button
                    type="button"
                    onClick={handleOpenPhotoModal}
                    className="px-3 py-2 rounded-pw-sm text-xs font-bold border border-brand-border bg-white text-brand-textPrimary hover:border-purple-300 hover:text-brand-purple transition-colors flex items-center gap-1.5 shadow-xs"
                    title="Change Profile Picture (DP)"
                  >
                    <Camera className="w-3.5 h-3.5 text-brand-purple" />
                    <span>Change DP</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(!isEditing);
                      if (!isEditing) handleTabChange('overview');
                    }}
                    className={`px-3.5 py-2 rounded-pw-sm text-xs font-bold border transition-colors flex items-center gap-1.5 ${
                      isEditing
                        ? 'bg-purple-50 text-brand-purple border-brand-purple'
                        : 'bg-white text-brand-textPrimary border-brand-border hover:border-purple-300'
                    }`}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
                  </button>

                  <Link to="/create">
                    <PrimaryButton
                      variant="primary"
                      size="sm"
                      icon={<Sparkles className="w-3.5 h-3.5 text-brand-yellow" />}
                    >
                      New Teaching Video
                    </PrimaryButton>
                  </Link>
                </div>
              </div>

              {/* Bio snippet */}
              {currentTeacher.bio && (
                <p className="text-xs text-brand-textSecondary max-w-3xl leading-relaxed pt-2 border-t border-brand-border">
                  {currentTeacher.bio}
                </p>
              )}
            </div>
          </div>

          {/* Real Teaching Statistics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-pw border border-brand-border shadow-card hover:border-purple-200 transition-colors">
              <span className="text-[11px] font-bold text-brand-textSecondary uppercase tracking-wider block mb-1">
                Total Videos
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-heading font-extrabold text-2xl text-brand-textPrimary">
                  {totalVideos}
                </span>
                <span className="text-[11px] text-emerald-600 font-semibold">Active Studio</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-pw border border-brand-border shadow-card hover:border-purple-200 transition-colors">
              <span className="text-[11px] font-bold text-brand-textSecondary uppercase tracking-wider block mb-1">
                Completed Exports
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-heading font-extrabold text-2xl text-brand-textPrimary">
                  {completedProjects}
                </span>
                <span className="text-[11px] text-purple-600 font-semibold">1080p MP4</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-pw border border-brand-border shadow-card hover:border-purple-200 transition-colors">
              <span className="text-[11px] font-bold text-brand-textSecondary uppercase tracking-wider block mb-1">
                Total Teaching Time
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-heading font-extrabold text-2xl text-brand-textPrimary">
                  {formatDuration(totalDurationSeconds)}
                </span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-pw border border-brand-border shadow-card hover:border-purple-200 transition-colors">
              <span className="text-[11px] font-bold text-brand-textSecondary uppercase tracking-wider block mb-1">
                Primary Specialty
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-heading font-extrabold text-xl text-brand-purple truncate">
                  {currentTeacher.primarySubject}
                </span>
              </div>
            </div>
          </div>

          {/* Profile Navigation Tabs */}
          <div className="bg-white rounded-pw border border-brand-border shadow-card overflow-hidden">
            <div className="border-b border-brand-border px-4 sm:px-6 flex items-center gap-1 sm:gap-4 overflow-x-auto">
              {[
                { id: 'overview', label: 'Overview', icon: Layers },
                { id: 'professional', label: 'Professional Info', icon: GraduationCap },
                { id: 'subjects', label: 'Subjects & Exams', icon: Award },
                { id: 'videos', label: `Teaching Videos (${totalVideos})`, icon: Video },
                { id: 'settings', label: 'Account Settings', icon: Lock }
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id as TabType)}
                    className={`py-3.5 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
                      isActive
                        ? 'border-brand-purple text-brand-purple'
                        : 'border-transparent text-brand-textSecondary hover:text-brand-textPrimary hover:border-slate-300'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-brand-purple' : 'text-slate-400'}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab 1: Overview */}
            {activeTab === 'overview' && (
              <div className="p-6 space-y-6">
                {isEditing ? (
                  /* Edit Personal Information Form */
                  <div className="bg-purple-50/50 p-5 rounded-pw border border-brand-purple/30 space-y-4">
                    <div className="flex items-center justify-between border-b border-brand-purple/20 pb-2">
                      <h2 className="font-heading font-bold text-sm text-brand-textPrimary flex items-center gap-2">
                        <Edit3 className="w-4 h-4 text-brand-purple" />
                        <span>Edit Educator Profile</span>
                      </h2>
                      <span className="text-[11px] text-brand-purple font-medium">Demo Profile Editor</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-brand-textPrimary mb-1">Full Name</label>
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full text-xs px-3.5 py-2.5 rounded-pw-sm border border-brand-border bg-white focus:border-brand-purple focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-brand-textPrimary mb-1">Designation</label>
                        <input
                          type="text"
                          value={editDesignation}
                          onChange={(e) => setEditDesignation(e.target.value)}
                          className="w-full text-xs px-3.5 py-2.5 rounded-pw-sm border border-brand-border bg-white focus:border-brand-purple focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-brand-textPrimary mb-1">Institution</label>
                        <input
                          type="text"
                          value={editInstitution}
                          onChange={(e) => setEditInstitution(e.target.value)}
                          className="w-full text-xs px-3.5 py-2.5 rounded-pw-sm border border-brand-border bg-white focus:border-brand-purple focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-brand-textPrimary mb-1">Mobile</label>
                        <input
                          type="text"
                          value={editMobile}
                          onChange={(e) => setEditMobile(e.target.value)}
                          className="w-full text-xs px-3.5 py-2.5 rounded-pw-sm border border-brand-border bg-white focus:border-brand-purple focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-brand-textPrimary mb-1">Location</label>
                        <input
                          type="text"
                          value={editLocation}
                          onChange={(e) => setEditLocation(e.target.value)}
                          className="w-full text-xs px-3.5 py-2.5 rounded-pw-sm border border-brand-border bg-white focus:border-brand-purple focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-brand-textPrimary mb-1">Teaching Experience</label>
                        <input
                          type="text"
                          value={editExperience}
                          onChange={(e) => setEditExperience(e.target.value)}
                          className="w-full text-xs px-3.5 py-2.5 rounded-pw-sm border border-brand-border bg-white focus:border-brand-purple focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-brand-textPrimary mb-1">Biography</label>
                        <textarea
                          rows={3}
                          value={editBio}
                          onChange={(e) => setEditBio(e.target.value)}
                          className="w-full text-xs px-3.5 py-2 rounded-pw-sm border border-brand-border bg-white focus:border-brand-purple focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-800"
                      >
                        Cancel
                      </button>
                      <PrimaryButton variant="primary" size="sm" onClick={handleSaveProfile} icon={<Save className="w-3.5 h-3.5" />}>
                        Save Changes
                      </PrimaryButton>
                    </div>
                  </div>
                ) : null}

                {/* Quick Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Card 1: Key Profile Highlights */}
                  <div className="space-y-4 p-5 rounded-pw-sm bg-brand-bg border border-brand-border">
                    <h3 className="font-heading font-bold text-sm text-brand-textPrimary flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-brand-purple" />
                      <span>Educator Credentials</span>
                    </h3>
                    <div className="space-y-2.5 text-xs">
                      <div className="flex justify-between py-1 border-b border-slate-200">
                        <span className="text-brand-textSecondary font-medium">Teacher ID</span>
                        <span className="font-mono font-bold text-brand-purple">{currentTeacher.id}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-200">
                        <span className="text-brand-textSecondary font-medium">Institution</span>
                        <span className="font-semibold text-brand-textPrimary">{currentTeacher.institution}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-200">
                        <span className="text-brand-textSecondary font-medium">Teacher Role</span>
                        <span className="font-semibold text-brand-textPrimary">{currentTeacher.role}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-200">
                        <span className="text-brand-textSecondary font-medium">Experience</span>
                        <span className="font-semibold text-brand-textPrimary">{currentTeacher.experience}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-brand-textSecondary font-medium">Email</span>
                        <span className="font-semibold text-brand-textPrimary">{currentTeacher.email}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Specializations & Exams */}
                  <div className="space-y-4 p-5 rounded-pw-sm bg-brand-bg border border-brand-border">
                    <h3 className="font-heading font-bold text-sm text-brand-textPrimary flex items-center gap-2">
                      <Award className="w-4 h-4 text-amber-600" />
                      <span>Subjects & Competitive Exams</span>
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <span className="text-[11px] font-bold text-brand-textSecondary block mb-1">
                          Specialized Subjects:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {currentTeacher.subjects.map((s) => (
                            <span key={s} className="text-xs font-semibold px-2.5 py-1 rounded bg-purple-50 text-brand-purple border border-purple-200">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-[11px] font-bold text-brand-textSecondary block mb-1">
                          Competitive Exam Syllabi:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {currentTeacher.competitiveExamsTaught.map((e) => (
                            <span key={e} className="text-xs font-semibold px-2.5 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200">
                              {e}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-[11px] font-bold text-brand-textSecondary block mb-1">
                          Classes Taught:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {currentTeacher.classesTaught.map((c) => (
                            <span key={c} className="text-xs font-semibold px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Projects preview row */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-sm text-brand-textPrimary">
                      Recent Digital Whiteboard Solutions
                    </h3>
                    <Link to="/projects" className="text-xs font-bold text-brand-purple hover:underline flex items-center gap-1">
                      <span>View All ({totalVideos})</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {projects.slice(0, 2).map((proj) => (
                      <div key={proj.id} className="p-3.5 rounded-pw-sm bg-white border border-brand-border flex items-center justify-between gap-3 shadow-2xs hover:border-brand-purple transition-colors">
                        <div className="min-w-0">
                          <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded border border-slate-200">
                            {proj.id}
                          </span>
                          <Link to={`/editor/${proj.id}`} className="font-heading font-bold text-xs text-brand-textPrimary block truncate mt-1 hover:text-brand-purple">
                            {proj.title}
                          </Link>
                          <span className="text-[11px] text-brand-textSecondary">
                            {proj.subject} • {proj.duration}s
                          </span>
                        </div>
                        <Link to={`/editor/${proj.id}`}>
                          <button className="text-xs font-bold text-brand-purple bg-brand-lavender px-2.5 py-1 rounded hover:bg-purple-100">
                            Open
                          </button>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Professional Information */}
            {activeTab === 'professional' && (
              <div className="p-6 space-y-6">
                <div className="max-w-2xl space-y-4">
                  <h3 className="font-heading font-bold text-base text-brand-textPrimary border-b border-brand-border pb-2">
                    Verified Educator Profile Details
                  </h3>

                  <div className="divide-y divide-brand-border text-xs sm:text-sm">
                    <div className="py-3 flex justify-between">
                      <span className="text-brand-textSecondary font-medium">Full Name</span>
                      <span className="font-bold text-brand-textPrimary">{currentTeacher.name}</span>
                    </div>
                    <div className="py-3 flex justify-between">
                      <span className="text-brand-textSecondary font-medium">Teacher ID</span>
                      <span className="font-mono font-bold text-brand-purple">{currentTeacher.id}</span>
                    </div>
                    <div className="py-3 flex justify-between">
                      <span className="text-brand-textSecondary font-medium">Professional Email</span>
                      <span className="font-semibold text-brand-textPrimary">{currentTeacher.email}</span>
                    </div>
                    <div className="py-3 flex justify-between">
                      <span className="text-brand-textSecondary font-medium">Contact Number</span>
                      <span className="font-semibold text-brand-textPrimary">{currentTeacher.mobile}</span>
                    </div>
                    <div className="py-3 flex justify-between">
                      <span className="text-brand-textSecondary font-medium">Institution / Coaching</span>
                      <span className="font-semibold text-brand-textPrimary">{currentTeacher.institution}</span>
                    </div>
                    <div className="py-3 flex justify-between">
                      <span className="text-brand-textSecondary font-medium">Designation</span>
                      <span className="font-semibold text-brand-textPrimary">{currentTeacher.designation}</span>
                    </div>
                    <div className="py-3 flex justify-between">
                      <span className="text-brand-textSecondary font-medium">Role</span>
                      <span className="font-semibold text-brand-textPrimary">{currentTeacher.role}</span>
                    </div>
                    <div className="py-3 flex justify-between">
                      <span className="text-brand-textSecondary font-medium">Teaching Experience</span>
                      <span className="font-semibold text-brand-textPrimary">{currentTeacher.experience}</span>
                    </div>
                    <div className="py-3 flex justify-between">
                      <span className="text-brand-textSecondary font-medium">Campus Location</span>
                      <span className="font-semibold text-brand-textPrimary">{currentTeacher.location || 'Kota, Rajasthan'}</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(true);
                        handleTabChange('overview');
                      }}
                      className="text-xs font-bold text-brand-purple border border-brand-purple px-3 py-1.5 rounded-pw-sm hover:bg-brand-lavender transition-colors inline-flex items-center gap-1.5"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Information</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Subjects & Exams */}
            {activeTab === 'subjects' && (
              <div className="p-6 space-y-6">
                <div className="space-y-4">
                  <h3 className="font-heading font-bold text-base text-brand-textPrimary border-b border-brand-border pb-2">
                    Curriculum & Exam Portfolio
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Subjects */}
                    <div className="p-5 rounded-pw bg-brand-bg border border-brand-border space-y-3">
                      <h4 className="text-xs font-bold text-brand-textPrimary uppercase tracking-wider flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-brand-purple" />
                        <span>Subjects Taught</span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {currentTeacher.subjects.map((sub) => (
                          <div key={sub} className="px-3 py-1.5 rounded-pw-sm bg-white border border-brand-border text-xs font-bold text-brand-textPrimary flex items-center gap-1.5 shadow-2xs">
                            <span className="w-2 h-2 rounded-full bg-brand-purple" />
                            <span>{sub}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Competitive Exams */}
                    <div className="p-5 rounded-pw bg-brand-bg border border-brand-border space-y-3">
                      <h4 className="text-xs font-bold text-brand-textPrimary uppercase tracking-wider flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-amber-600" />
                        <span>Target Entrance Exams</span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {currentTeacher.competitiveExamsTaught.map((ex) => (
                          <div key={ex} className="px-3 py-1.5 rounded-pw-sm bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 flex items-center gap-1.5 shadow-2xs">
                            <span className="w-2 h-2 rounded-full bg-amber-500" />
                            <span>{ex}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Classes */}
                    <div className="p-5 rounded-pw bg-brand-bg border border-brand-border space-y-3">
                      <h4 className="text-xs font-bold text-brand-textPrimary uppercase tracking-wider flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4 text-emerald-600" />
                        <span>Student Cohorts / Classes</span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {currentTeacher.classesTaught.map((cls) => (
                          <div key={cls} className="px-3 py-1.5 rounded-pw-sm bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 flex items-center gap-1.5 shadow-2xs">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            <span>{cls}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 4: My Teaching Videos */}
            {activeTab === 'videos' && (
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-brand-border pb-3">
                  <div>
                    <h3 className="font-heading font-bold text-base text-brand-textPrimary">
                      Educator Video Library
                    </h3>
                    <p className="text-xs text-brand-textSecondary">
                      Actual synchronized digital whiteboard lessons created under this teacher profile.
                    </p>
                  </div>
                  <Link to="/create">
                    <PrimaryButton variant="primary" size="sm" icon={<Sparkles className="w-3.5 h-3.5 text-brand-yellow" />}>
                      Create Video
                    </PrimaryButton>
                  </Link>
                </div>

                <div className="divide-y divide-brand-border">
                  {projects.map((proj) => (
                    <div key={proj.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-pw-sm bg-purple-100 flex items-center justify-center flex-shrink-0 text-brand-purple mt-0.5">
                          <Video className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded border border-slate-200">
                              {proj.id}
                            </span>
                            <Link to={`/editor/${proj.id}`} className="font-heading font-bold text-sm text-brand-textPrimary hover:text-brand-purple truncate">
                              {proj.title}
                            </Link>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-brand-textSecondary mt-0.5 flex-wrap">
                            <span className="text-brand-purple font-semibold">{proj.subject}</span>
                            {proj.targetExam && proj.targetExam !== 'Not Exam Specific' && (
                              <>
                                <span>•</span>
                                <span className="text-amber-800 font-semibold">{proj.targetExam}</span>
                              </>
                            )}
                            <span>•</span>
                            <span>{proj.duration}s</span>
                            <span>•</span>
                            <span className="truncate">{proj.questionFileName}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <StatusBadge status={proj.status} />
                        <Link to={`/editor/${proj.id}`}>
                          <button className="px-3 py-1.5 rounded-pw-sm text-xs font-bold bg-brand-lavender text-brand-purple hover:bg-purple-100 transition-colors">
                            Open Editor
                          </button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 5: Account Settings */}
            {activeTab === 'settings' && (
              <div className="p-6 space-y-8 max-w-3xl">
                {/* 0. Profile Photo / DP Section */}
                <div className="space-y-4 p-4 rounded-pw bg-brand-bg border border-brand-border">
                  <div className="border-b border-brand-border pb-2">
                    <h3 className="font-heading font-bold text-sm text-brand-textPrimary flex items-center gap-2">
                      <Camera className="w-4 h-4 text-brand-purple" />
                      <span>Profile Photo & Display Picture (DP)</span>
                    </h3>
                    <p className="text-xs text-brand-textSecondary">
                      Update your educator profile image visible across the platform
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div
                      className="relative group cursor-pointer"
                      onClick={handleOpenPhotoModal}
                      title="Click to change DP"
                    >
                      <img
                        src={currentTeacher.avatar}
                        alt={currentTeacher.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-brand-purple shadow-sm group-hover:brightness-90 transition-all"
                      />
                      <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Camera className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <div className="space-y-1 text-center sm:text-left flex-1">
                      <div className="text-xs font-bold text-brand-textPrimary">{currentTeacher.name}</div>
                      <p className="text-[11px] text-brand-textSecondary">
                        Supports JPG, PNG, WEBP (Max 5MB), or select from curated faculty presets.
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1 justify-center sm:justify-start">
                        <button
                          type="button"
                          onClick={handleOpenPhotoModal}
                          className="px-3.5 py-1.5 rounded-pw-sm bg-brand-purple text-white text-xs font-bold hover:bg-brand-purpleHover transition-colors inline-flex items-center gap-1.5 shadow-sm"
                        >
                          <Camera className="w-3.5 h-3.5" />
                          <span>Upload / Select New DP</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 1. Change Password */}
                <div className="space-y-4">
                  <div className="border-b border-brand-border pb-2">
                    <h3 className="font-heading font-bold text-sm text-brand-textPrimary flex items-center gap-2">
                      <KeyRound className="w-4 h-4 text-brand-purple" />
                      <span>Security & Password</span>
                    </h3>
                    <p className="text-xs text-brand-textSecondary">Update your teacher portal password</p>
                  </div>

                  {passwordSuccess && (
                    <div className="p-3 rounded-pw-sm bg-emerald-50 border border-emerald-300 text-xs text-emerald-800 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Password changed successfully (Demo simulation).</span>
                    </div>
                  )}

                  {passwordError && (
                    <div className="p-3 rounded-pw-sm bg-rose-50 border border-rose-300 text-xs text-rose-700">
                      {passwordError}
                    </div>
                  )}

                  <form onSubmit={handleChangePassword} className="space-y-3 max-w-md">
                    <div>
                      <label className="block text-xs font-bold text-brand-textPrimary mb-1">Current Password</label>
                      <input
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full text-xs px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-brand-textPrimary mb-1">New Password</label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        className="w-full text-xs px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-brand-textPrimary mb-1">Confirm New Password</label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-type new password"
                        className="w-full text-xs px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                      />
                    </div>
                    <PrimaryButton type="submit" variant="primary" size="sm">
                      Update Password
                    </PrimaryButton>
                  </form>
                </div>

                {/* 2. Notification Preferences */}
                <div className="space-y-4 pt-4 border-t border-brand-border">
                  <div className="border-b border-brand-border pb-2">
                    <h3 className="font-heading font-bold text-sm text-brand-textPrimary flex items-center gap-2">
                      <Bell className="w-4 h-4 text-brand-purple" />
                      <span>Notification Preferences</span>
                    </h3>
                    <p className="text-xs text-brand-textSecondary">Manage email and platform alert triggers</p>
                  </div>

                  <div className="space-y-3">
                    <label className="flex items-center justify-between p-3 rounded-pw-sm bg-brand-bg border border-brand-border cursor-pointer">
                      <div>
                        <span className="text-xs font-bold text-brand-textPrimary block">Email Digests & Reports</span>
                        <span className="text-[11px] text-brand-textSecondary">Receive weekly video views and student engagement metrics</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={currentTeacher.preferences?.emailNotifications ?? true}
                        onChange={() => handleTogglePref('emailNotifications')}
                        className="w-4 h-4 text-brand-purple rounded"
                      />
                    </label>

                    <label className="flex items-center justify-between p-3 rounded-pw-sm bg-brand-bg border border-brand-border cursor-pointer">
                      <div>
                        <span className="text-xs font-bold text-brand-textPrimary block">Video Render Alerts</span>
                        <span className="text-[11px] text-brand-textSecondary">Notify when 1080p MP4 synthesis is complete and ready to download</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={currentTeacher.preferences?.videoRenderAlerts ?? true}
                        onChange={() => handleTogglePref('videoRenderAlerts')}
                        className="w-4 h-4 text-brand-purple rounded"
                      />
                    </label>

                    <label className="flex items-center justify-between p-3 rounded-pw-sm bg-brand-bg border border-brand-border cursor-pointer">
                      <div>
                        <span className="text-xs font-bold text-brand-textPrimary block">Student Doubt & Question Alerts</span>
                        <span className="text-[11px] text-brand-textSecondary">Notifications when students ask doubts on your annotated solutions</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={currentTeacher.preferences?.studentQuestionAlerts ?? true}
                        onChange={() => handleTogglePref('studentQuestionAlerts')}
                        className="w-4 h-4 text-brand-purple rounded"
                      />
                    </label>
                  </div>
                </div>

                {/* 3. Session & Logout */}
                <div className="space-y-4 pt-4 border-t border-brand-border">
                  <div className="border-b border-brand-border pb-2">
                    <h3 className="font-heading font-bold text-sm text-brand-textPrimary flex items-center gap-2">
                      <LogOut className="w-4 h-4 text-rose-600" />
                      <span>Educator Session</span>
                    </h3>
                    <p className="text-xs text-brand-textSecondary">Sign out of your active browser session</p>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-pw-sm bg-rose-50/50 border border-rose-200">
                    <div>
                      <span className="text-xs font-bold text-brand-textPrimary block">Log Out of Teacher Account</span>
                      <span className="text-[11px] text-brand-textSecondary">Your local whiteboard video projects remain safe in browser storage.</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        navigate('/login');
                      }}
                      className="px-3.5 py-1.5 rounded-pw-sm text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Update Profile Photo / DP Modal */}
      {isPhotoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-pw border border-brand-border shadow-2xl max-w-lg w-full overflow-hidden space-y-0">
            {/* Modal Header */}
            <div className="p-5 border-b border-brand-border flex items-center justify-between bg-brand-bg/50">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-brand-lavender text-brand-purple flex items-center justify-center">
                  <Camera className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base text-brand-textPrimary">
                    Update Profile Photo (DP)
                  </h3>
                  <p className="text-xs text-brand-textSecondary">
                    Upload your picture from device or select a faculty avatar preset
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsPhotoModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
              {/* Photo Preview Section */}
              <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-pw bg-brand-lavender/40 border border-brand-purple/20">
                <div className="relative">
                  <img
                    src={photoCustomUrl.trim() || photoPreview || currentTeacher.avatar}
                    alt="Preview DP"
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-3 border-brand-purple shadow-md bg-white"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-brand-purple text-white p-1 rounded-full text-[10px]">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="space-y-2 text-center sm:text-left flex-1">
                  <h4 className="text-sm font-bold text-brand-textPrimary">Active Photo Preview</h4>
                  <p className="text-xs text-brand-textSecondary">
                    This photo will be displayed across your digital whiteboard studio, dashboard, and public profile.
                  </p>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3.5 py-1.5 rounded-pw-sm bg-brand-purple text-white font-bold text-xs hover:bg-brand-purpleHover transition-colors inline-flex items-center gap-1.5 shadow-sm"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Image from Device</span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
              </div>

              {photoUploadError && (
                <div className="p-3 rounded-pw-sm bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                  {photoUploadError}
                </div>
              )}

              {/* Preset Avatars */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold text-brand-textPrimary uppercase tracking-wider">
                  Or Choose from Faculty Portrait Presets
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {AVATAR_PRESETS.map((preset) => {
                    const isSelected =
                      (photoCustomUrl.trim() === '' && photoPreview === preset.url) ||
                      (!photoPreview && currentTeacher.avatar === preset.url);
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setPhotoPreview(preset.url);
                          setPhotoCustomUrl('');
                          setPhotoUploadError('');
                        }}
                        className={`relative rounded-full p-1 transition-all group ${
                          isSelected
                            ? 'ring-3 ring-brand-purple scale-105'
                            : 'hover:ring-2 hover:ring-brand-purple/50 opacity-80 hover:opacity-100'
                        }`}
                        title={preset.label}
                      >
                        <img
                          src={preset.url}
                          alt={preset.label}
                          className="w-12 h-12 rounded-full object-cover shadow-xs"
                        />
                        {isSelected && (
                          <div className="absolute top-0 right-0 w-4 h-4 rounded-full bg-brand-purple text-white flex items-center justify-center text-[10px]">
                            ✓
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Image URL Option */}
              <div className="space-y-1.5 pt-2 border-t border-brand-border">
                <label className="block text-xs font-bold text-brand-textPrimary">
                  Or Paste Direct Image URL
                </label>
                <input
                  type="url"
                  value={photoCustomUrl}
                  onChange={(e) => {
                    setPhotoCustomUrl(e.target.value);
                    setPhotoUploadError('');
                  }}
                  placeholder="https://example.com/my-photo.jpg"
                  className="w-full text-xs px-3.5 py-2 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                />
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-4 bg-brand-bg border-t border-brand-border flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsPhotoModalOpen(false)}
                className="px-4 py-2 rounded-pw-sm border border-brand-border text-xs font-bold text-brand-textSecondary hover:bg-white transition-colors"
              >
                Cancel
              </button>
              <PrimaryButton
                type="button"
                variant="primary"
                size="sm"
                onClick={handleSavePhoto}
              >
                Save DP / Profile Photo
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

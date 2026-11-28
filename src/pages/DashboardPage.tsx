import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Video,
  CheckCircle2,
  Clock,
  Sparkles,
  Play,
  Download,
  Trash2,
  ArrowRight,
  ExternalLink,
  Search,
  Filter,
  BarChart3,
  User
} from 'lucide-react';
import { useProjects } from '../context/ProjectContext';
import { useAuth } from '../context/AuthContext';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { StatusBadge } from '../components/common/StatusBadge';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { ExportModal } from '../components/editor/ExportModal';
import { Project } from '../types';

export const DashboardPage: React.FC = () => {
  const { projects, deleteProject } = useProjects();
  const { user } = useAuth();
  const [selectedExportProject, setSelectedExportProject] = useState<Project | null>(null);

  const totalProjects = projects.length;
  const completedProjects = projects.filter((p) => p.status === 'completed').length;
  const processingProjects = projects.filter((p) => p.status === 'processing').length;
  const totalWatchTime = projects.reduce((acc, p) => acc + (p.duration || 0), 0);

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = Math.floor(secs % 60);
    return `${mins}m ${remaining}s`;
  };

  const formatDate = (isoString: string) => {
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return 'Recent';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Sidebar */}
        <Sidebar className="hidden md:flex" />

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 overflow-y-auto">
          {/* Welcome Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 bg-white p-6 rounded-pw border border-brand-border shadow-card">
            <div className="flex items-start gap-4">
              {/* Clickable Teacher Identity */}
              <Link
                to="/profile"
                title="View Educator Profile"
                className="group relative flex-shrink-0"
              >
                <img
                  src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80'}
                  alt={user?.name || 'Faculty'}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-brand-purple group-hover:scale-105 transition-all shadow-md"
                />
                <div
                  className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-[10px] text-white font-bold"
                  title="Active Verified Educator"
                >
                  ✓
                </div>
              </Link>

              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to="/profile"
                    className="text-xs font-bold text-brand-purple bg-brand-lavender px-2.5 py-0.5 rounded-full hover:bg-purple-200 transition-colors inline-flex items-center gap-1"
                  >
                    <span>ID: {user?.id || 'PW-FAC-2026-084'}</span>
                  </Link>
                  <span className="text-xs text-brand-textSecondary truncate">
                    {user?.institution || 'Physics Wallah Vidyapeeth'}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    Verified Faculty
                  </span>
                </div>

                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-textPrimary flex items-center gap-2 flex-wrap">
                  <span>Welcome back,</span>
                  <Link
                    to="/profile"
                    className="text-brand-purple hover:underline inline-flex items-center gap-1.5"
                    title="Go to Teacher Profile"
                  >
                    {user?.name || 'Educator'}
                  </Link>
                </h1>

                <p className="text-xs sm:text-sm text-brand-textSecondary">
                  {user?.designation || user?.role || 'Senior Faculty'} • {user?.primarySubject || 'Mathematics & Physics'} • Ready to record today's synchronized whiteboard lectures.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2 lg:pt-0">
              <Link to="/profile">
                <button
                  type="button"
                  className="px-4 py-2.5 rounded-pw border border-brand-purple text-brand-purple font-bold text-sm hover:bg-brand-lavender transition-all flex items-center gap-2 shadow-sm"
                >
                  <User className="w-4 h-4" />
                  <span>My Profile</span>
                </button>
              </Link>
              <Link to="/create">
                <PrimaryButton
                  variant="primary"
                  size="lg"
                  icon={<Plus className="w-5 h-5 text-brand-yellow" />}
                  className="w-full sm:w-auto"
                >
                  Create New Video
                </PrimaryButton>
              </Link>
            </div>
          </div>

          {/* Metric Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card 1: Total Projects */}
            <div className="bg-white p-5 rounded-pw border border-brand-border shadow-card hover:border-brand-purple/40 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-brand-textSecondary uppercase tracking-wider">
                  Total Projects
                </span>
                <div className="w-9 h-9 rounded-pw bg-brand-lavender text-brand-purple flex items-center justify-center">
                  <Video className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-heading font-extrabold text-3xl text-brand-textPrimary">
                  {totalProjects}
                </span>
                <span className="text-xs text-emerald-600 font-semibold">+2 this week</span>
              </div>
              <p className="text-[11px] text-brand-textSecondary mt-1">Teaching video solutions</p>
            </div>

            {/* Card 2: Completed Videos */}
            <div className="bg-white p-5 rounded-pw border border-brand-border shadow-card hover:border-emerald-300 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-brand-textSecondary uppercase tracking-wider">
                  Completed Videos
                </span>
                <div className="w-9 h-9 rounded-pw bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-heading font-extrabold text-3xl text-brand-textPrimary">
                  {completedProjects}
                </span>
                <span className="text-xs text-emerald-600 font-semibold">100% Synced</span>
              </div>
              <p className="text-[11px] text-brand-textSecondary mt-1">Export-ready MP4 files</p>
            </div>

            {/* Card 3: Processing Projects */}
            <div className="bg-white p-5 rounded-pw border border-brand-border shadow-card hover:border-purple-300 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-brand-textSecondary uppercase tracking-wider">
                  Processing Projects
                </span>
                <div className="w-9 h-9 rounded-pw bg-purple-50 text-brand-purple flex items-center justify-center">
                  <Clock className="w-4 h-4 animate-spin" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-heading font-extrabold text-3xl text-brand-textPrimary">
                  {processingProjects}
                </span>
                <span className="text-xs text-brand-purple font-semibold">In pipeline</span>
              </div>
              <p className="text-[11px] text-brand-textSecondary mt-1">Handwriting synthesis active</p>
            </div>

            {/* Card 4: Total Watch Time */}
            <div className="bg-white p-5 rounded-pw border border-brand-border shadow-card hover:border-yellow-300 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-brand-textSecondary uppercase tracking-wider">
                  Total Duration
                </span>
                <div className="w-9 h-9 rounded-pw bg-yellow-50 text-yellow-800 flex items-center justify-center">
                  <BarChart3 className="w-4 h-4 text-brand-purple" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-heading font-extrabold text-2xl text-brand-textPrimary">
                  {formatDuration(totalWatchTime)}
                </span>
              </div>
              <p className="text-[11px] text-brand-textSecondary mt-1">High-yield study minutes</p>
            </div>
          </div>

          {/* Quick Create CTA Banner */}
          <div className="p-6 rounded-pw bg-gradient-to-r from-brand-purple to-indigo-700 text-white shadow-soft-purple flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="font-heading font-bold text-lg text-white flex items-center justify-center sm:justify-start gap-2">
                <span>Start a new question explanation</span>
                <Sparkles className="w-4 h-4 text-brand-yellow" />
              </h3>
              <p className="text-xs sm:text-sm text-purple-100">
                Upload your question background and audio voice clip. AI will generate synchronized handwriting automatically.
              </p>
            </div>
            <Link to="/create">
              <PrimaryButton
                variant="yellow"
                size="md"
                icon={<ArrowRight className="w-4 h-4 text-brand-textPrimary" />}
                iconPosition="right"
                className="whitespace-nowrap"
              >
                Create Video Now
              </PrimaryButton>
            </Link>
          </div>

          {/* Recent Projects Table Section */}
          <div className="bg-white rounded-pw border border-brand-border shadow-card overflow-hidden">
            <div className="p-5 border-b border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-heading font-bold text-lg text-brand-textPrimary">
                  Recent Video Projects
                </h3>
                <p className="text-xs text-brand-textSecondary">
                  View, preview, and download your generated whiteboard videos
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  to="/projects"
                  className="text-xs font-bold text-brand-purple hover:underline flex items-center gap-1"
                >
                  View All Projects <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-brand-bg border-b border-brand-border text-[11px] font-bold uppercase tracking-wider text-brand-textSecondary">
                    <th className="py-3 px-4 sm:px-6">Project Title & Subject</th>
                    <th className="py-3 px-4">Created Date</th>
                    <th className="py-3 px-4">Duration</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 sm:px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border text-xs sm:text-sm">
                  {projects.slice(0, 5).map((project) => (
                    <tr
                      key={project.id}
                      className="hover:bg-brand-lavender/30 transition-colors group"
                    >
                      {/* Name & Subject */}
                      <td className="py-4 px-4 sm:px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-pw-sm bg-purple-100 flex items-center justify-center flex-shrink-0 text-brand-purple group-hover:scale-105 transition-transform">
                            <Video className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <Link
                                to={`/editor/${project.id}`}
                                className="font-heading font-bold text-brand-textPrimary hover:text-brand-purple transition-colors block truncate max-w-xs sm:max-w-md"
                              >
                                {project.title}
                              </Link>
                              <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded border border-slate-200 flex-shrink-0">
                                {project.id}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-brand-textSecondary mt-0.5 flex-wrap">
                              <span className="font-semibold text-brand-purple bg-purple-50 px-1.5 py-0.5 rounded text-[11px]">
                                {project.subject}
                              </span>
                              {project.targetExam && project.targetExam !== 'Not Exam Specific' && (
                                <>
                                  <span>•</span>
                                  <span className="font-semibold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded text-[11px] border border-amber-200">
                                    {project.targetExam}
                                  </span>
                                </>
                              )}
                              <span>•</span>
                              <span className="truncate">{project.questionFileName}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Date */}
                      <td className="py-4 px-4 text-xs text-brand-textSecondary whitespace-nowrap">
                        {formatDate(project.createdAt)}
                      </td>

                      {/* Duration */}
                      <td className="py-4 px-4 text-xs font-mono font-semibold text-brand-textPrimary whitespace-nowrap">
                        {project.duration}s
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <StatusBadge status={project.status} />
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <Link to={`/editor/${project.id}`}>
                            <button
                              className="p-2 rounded-pw-sm text-brand-purple bg-brand-lavender hover:bg-purple-100 font-semibold text-xs inline-flex items-center gap-1 transition-colors"
                              title="Open Editor & Preview"
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                              <span className="hidden sm:inline">Preview</span>
                            </button>
                          </Link>

                          {project.status === 'completed' && (
                            <button
                              onClick={() => setSelectedExportProject(project)}
                              className="p-2 rounded-pw-sm text-brand-textSecondary hover:text-brand-purple hover:bg-brand-lavender transition-colors"
                              title="Download MP4 Video"
                            >
                              <Download className="w-4 h-4" />
                            </button>
                          )}

                          <button
                            onClick={() => {
                              if (confirm(`Delete project "${project.title}"?`)) {
                                deleteProject(project.id);
                              }
                            }}
                            className="p-2 rounded-pw-sm text-brand-textSecondary hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Export Modal */}
      {selectedExportProject && (
        <ExportModal
          project={selectedExportProject}
          isOpen={!!selectedExportProject}
          onClose={() => setSelectedExportProject(null)}
        />
      )}
    </div>
  );
};

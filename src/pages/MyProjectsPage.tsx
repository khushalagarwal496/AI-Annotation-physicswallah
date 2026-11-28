import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  Filter,
  Plus,
  Play,
  Download,
  Trash2,
  Calendar,
  Clock,
  LayoutGrid,
  List,
  Sparkles,
  ArrowUpDown
} from 'lucide-react';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { StatusBadge } from '../components/common/StatusBadge';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { ExportModal } from '../components/editor/ExportModal';
import { useProjects } from '../context/ProjectContext';
import { Project, ProjectStatus } from '../types';

export const MyProjectsPage: React.FC = () => {
  const { projects, deleteProject } = useProjects();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlStatus = searchParams.get('status') || 'all';
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>(urlStatus);
  const [sortBy, setSortBy] = useState<'newest' | 'duration' | 'title'>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [selectedExportProject, setSelectedExportProject] = useState<Project | null>(null);

  // Sync state if user clicks "Recent Exports" vs "My Projects" in sidebar
  useEffect(() => {
    const currentParam = searchParams.get('status') || 'all';
    setStatusFilter(currentParam);
  }, [searchParams]);

  const handleStatusChange = (newStatus: string) => {
    setStatusFilter(newStatus);
    if (newStatus === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ status: newStatus });
    }
  };

  // Filter & Search
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (project.targetExam && project.targetExam.toLowerCase().includes(searchQuery.toLowerCase())) ||
      project.questionFileName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === 'all' ? true : project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Sort
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    if (sortBy === 'duration') {
      return (b.duration || 0) - (a.duration || 0);
    }
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title);
    }
    return 0;
  });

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
        <Sidebar className="hidden md:flex" />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-textPrimary">
                My Teaching Videos
              </h1>
              <p className="text-xs sm:text-sm text-brand-textSecondary">
                Manage, preview, and download your synchronized educational whiteboard videos.
              </p>
            </div>

            <Link to="/create">
              <PrimaryButton
                variant="primary"
                size="md"
                icon={<Plus className="w-4 h-4 text-brand-yellow" />}
              >
                Create New Video
              </PrimaryButton>
            </Link>
          </div>

          {/* Controls Bar: Search, Filter, Sort, View Toggle */}
          <div className="bg-white p-4 rounded-pw border border-brand-border shadow-card flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-brand-textSecondary absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search videos, topics, formulas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs sm:text-sm pl-9 pr-3.5 py-2 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
              />
            </div>

            {/* Filter and Sort Group */}
            <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 w-full md:w-auto">
              {/* Status Filter */}
              <div className="flex items-center gap-1.5 text-xs">
                <Filter className="w-3.5 h-3.5 text-brand-textSecondary" />
                <select
                  value={statusFilter}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className="bg-brand-bg border border-brand-border text-brand-textPrimary rounded-pw-sm px-2.5 py-1.5 text-xs font-semibold focus:outline-none focus:border-brand-purple"
                >
                  <option value="all">All Statuses ({projects.length})</option>
                  <option value="completed">Completed Only</option>
                  <option value="processing">Processing Only</option>
                </select>
              </div>

              {/* Sort By */}
              <div className="flex items-center gap-1.5 text-xs">
                <ArrowUpDown className="w-3.5 h-3.5 text-brand-textSecondary" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-brand-bg border border-brand-border text-brand-textPrimary rounded-pw-sm px-2.5 py-1.5 text-xs font-semibold focus:outline-none focus:border-brand-purple"
                >
                  <option value="newest">Sort by: Newest First</option>
                  <option value="duration">Sort by: Longest Duration</option>
                  <option value="title">Sort by: Title (A-Z)</option>
                </select>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center border border-brand-border rounded-pw-sm overflow-hidden bg-brand-bg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 ${viewMode === 'grid' ? 'bg-brand-purple text-white' : 'text-brand-textSecondary hover:text-brand-textPrimary'}`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-1.5 ${viewMode === 'table' ? 'bg-brand-purple text-white' : 'text-brand-textSecondary hover:text-brand-textPrimary'}`}
                  title="Table View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Empty State */}
          {sortedProjects.length === 0 ? (
            <div className="bg-white rounded-pw border border-brand-border p-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-brand-lavender text-brand-purple flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-base text-brand-textPrimary">
                No matching projects found
              </h3>
              <p className="text-xs text-brand-textSecondary max-w-sm mx-auto">
                Try adjusting your search query or status filter to locate your teaching videos.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('all');
                }}
                className="text-xs font-bold text-brand-purple hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            /* Grid View */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-pw border border-brand-border shadow-card hover:border-brand-purple hover:shadow-soft-purple transition-all duration-200 overflow-hidden flex flex-col group"
                >
                  {/* Thumbnail / Preview Header */}
                  <div className="relative aspect-video bg-slate-900 overflow-hidden flex items-center justify-center">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Status Badge in top right */}
                    <div className="absolute top-2.5 right-2.5">
                      <StatusBadge status={project.status} />
                    </div>

                    {/* Duration badge bottom right */}
                    <span className="absolute bottom-2.5 right-2.5 bg-black/80 text-white font-mono text-[11px] font-bold px-2 py-0.5 rounded">
                      {project.duration}s
                    </span>

                    {/* Quick Play Button */}
                    <Link
                      to={`/editor/${project.id}`}
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <div className="w-12 h-12 rounded-full bg-brand-purple text-white flex items-center justify-center shadow-purple-glow transform group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 ml-0.5 fill-current" />
                      </div>
                    </Link>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded border border-slate-200">
                            {project.id}
                          </span>
                          <span className="text-[10px] font-bold text-brand-purple bg-purple-50 px-1.5 py-0.5 rounded">
                            {project.subject}
                          </span>
                          {project.targetExam && project.targetExam !== 'Not Exam Specific' && (
                            <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                              {project.targetExam}
                            </span>
                          )}
                        </div>
                      </div>
                      <Link
                        to={`/editor/${project.id}`}
                        className="font-heading font-bold text-sm text-brand-textPrimary hover:text-brand-purple transition-colors line-clamp-2"
                      >
                        {project.title}
                      </Link>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-brand-border text-xs text-brand-textSecondary">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{formatDate(project.createdAt)}</span>
                        </span>
                        <span className="font-semibold text-brand-textPrimary">
                          {project.annotations.length} Steps Synced
                        </span>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center justify-between pt-2">
                        <Link to={`/editor/${project.id}`} className="flex-1 mr-2">
                          <button className="w-full text-xs font-bold py-2 px-3 rounded-pw-sm bg-brand-lavender text-brand-purple hover:bg-purple-100 transition-colors flex items-center justify-center gap-1.5">
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>Preview</span>
                          </button>
                        </Link>

                        {project.status === 'completed' && (
                          <button
                            onClick={() => setSelectedExportProject(project)}
                            className="p-2 rounded-pw-sm border border-brand-border hover:border-brand-purple text-brand-textSecondary hover:text-brand-purple hover:bg-white transition-colors"
                            title="Download MP4"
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
                          className="p-2 ml-1 rounded-pw-sm text-brand-textSecondary hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete Project"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Table View */
            <div className="bg-white rounded-pw border border-brand-border shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-brand-bg border-b border-brand-border text-[11px] font-bold uppercase tracking-wider text-brand-textSecondary">
                      <th className="py-3 px-6">Project Title & Subject</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Duration</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border text-xs sm:text-sm">
                    {sortedProjects.map((project) => (
                      <tr key={project.id} className="hover:bg-brand-lavender/30 transition-colors">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded border border-slate-200">
                              {project.id}
                            </span>
                            <div className="font-heading font-bold text-brand-textPrimary truncate max-w-md">
                              <Link to={`/editor/${project.id}`} className="hover:text-brand-purple">
                                {project.title}
                              </Link>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-brand-textSecondary mt-0.5">
                            <span className="font-medium text-brand-purple bg-purple-50 px-1.5 py-0.2 rounded text-[11px]">
                              {project.subject}
                            </span>
                            {project.targetExam && project.targetExam !== 'Not Exam Specific' && (
                              <>
                                <span>•</span>
                                <span className="font-medium text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded text-[11px] border border-amber-200">
                                  {project.targetExam}
                                </span>
                              </>
                            )}
                            <span>•</span>
                            <span>{project.questionFileName}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-xs text-brand-textSecondary whitespace-nowrap">
                          {formatDate(project.createdAt)}
                        </td>
                        <td className="py-4 px-4 text-xs font-mono font-semibold text-brand-textPrimary whitespace-nowrap">
                          {project.duration}s
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          <StatusBadge status={project.status} />
                        </td>
                        <td className="py-4 px-6 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2">
                            <Link to={`/editor/${project.id}`}>
                              <button className="px-3 py-1.5 rounded-pw-sm text-xs font-bold bg-brand-lavender text-brand-purple hover:bg-purple-100 transition-colors flex items-center gap-1">
                                <Play className="w-3.5 h-3.5 fill-current" />
                                <span>Preview</span>
                              </button>
                            </Link>
                            {project.status === 'completed' && (
                              <button
                                onClick={() => setSelectedExportProject(project)}
                                className="p-1.5 rounded-pw-sm border border-brand-border hover:border-brand-purple text-brand-textSecondary hover:text-brand-purple transition-colors"
                              >
                                <Download className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <button
                              onClick={() => {
                                if (confirm(`Delete project "${project.title}"?`)) {
                                  deleteProject(project.id);
                                }
                              }}
                              className="p-1.5 rounded-pw-sm text-brand-textSecondary hover:text-rose-600 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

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

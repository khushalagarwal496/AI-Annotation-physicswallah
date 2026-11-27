import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  FolderKanban,
  Download,
  Settings,
  Sparkles,
  ChevronRight,
  BookOpenCheck
} from 'lucide-react';
import { useProjects } from '../../context/ProjectContext';

interface SidebarProps {
  className?: string;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ className = '', onCloseMobile }) => {
  const { projects } = useProjects();
  const completedCount = projects.filter((p) => p.status === 'completed').length;
  const processingCount = projects.filter((p) => p.status === 'processing').length;

  const navItems = [
    {
      name: 'Overview',
      to: '/dashboard',
      icon: LayoutDashboard,
      badge: null
    },
    {
      name: 'Create New Video',
      to: '/create',
      icon: PlusCircle,
      badge: 'New',
      highlight: true
    },
    {
      name: 'My Projects',
      to: '/projects',
      icon: FolderKanban,
      badge: projects.length.toString()
    },
    {
      name: 'Recent Exports',
      to: '/projects?status=completed',
      icon: Download,
      badge: completedCount > 0 ? completedCount.toString() : null
    },
    {
      name: 'Settings',
      to: '/settings',
      icon: Settings,
      badge: null
    }
  ];

  return (
    <aside className={`w-64 bg-white border-r border-brand-border flex flex-col h-[calc(100vh-4.5rem)] sticky top-18 ${className}`}>
      {/* Teacher Profile Card */}
      <div className="p-4 border-b border-brand-border">
        <div className="flex items-center gap-3 p-2 rounded-pw bg-brand-lavender/60">
          <div className="w-10 h-10 rounded-full bg-brand-purple text-white flex items-center justify-center font-heading font-bold text-sm shadow-sm">
            PW
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-bold text-brand-textPrimary truncate">Physics Faculty</h3>
            <p className="text-xs text-brand-purple font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Pro Teacher Plan
            </p>
          </div>
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="p-3 space-y-1.5 flex-1 overflow-y-auto">
        <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-brand-textSecondary">
          Workspace
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-pw text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-brand-purple text-white shadow-soft-purple'
                    : item.highlight
                    ? 'bg-brand-lavender text-brand-purple hover:bg-purple-100'
                    : 'text-brand-textSecondary hover:bg-brand-bg hover:text-brand-textPrimary'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-brand-purple' : 'text-brand-textSecondary'}`} />
                    <span>{item.name}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : item.highlight
                          ? 'bg-brand-yellow text-brand-textPrimary'
                          : 'bg-brand-border text-brand-textSecondary'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Quick Status Box */}
      <div className="p-4 border-t border-brand-border">
        {processingCount > 0 && (
          <div className="mb-3 p-3 rounded-pw bg-purple-50 border border-purple-200">
            <div className="flex items-center justify-between text-xs font-semibold text-brand-purple mb-1">
              <span>Background AI Render</span>
              <span className="animate-spin text-brand-purple">⚙</span>
            </div>
            <p className="text-[11px] text-brand-textSecondary">
              {processingCount} video generating in background
            </p>
          </div>
        )}

        <div className="p-3 rounded-pw bg-brand-bg border border-brand-border text-center">
          <BookOpenCheck className="w-5 h-5 text-brand-purple mx-auto mb-1.5" />
          <p className="text-xs font-bold text-brand-textPrimary">Need Sample Files?</p>
          <p className="text-[11px] text-brand-textSecondary mb-2">
            Try our sample Physics & Maths test problems.
          </p>
          <NavLink
            to="/create"
            className="text-xs font-bold text-brand-purple hover:text-brand-purpleHover inline-flex items-center gap-1"
          >
            Start with Preset <ChevronRight className="w-3 h-3" />
          </NavLink>
        </div>
      </div>
    </aside>
  );
};

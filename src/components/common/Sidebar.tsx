import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  FolderKanban,
  Download,
  Settings,
  Sparkles,
  ChevronRight,
  BookOpenCheck,
  User
} from 'lucide-react';
import { useProjects } from '../../context/ProjectContext';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  className?: string;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ className = '', onCloseMobile }) => {
  const { projects } = useProjects();
  const { user } = useAuth();
  const location = useLocation();
  const completedCount = projects.filter((p) => p.status === 'completed').length;
  const processingCount = projects.filter((p) => p.status === 'processing').length;

  const navItems = [
    {
      name: 'Teacher Profile',
      to: '/profile',
      icon: User,
      badge: 'Verified'
    },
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

  const isItemActive = (to: string) => {
    if (to.includes('status=completed')) {
      return location.pathname === '/projects' && location.search.includes('status=completed');
    }
    if (to === '/projects') {
      return location.pathname === '/projects' && !location.search.includes('status=completed');
    }
    if (to === '/profile') {
      return location.pathname === '/profile';
    }
    if (to === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    return location.pathname === to;
  };

  return (
    <aside className={`w-64 bg-white border-r border-brand-border flex flex-col h-[calc(100vh-4.5rem)] sticky top-18 ${className}`}>
      {/* Teacher Profile Card */}
      <div className="p-4 border-b border-brand-border">
        <Link
          to="/profile"
          onClick={onCloseMobile}
          className="flex items-center gap-3 p-2.5 rounded-pw bg-brand-lavender/60 hover:bg-purple-100 transition-colors group block"
          title="Click to view educator profile"
        >
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-brand-purple shadow-sm group-hover:scale-105 transition-transform flex-shrink-0"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-brand-purple text-white flex items-center justify-center font-heading font-bold text-sm shadow-sm group-hover:scale-105 transition-transform flex-shrink-0">
              {user?.name?.slice(0, 2).toUpperCase() || 'PW'}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-brand-textPrimary truncate group-hover:text-brand-purple transition-colors">
                {user?.name || 'Physics Faculty'}
              </h3>
              <ChevronRight className="w-3.5 h-3.5 text-brand-purple opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </div>
            <p className="text-[11px] text-brand-purple font-medium truncate">
              {user?.role || 'Senior Faculty'}
            </p>
            <p className="text-[10px] text-brand-textSecondary truncate">
              ID: {user?.id || 'PW-FAC-2026-084'}
            </p>
          </div>
        </Link>
      </div>

      {/* Nav Menu */}
      <nav className="p-3 space-y-1.5 flex-1 overflow-y-auto">
        <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-brand-textSecondary">
          Workspace
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isItemActive(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onCloseMobile}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-pw text-sm font-semibold transition-all duration-150 ${
                active
                  ? 'bg-brand-purple text-white shadow-soft-purple'
                  : item.highlight
                  ? 'bg-brand-lavender text-brand-purple hover:bg-purple-100'
                  : 'text-brand-textSecondary hover:bg-brand-bg hover:text-brand-textPrimary'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 ${
                    active ? 'text-white' : item.highlight ? 'text-brand-purple' : 'text-brand-textSecondary'
                  }`}
                />
                <span>{item.name}</span>
              </div>

              {item.badge && (
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                    active
                      ? 'bg-white/20 text-white'
                      : item.highlight
                      ? 'bg-brand-yellow text-brand-textPrimary'
                      : 'bg-brand-border text-brand-textSecondary'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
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
          <Link
            to="/create"
            className="text-xs font-bold text-brand-purple hover:text-brand-purpleHover inline-flex items-center gap-1"
          >
            Start with Preset <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </aside>
  );
};

import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Sparkles,
  ArrowRight,
  User,
  Settings,
  LogOut,
  ChevronDown,
  LayoutDashboard,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PrimaryButton } from './PrimaryButton';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const isCurrent = (path: string) => location.pathname === path;

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setProfileDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo with PW Official Emblem */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-white flex items-center justify-center shadow-soft-purple group-hover:scale-105 transition-transform duration-200 border border-slate-200">
              <img
                src="/pw_logo.png"
                alt="PW Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-extrabold text-xl tracking-tight text-brand-textPrimary">
                  AI Annotation
                </span>
                <span className="bg-brand-yellow text-brand-textPrimary text-[10px] font-extrabold px-1.5 py-0.5 rounded tracking-wide uppercase shadow-2xs">
                  Studio
                </span>
              </div>
              <p className="text-[11px] text-brand-textSecondary font-medium -mt-0.5 hidden sm:block">
                Physics Wallah Voice to Whiteboard
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm font-semibold transition-colors duration-150 ${
                isCurrent('/') ? 'text-brand-purple font-bold' : 'text-brand-textSecondary hover:text-brand-purple'
              }`}
            >
              Home
            </Link>
            <a
              href="/#how-it-works"
              className="text-sm font-semibold text-brand-textSecondary hover:text-brand-purple transition-colors duration-150"
            >
              How It Works
            </a>
            <a
              href="/#features"
              className="text-sm font-semibold text-brand-textSecondary hover:text-brand-purple transition-colors duration-150"
            >
              Features
            </a>
            <Link
              to="/dashboard"
              className={`text-sm font-semibold transition-colors duration-150 ${
                isCurrent('/dashboard') ? 'text-brand-purple font-bold' : 'text-brand-textSecondary hover:text-brand-purple'
              }`}
            >
              Dashboard
            </Link>
          </nav>

          {/* Action CTAs & Auth Profile */}
          <div className="hidden sm:flex items-center gap-3">
            {isAuthenticated && user ? (
              /* Logged-in Teacher Avatar Dropdown */
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2.5 p-1.5 pr-2.5 rounded-full border border-brand-border bg-white hover:border-brand-purple hover:shadow-soft-purple transition-all focus:outline-none"
                  aria-expanded={profileDropdownOpen}
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover border border-brand-purple/20 bg-brand-lavender"
                  />
                  <div className="text-left hidden lg:block pr-1">
                    <p className="text-xs font-bold text-brand-textPrimary leading-none truncate max-w-[130px]">
                      {user.name}
                    </p>
                    <span className="text-[10px] text-brand-purple font-mono font-semibold">
                      {user.id}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                      profileDropdownOpen ? 'rotate-180 text-brand-purple' : ''
                    }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-pw border border-brand-border shadow-xl py-2 z-50 animate-in fade-in duration-150 divide-y divide-slate-100">
                    {/* User Identity Header */}
                    <div className="px-4 py-3 bg-slate-50/70">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-heading font-extrabold text-sm text-brand-textPrimary truncate">
                          {user.name}
                        </span>
                        <ShieldCheck className="w-3.5 h-3.5 text-brand-purple flex-shrink-0" />
                      </div>
                      <p className="text-xs text-brand-textSecondary truncate">{user.email}</p>
                      <div className="flex items-center gap-1.5 mt-2">
                        <span className="font-mono text-[10px] font-bold text-brand-purple bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                          {user.id}
                        </span>
                        <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-medium truncate">
                          {user.role}
                        </span>
                      </div>
                    </div>

                    {/* Navigation Items */}
                    <div className="py-1">
                      <Link
                        to="/profile"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-brand-textPrimary hover:bg-brand-lavender hover:text-brand-purple transition-colors"
                      >
                        <User className="w-4 h-4 text-brand-purple" />
                        <span>My Educator Profile</span>
                      </Link>

                      <Link
                        to="/dashboard"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-brand-textPrimary hover:bg-brand-lavender hover:text-brand-purple transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-brand-purple" />
                        <span>Faculty Dashboard</span>
                      </Link>

                      <Link
                        to="/profile?tab=settings"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-brand-textPrimary hover:bg-brand-lavender hover:text-brand-purple transition-colors"
                      >
                        <Settings className="w-4 h-4 text-slate-500" />
                        <span>Account Settings</span>
                      </Link>
                    </div>

                    {/* Logout */}
                    <div className="py-1">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4 text-rose-600" />
                        <span>Log Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Logged-out Teacher Login CTA */
              <Link to="/login">
                <PrimaryButton variant="ghost" size="md">
                  Teacher Login
                </PrimaryButton>
              </Link>
            )}

            <Link to="/create">
              <PrimaryButton
                variant="primary"
                size="md"
                icon={<Sparkles className="w-4 h-4 text-brand-yellow" />}
              >
                Create Video
              </PrimaryButton>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-pw text-brand-textSecondary hover:text-brand-purple hover:bg-brand-lavender focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-brand-border px-4 pt-3 pb-6 space-y-3">
          {isAuthenticated && user && (
            <div className="p-3 rounded-pw-sm bg-purple-50/70 border border-purple-200 flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full object-cover border border-brand-purple" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-brand-textPrimary truncate">{user.name}</p>
                  <p className="text-[11px] font-mono text-brand-purple">{user.id}</p>
                </div>
              </div>
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-bold text-brand-purple hover:underline"
              >
                Profile
              </Link>
            </div>
          )}

          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-pw font-medium text-brand-textPrimary hover:bg-brand-lavender hover:text-brand-purple"
          >
            Home
          </Link>
          <a
            href="/#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-pw font-medium text-brand-textPrimary hover:bg-brand-lavender hover:text-brand-purple"
          >
            How It Works
          </a>
          <a
            href="/#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-pw font-medium text-brand-textPrimary hover:bg-brand-lavender hover:text-brand-purple"
          >
            Features
          </a>
          <Link
            to="/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-pw font-medium text-brand-textPrimary hover:bg-brand-lavender hover:text-brand-purple"
          >
            Dashboard
          </Link>
          {isAuthenticated && (
            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-pw font-medium text-brand-textPrimary hover:bg-brand-lavender hover:text-brand-purple"
            >
              My Educator Profile
            </Link>
          )}

          <div className="pt-3 border-t border-brand-border flex flex-col gap-2">
            {!isAuthenticated ? (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                <PrimaryButton variant="outline" size="md" className="w-full">
                  Teacher Login
                </PrimaryButton>
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full py-2 px-4 rounded-pw-sm text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200 hover:bg-rose-100 transition-colors"
              >
                Sign Out
              </button>
            )}

            <Link to="/create" onClick={() => setMobileMenuOpen(false)}>
              <PrimaryButton variant="primary" size="md" className="w-full" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                Create Video
              </PrimaryButton>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

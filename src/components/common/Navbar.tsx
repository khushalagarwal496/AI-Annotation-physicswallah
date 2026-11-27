import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PenTool, Menu, X, Sparkles, ArrowRight, Video } from 'lucide-react';
import { PrimaryButton } from './PrimaryButton';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isCurrent = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo with PW Official Emblem */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-black flex items-center justify-center shadow-soft-purple group-hover:scale-105 transition-transform duration-200 border-2 border-brand-purple/20">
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

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <Link to="/dashboard">
              <PrimaryButton variant="ghost" size="md">
                Teacher Login
              </PrimaryButton>
            </Link>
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
          <div className="pt-3 border-t border-brand-border flex flex-col gap-2">
            <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
              <PrimaryButton variant="outline" size="md" className="w-full">
                Teacher Login
              </PrimaryButton>
            </Link>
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

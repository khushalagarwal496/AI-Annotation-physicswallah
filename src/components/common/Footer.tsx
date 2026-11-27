import React from 'react';
import { Link } from 'react-router-dom';
import { PenTool, Heart, Shield, Sparkles, Youtube, Globe, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-brand-border mt-auto">
      {/* Top Banner with Trust Badges */}
      <div className="bg-brand-lavender/50 border-b border-brand-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-brand-textSecondary">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-brand-textPrimary font-semibold">AI Annotation Engine 2.4 Active</span>
            <span>• 99.4% Voice-Stroke Sync Accuracy</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-brand-purple" /> Teacher IP & Audio Protected
            </span>
            <span className="flex items-center gap-1.5 hidden sm:inline-flex">
              <Award className="w-4 h-4 text-brand-purple" /> Built for Indian EdTech & Kota Institutes
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-black flex items-center justify-center shadow-soft-purple border border-slate-200">
                <img
                  src="/pw_logo.png"
                  alt="PW Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-heading font-extrabold text-lg text-brand-textPrimary">
                AI Annotation Studio
              </span>
            </div>
            <p className="text-sm text-brand-textSecondary leading-relaxed">
              Empowering teachers and educators across India to transform simple voice notes into natural, synchronized handwritten whiteboard videos in minutes.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-brand-purple bg-brand-lavender px-3 py-1.5 rounded-pw-sm inline-flex">
              <Sparkles className="w-3.5 h-3.5 text-brand-yellow" />
              PW-Inspired EdTech Engine
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="font-heading font-bold text-sm text-brand-textPrimary uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm text-brand-textSecondary">
              <li>
                <Link to="/create" className="hover:text-brand-purple transition-colors">
                  Create New Video
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-brand-purple transition-colors">
                  Teacher Dashboard
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-brand-purple transition-colors">
                  My Projects Archive
                </Link>
              </li>
              <li>
                <Link to="/editor/proj-1" className="hover:text-brand-purple transition-colors">
                  Interactive Video Editor Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Subjects Supported */}
          <div>
            <h4 className="font-heading font-bold text-sm text-brand-textPrimary uppercase tracking-wider mb-4">
              Curriculum & Subjects
            </h4>
            <ul className="space-y-2.5 text-sm text-brand-textSecondary">
              <li>JEE Main & Advanced Physics</li>
              <li>NEET UG Chemistry & Biology</li>
              <li>Class 9-12 CBSE Mathematics</li>
              <li>Foundation Science & Olympiads</li>
              <li>State Board Video Solutions</li>
            </ul>
          </div>

          {/* Trust & Contact */}
          <div>
            <h4 className="font-heading font-bold text-sm text-brand-textPrimary uppercase tracking-wider mb-4">
              For Educators
            </h4>
            <p className="text-sm text-brand-textSecondary leading-relaxed mb-4">
              Designed to preserve teacher authentic handwriting cadence while reducing video editing time by over 90%.
            </p>
            <div className="text-xs text-brand-textSecondary space-y-1">
              <p>Email: support@annotationstudio.ai</p>
              <p>New Delhi & Bangalore, India</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-textSecondary">
          <p>© {new Date().getFullYear()} AI Annotation Studio. All rights reserved. Designed for Teachers.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-brand-purple cursor-pointer">Privacy Policy</span>
            <span className="hover:text-brand-purple cursor-pointer">Terms of Service</span>
            <span className="hover:text-brand-purple cursor-pointer">Teacher Guidelines</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

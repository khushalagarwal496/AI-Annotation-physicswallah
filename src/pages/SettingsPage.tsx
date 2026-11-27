import React, { useState } from 'react';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { Save, Shield, Key, Bell, User, Check, Palette, Sparkles } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [facultyName, setFacultyName] = useState('Physics Faculty');
  const [instituteName, setInstituteName] = useState('Physics Wallah (PW) Kota Campus');
  const [defaultResolution, setDefaultResolution] = useState('1080p');
  const [defaultInk, setDefaultInk] = useState('black');
  const [autoSyncCadence, setAutoSyncCadence] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar className="hidden md:flex" />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          <div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-textPrimary">
              Teacher Faculty Settings
            </h1>
            <p className="text-xs sm:text-sm text-brand-textSecondary">
              Configure your digital whiteboard handwriting preferences, default video resolution, and branding.
            </p>
          </div>

          <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
            {/* Profile & Branding */}
            <div className="bg-white p-6 rounded-pw border border-brand-border shadow-card space-y-4">
              <div className="flex items-center gap-2 border-b border-brand-border pb-3">
                <User className="w-5 h-5 text-brand-purple" />
                <h3 className="font-heading font-bold text-base text-brand-textPrimary">
                  Faculty & Institution Identity
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                    Educator / Faculty Name
                  </label>
                  <input
                    type="text"
                    value={facultyName}
                    onChange={(e) => setFacultyName(e.target.value)}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                    Coaching Institute / School Name
                  </label>
                  <input
                    type="text"
                    value={instituteName}
                    onChange={(e) => setInstituteName(e.target.value)}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Default Video & Whiteboard Preferences */}
            <div className="bg-white p-6 rounded-pw border border-brand-border shadow-card space-y-4">
              <div className="flex items-center gap-2 border-b border-brand-border pb-3">
                <Palette className="w-5 h-5 text-brand-purple" />
                <h3 className="font-heading font-bold text-base text-brand-textPrimary">
                  Default Whiteboard Preferences
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                    Default Video Resolution
                  </label>
                  <select
                    value={defaultResolution}
                    onChange={(e) => setDefaultResolution(e.target.value)}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none bg-white"
                  >
                    <option value="1080p">1080p Full HD (Recommended)</option>
                    <option value="720p">720p Standard HD</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                    Default Marker Ink Color
                  </label>
                  <select
                    value={defaultInk}
                    onChange={(e) => setDefaultInk(e.target.value)}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:outline-none bg-white"
                  >
                    <option value="black">Classic Marker Black</option>
                    <option value="blue">Royal Blue</option>
                    <option value="red">Examiner Red</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-pw-sm bg-brand-bg border border-brand-border">
                <div>
                  <p className="text-xs font-bold text-brand-textPrimary">
                    Auto-align handwriting with speech pauses
                  </p>
                  <p className="text-[11px] text-brand-textSecondary">
                    Stops drawing when teacher pauses to speak or emphasize concepts
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={autoSyncCadence}
                  onChange={(e) => setAutoSyncCadence(e.target.checked)}
                  className="w-4 h-4 accent-brand-purple cursor-pointer rounded"
                />
              </div>
            </div>

            {/* Backend Integration Readiness Section */}
            <div className="bg-white p-6 rounded-pw border border-brand-border shadow-card space-y-4">
              <div className="flex items-center gap-2 border-b border-brand-border pb-3">
                <Key className="w-5 h-5 text-brand-purple" />
                <h3 className="font-heading font-bold text-base text-brand-textPrimary">
                  Backend API & Pipeline Status
                </h3>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded bg-brand-bg border border-brand-border">
                  <span className="font-mono text-brand-textPrimary">POST /api/upload</span>
                  <span className="text-emerald-600 font-bold">Ready</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded bg-brand-bg border border-brand-border">
                  <span className="font-mono text-brand-textPrimary">POST /api/analyze</span>
                  <span className="text-emerald-600 font-bold">Ready</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded bg-brand-bg border border-brand-border">
                  <span className="font-mono text-brand-textPrimary">POST /api/generate</span>
                  <span className="text-emerald-600 font-bold">Ready</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <PrimaryButton
                type="submit"
                variant="primary"
                size="md"
                icon={<Save className="w-4 h-4 text-brand-yellow" />}
              >
                Save Preferences
              </PrimaryButton>

              {saved && (
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <Check className="w-4 h-4" /> Preferences updated successfully!
                </span>
              )}
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

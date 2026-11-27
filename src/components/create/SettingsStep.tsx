import React from 'react';
import { ProjectSettings, HandwritingColor, HandwritingStyle, AnnotationSpeed, VideoResolution, VideoFormat } from '../../types';
import { Monitor, Smartphone, Palette, Zap, Sparkles, Check } from 'lucide-react';

interface SettingsStepProps {
  settings: ProjectSettings;
  onChange: (updated: Partial<ProjectSettings>) => void;
}

export const SettingsStep: React.FC<SettingsStepProps> = ({ settings, onChange }) => {
  const formatOptions: { id: VideoFormat; label: string; desc: string; icon: any }[] = [
    { id: '16:9', label: '16:9 Landscape', desc: 'YouTube & Digital Whiteboard (Default)', icon: Monitor },
    { id: '4:3', label: '4:3 Tablet', desc: 'Classroom Projector / iPad', icon: Monitor },
    { id: '9:16', label: '9:16 Vertical', desc: 'YouTube Shorts & Instagram Reels', icon: Smartphone }
  ];

  const resolutionOptions: { id: VideoResolution; label: string; tag: string }[] = [
    { id: '1080p', label: 'Full HD (1080p)', tag: 'Recommended' },
    { id: '720p', label: 'Standard HD (720p)', tag: 'Faster Export' }
  ];

  const colorOptions: { id: HandwritingColor; label: string; bg: string; border: string; hex: string }[] = [
    { id: 'black', label: 'Classic Marker Black', bg: 'bg-[#1B2124]', border: 'border-gray-900', hex: '#1B2124' },
    { id: 'blue', label: 'Teacher Royal Blue', bg: 'bg-[#0052CC]', border: 'border-blue-600', hex: '#0052CC' },
    { id: 'red', label: 'Examiner Red', bg: 'bg-[#D92D20]', border: 'border-red-600', hex: '#D92D20' }
  ];

  const styleOptions: { id: HandwritingStyle; label: string; preview: string; desc: string }[] = [
    { id: 'natural', label: 'Natural Teacher Writing', preview: 'y = mx + c', desc: 'Authentic organic stroke speed with pen tilt' },
    { id: 'neat', label: 'Neat Chalkboard', preview: 'F = m · a', desc: 'Crisp, highly legible characters for fast reading' },
    { id: 'cursive', label: 'Continuous Flow Cursive', preview: 'E = mc²', desc: 'Smooth cursive ligature strokes' }
  ];

  const speedOptions: { id: AnnotationSpeed; label: string; desc: string }[] = [
    { id: 'auto', label: 'AI Voice Cadence (Auto)', desc: 'Matches words precisely as spoken by the teacher' },
    { id: 'normal', label: 'Standard Writing Speed', desc: 'Natural pen writing pace (approx 1.2s per equation)' },
    { id: 'fast', label: 'Fast Forward (1.5x)', desc: 'Ideal for rapid problem solutions & revisions' }
  ];

  return (
    <div className="space-y-6">
      {/* Aspect Ratio / Format */}
      <div className="space-y-3">
        <label className="block font-heading font-bold text-sm text-brand-textPrimary">
          1. Video Canvas Format
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {formatOptions.map((opt) => {
            const Icon = opt.icon;
            const isSelected = settings.format === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => onChange({ format: opt.id })}
                className={`p-3.5 rounded-pw border cursor-pointer transition-all ${
                  isSelected
                    ? 'border-brand-purple bg-purple-50/50 shadow-soft-purple ring-1 ring-brand-purple'
                    : 'border-brand-border bg-white hover:border-purple-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-brand-purple' : 'text-brand-textSecondary'}`} />
                    <span className="font-heading font-bold text-sm text-brand-textPrimary">
                      {opt.label}
                    </span>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-brand-purple" />}
                </div>
                <p className="text-xs text-brand-textSecondary">{opt.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Resolution */}
      <div className="space-y-3">
        <label className="block font-heading font-bold text-sm text-brand-textPrimary">
          2. Video Output Quality
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {resolutionOptions.map((res) => {
            const isSelected = settings.resolution === res.id;
            return (
              <div
                key={res.id}
                onClick={() => onChange({ resolution: res.id })}
                className={`p-3.5 rounded-pw border cursor-pointer flex items-center justify-between transition-all ${
                  isSelected
                    ? 'border-brand-purple bg-purple-50/50 shadow-soft-purple ring-1 ring-brand-purple'
                    : 'border-brand-border bg-white hover:border-purple-300'
                }`}
              >
                <div>
                  <span className="font-heading font-bold text-sm text-brand-textPrimary">
                    {res.label}
                  </span>
                  <p className="text-xs text-brand-textSecondary mt-0.5">{res.tag}</p>
                </div>
                {isSelected && <Check className="w-4 h-4 text-brand-purple" />}
              </div>
            );
          })}
        </div>
      </div>

      {/* Handwriting Color */}
      <div className="space-y-3">
        <label className="block font-heading font-bold text-sm text-brand-textPrimary">
          3. Digital Pen / Handwriting Ink
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {colorOptions.map((col) => {
            const isSelected = settings.handwritingColor === col.id;
            return (
              <div
                key={col.id}
                onClick={() => onChange({ handwritingColor: col.id })}
                className={`p-3.5 rounded-pw border cursor-pointer flex items-center gap-3 transition-all ${
                  isSelected
                    ? 'border-brand-purple bg-purple-50/50 shadow-soft-purple ring-1 ring-brand-purple'
                    : 'border-brand-border bg-white hover:border-purple-300'
                }`}
              >
                <div className={`w-6 h-6 rounded-full ${col.bg} flex items-center justify-center text-white flex-shrink-0 shadow-sm`}>
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                </div>
                <div>
                  <span className="font-heading font-bold text-xs text-brand-textPrimary block">
                    {col.label}
                  </span>
                  <span className="font-handwriting text-sm" style={{ color: col.hex }}>
                    Teacher Note
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Handwriting Style */}
      <div className="space-y-3">
        <label className="block font-heading font-bold text-sm text-brand-textPrimary">
          4. Teacher Writing Style
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {styleOptions.map((st) => {
            const isSelected = settings.handwritingStyle === st.id;
            return (
              <div
                key={st.id}
                onClick={() => onChange({ handwritingStyle: st.id })}
                className={`p-3.5 rounded-pw border cursor-pointer transition-all ${
                  isSelected
                    ? 'border-brand-purple bg-purple-50/50 shadow-soft-purple ring-1 ring-brand-purple'
                    : 'border-brand-border bg-white hover:border-purple-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-heading font-bold text-xs text-brand-textPrimary">
                    {st.label}
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-brand-purple" />}
                </div>
                <div className="bg-brand-bg px-2 py-1.5 rounded text-center my-1.5 border border-brand-border">
                  <span className="font-handwriting text-lg text-brand-purple font-bold">
                    {st.preview}
                  </span>
                </div>
                <p className="text-[11px] text-brand-textSecondary">{st.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Annotation Speed */}
      <div className="space-y-3">
        <label className="block font-heading font-bold text-sm text-brand-textPrimary">
          5. Annotation & Stroke Speed
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {speedOptions.map((spd) => {
            const isSelected = settings.annotationSpeed === spd.id;
            return (
              <div
                key={spd.id}
                onClick={() => onChange({ annotationSpeed: spd.id })}
                className={`p-3.5 rounded-pw border cursor-pointer transition-all ${
                  isSelected
                    ? 'border-brand-purple bg-purple-50/50 shadow-soft-purple ring-1 ring-brand-purple'
                    : 'border-brand-border bg-white hover:border-purple-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-heading font-bold text-xs text-brand-textPrimary">
                    {spd.label}
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-brand-purple" />}
                </div>
                <p className="text-[11px] text-brand-textSecondary">{spd.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Mic, Sparkles, CheckCircle2, Volume2, ShieldCheck, Clock } from 'lucide-react';
import { VoiceMode } from '../../types';

interface VoiceModeSelectorProps {
  value: VoiceMode;
  onChange: (mode: VoiceMode) => void;
  className?: string;
}

export const VoiceModeSelector: React.FC<VoiceModeSelectorProps> = ({
  value,
  onChange,
  className = ''
}) => {
  return (
    <div className={`space-y-2.5 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
        <div>
          <label className="block text-xs font-bold text-brand-textPrimary uppercase tracking-wider">
            Voice Narration Mode <span className="text-brand-purple">*</span>
          </label>
          <p className="text-[11px] text-brand-textSecondary">
            Select whether you will provide your original teacher narration or configure automated AI narration.
          </p>
        </div>
        <span className="text-[11px] font-semibold text-brand-purple bg-brand-lavender px-2 py-0.5 rounded-full self-start sm:self-auto">
          2 Modes Available
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {/* Mode 1: TEACHER VOICE MODE */}
        <div
          onClick={() => onChange('teacher')}
          className={`relative p-4 rounded-pw border-2 cursor-pointer transition-all flex flex-col justify-between ${
            value === 'teacher'
              ? 'border-brand-purple bg-purple-50/60 shadow-soft-purple ring-1 ring-brand-purple/20'
              : 'border-brand-border hover:border-purple-200 bg-white hover:bg-slate-50/50'
          }`}
        >
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-pw-sm flex items-center justify-center ${
                    value === 'teacher'
                      ? 'bg-brand-purple text-white shadow-sm'
                      : 'bg-brand-lavender text-brand-purple'
                  }`}
                >
                  <Mic className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-brand-textPrimary flex items-center gap-1.5">
                    <span>Teacher Voice Mode</span>
                    {value === 'teacher' && (
                      <CheckCircle2 className="w-4 h-4 text-brand-purple inline" />
                    )}
                  </h4>
                  <p className="text-[11px] font-medium text-brand-purple">
                    Original Teacher Narration
                  </p>
                </div>
              </div>

              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                <span>Active & Synced</span>
              </span>
            </div>

            <p className="text-xs text-brand-textSecondary leading-relaxed">
              Upload your authentic voice recording (MP3/WAV/M4A). AI matches your real pedagogical cadence with stroke-by-stroke handwritten whiteboard solutions.
            </p>
          </div>

          <div className="pt-3 mt-3 border-t border-brand-border/60 flex items-center justify-between text-[11px]">
            <span className="text-brand-textSecondary">
              Audio input: <strong className="text-brand-textPrimary">Required in Step 2</strong>
            </span>
            <span
              className={`font-semibold ${
                value === 'teacher' ? 'text-brand-purple' : 'text-slate-400'
              }`}
            >
              {value === 'teacher' ? '✓ Selected' : 'Click to select'}
            </span>
          </div>
        </div>

        {/* Mode 2: AI VOICE MODE */}
        <div
          onClick={() => onChange('ai')}
          className={`relative p-4 rounded-pw border-2 cursor-pointer transition-all flex flex-col justify-between ${
            value === 'ai'
              ? 'border-brand-purple bg-purple-50/60 shadow-soft-purple ring-1 ring-brand-purple/20'
              : 'border-brand-border hover:border-purple-200 bg-white hover:bg-slate-50/50'
          }`}
        >
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-pw-sm flex items-center justify-center ${
                    value === 'ai'
                      ? 'bg-brand-purple text-white shadow-sm'
                      : 'bg-brand-lavender text-brand-purple'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-brand-yellow" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-brand-textPrimary flex items-center gap-1.5">
                    <span>AI Voice Mode</span>
                    {value === 'ai' && (
                      <CheckCircle2 className="w-4 h-4 text-brand-purple inline" />
                    )}
                  </h4>
                  <p className="text-[11px] font-medium text-amber-700">
                    Automated Speech Narration
                  </p>
                </div>
              </div>

              <span className="text-[10px] font-bold text-amber-800 bg-amber-100/80 border border-amber-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Clock className="w-3 h-3 text-amber-600" />
                <span>AI Voice Generation — Coming Soon</span>
              </span>
            </div>

            <p className="text-xs text-brand-textSecondary leading-relaxed">
              No audio recording needed. Configure language (Hindi, English, Hinglish), voice persona (Male/Female), speed, and explanation depth for future AI speech models.
            </p>
          </div>

          <div className="pt-3 mt-3 border-t border-brand-border/60 flex items-center justify-between text-[11px]">
            <span className="text-brand-textSecondary">
              Audio input: <strong className="text-emerald-700 font-semibold">Not Required</strong>
            </span>
            <span
              className={`font-semibold ${
                value === 'ai' ? 'text-brand-purple' : 'text-slate-400'
              }`}
            >
              {value === 'ai' ? '✓ Selected' : 'Click to select'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  Sparkles,
  Volume2,
  Globe2,
  User,
  Gauge,
  BookOpen,
  Info,
  CheckCircle2,
  Play,
  RotateCcw,
  AlertCircle,
  HelpCircle,
  AudioWaveform as WaveformIcon
} from 'lucide-react';
import {
  AIVoiceSettings,
  AIVoiceLanguage,
  AIVoiceGender,
  AIVoiceSpeed,
  AIVoiceStyle
} from '../../types';

interface AIVoiceConfigProps {
  settings: AIVoiceSettings;
  onChange: (settings: Partial<AIVoiceSettings>) => void;
  onSwitchToTeacherVoice: () => void;
  subject?: string;
  targetExam?: string;
}

export const AIVoiceConfig: React.FC<AIVoiceConfigProps> = ({
  settings,
  onChange,
  onSwitchToTeacherVoice,
  subject = 'Mathematics',
  targetExam = 'JEE Main'
}) => {
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);

  // Dynamic sample speech preview based on language, voice, and style
  const getSampleScript = () => {
    if (settings.language === 'Hindi') {
      if (settings.style === 'Exam-focused') {
        return `नमस्ते विद्यार्थियों! ${targetExam} परीक्षा में इस प्रकार के ${subject} प्रश्नों को सीधे फॉर्मूले और शॉर्टकट विधि से 30 सेकंड में हल किया जा सकता है। चलिए सबसे पहले महत्वपूर्ण बिंदुओं को रेखांकित करते हैं।`;
      }
      if (settings.style === 'Detailed') {
        return `नमस्ते विद्यार्थियों! आज के इस विशेष सत्र में हम ${subject} के मूल सिद्धांतों का गहन विश्लेषण करेंगे और प्रत्येक समीकरण को चरणबद्ध सिद्ध करेंगे। ध्यानपूर्वक व्हाइटबोर्ड पर देखें।`;
      }
      return `नमस्ते विद्यार्थियों! आज हम ${subject} के इस प्रश्न को सरलतम भाषा में चरणबद्ध तरीके से हल करना सीखेंगे। चलिए शुरुआत करते हैं।`;
    }

    if (settings.language === 'English') {
      if (settings.style === 'Exam-focused') {
        return `Welcome students! In ${targetExam}, speed and precision are paramount. For this ${subject} problem, let us bypass lengthy algebra and apply the direct examination shortcut. Observe the highlighted steps on the board.`;
      }
      if (settings.style === 'Detailed') {
        return `Hello everyone. Today we are exploring a rigorous theoretical breakdown in ${subject}. We will unpack every underlying principle before proceeding with the formal mathematical derivation.`;
      }
      return `Hello students! Today we will break down this ${subject} problem step-by-step so that every concept is completely clear and intuitive. Let's begin with the given values.`;
    }

    // Default: Hinglish
    if (settings.style === 'Exam-focused') {
      return `Hello students! ${targetExam} ke perspective se yeh ${subject} question bohot high-scoring hai. Yahan lengthy calculation avoid karke direct scoring shortcut apply karenge. Board par dhyan se dekhiye.`;
    }
    if (settings.style === 'Detailed') {
      return `Hello students! Aaj hum ${subject} ke is concept ka complete in-depth derivation karenge taaki concept hamesha ke liye crystal clear ho jaye. Har step ko note karte chaliye.`;
    }
    return `Hello students! Aaj hum ${subject} ke is problem ko bilkul simple aur conceptual tareeqe se step-by-step solve karenge. Sabse pehle given information ko identify karte hain.`;
  };

  const handleTogglePreview = () => {
    setIsPlayingPreview(!isPlayingPreview);
  };

  return (
    <div className="space-y-6">
      {/* 1. Official Informational Banner: AI Voice Generation — Coming Soon */}
      <div className="p-4 sm:p-5 rounded-pw bg-amber-50 border border-amber-300/80 shadow-xs space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-200 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-full bg-amber-200 text-amber-900 font-bold">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <h4 className="font-heading font-extrabold text-sm text-amber-950">
                AI Voice Generation — Coming Soon
              </h4>
              <p className="text-[11px] text-amber-800">
                Future-ready multimodal voice synthesis configuration
              </p>
            </div>
          </div>

          <span className="text-[10px] font-bold text-amber-900 bg-amber-200/80 px-2.5 py-1 rounded-full uppercase tracking-wider self-start sm:self-auto">
            Preview Mode • No Audio File Needed
          </span>
        </div>

        <p className="text-xs text-amber-900/90 leading-relaxed">
          <strong>Important Note:</strong> Actual AI narration generation backend is not connected yet. This demo interface allows you to pre-configure your desired language, educator voice persona, speed, and pedagogical style for future Indian multilingual TTS models. No external paid APIs are called, and no fake audio is generated.
        </p>

        <div className="flex items-center justify-between pt-1 text-xs">
          <span className="text-amber-800 text-[11px]">
            Want to create a video with authentic audio right now?
          </span>
          <button
            type="button"
            onClick={onSwitchToTeacherVoice}
            className="font-bold text-brand-purple hover:underline inline-flex items-center gap-1"
          >
            <span>Switch to Teacher Voice Mode</span> →
          </button>
        </div>
      </div>

      {/* 2. Configuration Grid */}
      <div className="bg-white border border-brand-border rounded-pw p-5 sm:p-6 shadow-card space-y-6">
        <div className="flex items-center justify-between border-b border-brand-border pb-3">
          <div>
            <h3 className="font-heading font-bold text-base text-brand-textPrimary flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-brand-purple" />
              <span>AI Educator Voice Persona Configuration</span>
            </h3>
            <p className="text-xs text-brand-textSecondary">
              Configure how the automated teacher will deliver this lesson
            </p>
          </div>
          <span className="text-xs font-semibold text-brand-purple bg-brand-lavender px-2.5 py-1 rounded-full">
            Step 2: AI Voice Settings
          </span>
        </div>

        {/* 2A. Language Selection */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-brand-textPrimary uppercase tracking-wider flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5 text-brand-purple" />
              <span>1. Teaching Language</span>
            </label>
            <span className="text-[11px] text-brand-textSecondary">
              Language of instruction and terminology
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                id: 'Hinglish' as AIVoiceLanguage,
                title: 'Hinglish (मिक्स)',
                subtitle: 'Natural Classroom Blend',
                desc: 'Conversational mix of Hindi & English. Most recommended for JEE/NEET aspirants.',
                badge: 'Recommended'
              },
              {
                id: 'Hindi' as AIVoiceLanguage,
                title: 'Hindi (हिंदी)',
                subtitle: 'Pure Hindi Terminology',
                desc: 'Complete Hindi vocabulary with pure scientific translations and definitions.',
                badge: 'State Boards'
              },
              {
                id: 'English' as AIVoiceLanguage,
                title: 'English',
                subtitle: 'Global Academic Standard',
                desc: 'Formal English narration ideal for CBSE, ICSE, and international curricula.',
                badge: 'CBSE / ICSE'
              }
            ].map((lang) => {
              const isSelected = settings.language === lang.id;
              return (
                <div
                  key={lang.id}
                  onClick={() => onChange({ language: lang.id })}
                  className={`p-3.5 rounded-pw border-2 cursor-pointer transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-brand-purple bg-purple-50/60 shadow-xs ring-1 ring-brand-purple/20'
                      : 'border-brand-border hover:border-purple-200 bg-white hover:bg-slate-50/50'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-textPrimary">{lang.title}</span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          isSelected
                            ? 'bg-brand-purple text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {lang.badge}
                      </span>
                    </div>
                    <p className="text-[11px] font-medium text-brand-purple">{lang.subtitle}</p>
                    <p className="text-[11px] text-brand-textSecondary leading-normal pt-1">
                      {lang.desc}
                    </p>
                  </div>
                  <div className="pt-2 text-right">
                    <span className={`text-[11px] font-bold ${isSelected ? 'text-brand-purple' : 'text-slate-400'}`}>
                      {isSelected ? '✓ Selected' : 'Select'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2B. Voice Persona Selection (Male / Female) */}
        <div className="space-y-2.5 pt-2 border-t border-brand-border">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-brand-textPrimary uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-brand-purple" />
              <span>2. Educator Voice Profile</span>
            </label>
            <span className="text-[11px] text-brand-textSecondary">
              Gender & pedagogical timbre
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {[
              {
                id: 'Male' as AIVoiceGender,
                name: 'Male Educator (Alok Sir Voice)',
                badge: 'Authoritative & Calm',
                desc: 'Deep, clear resonance optimized for high-school derivations and step-by-step problem walkthroughs.'
              },
              {
                id: 'Female' as AIVoiceGender,
                name: 'Female Educator (Priya Ma\'am Voice)',
                badge: 'Engaging & Articulate',
                desc: 'Warm, highly articulate cadence ideal for conceptual breakdown, intuition building, and definitions.'
              }
            ].map((v) => {
              const isSelected = settings.voice === v.id;
              return (
                <div
                  key={v.id}
                  onClick={() => onChange({ voice: v.id })}
                  className={`p-3.5 rounded-pw border-2 cursor-pointer transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'border-brand-purple bg-purple-50/60 shadow-xs ring-1 ring-brand-purple/20'
                      : 'border-brand-border hover:border-purple-200 bg-white hover:bg-slate-50/50'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                      isSelected
                        ? 'bg-brand-purple text-white shadow-xs'
                        : 'bg-brand-lavender text-brand-purple'
                    }`}
                  >
                    {v.id === 'Male' ? '👨‍🏫' : '👩‍🏫'}
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-textPrimary">{v.name}</span>
                      <span className="text-[10px] font-semibold text-brand-purple bg-brand-lavender px-2 py-0.5 rounded-full">
                        {v.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-brand-textSecondary leading-normal">
                      {v.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2C. Voice Speed & Explanation Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-brand-border">
          {/* Speed */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-brand-textPrimary uppercase tracking-wider flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-brand-purple" />
              <span>3. Speaking Speed</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'Slow' as AIVoiceSpeed, label: 'Slow', rate: '0.85x', note: 'Beginners' },
                { id: 'Normal' as AIVoiceSpeed, label: 'Normal', rate: '1.0x', note: 'Standard' },
                { id: 'Fast' as AIVoiceSpeed, label: 'Fast', rate: '1.2x', note: 'Revision' }
              ].map((s) => {
                const isSelected = settings.speed === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onChange({ speed: s.id })}
                    className={`p-2.5 rounded-pw-sm border text-center transition-all ${
                      isSelected
                        ? 'border-brand-purple bg-brand-purple text-white font-bold shadow-xs'
                        : 'border-brand-border bg-white text-brand-textPrimary hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-bold">{s.label}</div>
                    <div className={`text-[10px] ${isSelected ? 'text-purple-100' : 'text-brand-textSecondary'}`}>
                      {s.rate} • {s.note}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Explanation Style */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-brand-textPrimary uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-brand-purple" />
              <span>4. Explanation Style</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'Simple' as AIVoiceStyle, label: 'Simple', note: 'Fundamentals' },
                { id: 'Detailed' as AIVoiceStyle, label: 'Detailed', note: 'Full Theory' },
                { id: 'Exam-focused' as AIVoiceStyle, label: 'Exam-focused', note: 'Shortcuts' }
              ].map((style) => {
                const isSelected = settings.style === style.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => onChange({ style: style.id })}
                    className={`p-2.5 rounded-pw-sm border text-center transition-all ${
                      isSelected
                        ? 'border-brand-purple bg-brand-purple text-white font-bold shadow-xs'
                        : 'border-brand-border bg-white text-brand-textPrimary hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-bold">{style.label}</div>
                    <div className={`text-[10px] ${isSelected ? 'text-purple-100' : 'text-brand-textSecondary'}`}>
                      {style.note}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Live Configuration & Script Preview Area */}
      <div className="p-5 rounded-pw bg-white border border-brand-border shadow-card space-y-4">
        <div className="flex items-center justify-between border-b border-brand-border pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-brand-lavender text-brand-purple flex items-center justify-center">
              <WaveformIcon className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-brand-textPrimary">
                Live Voice Preview & Generated Narration Script
              </h4>
              <p className="text-xs text-brand-textSecondary">
                Preview of speech cadence and sample delivery for {subject}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold text-brand-purple bg-purple-50 border border-purple-200 px-2.5 py-0.5 rounded">
              {settings.language} • {settings.voice} • {settings.speed} • {settings.style}
            </span>
          </div>
        </div>

        {/* Script Box */}
        <div className="p-4 rounded-pw-sm bg-brand-bg border border-brand-border space-y-2">
          <div className="flex items-center justify-between text-xs text-brand-textSecondary">
            <span className="font-bold text-brand-textPrimary">Sample Spoken Narration Script</span>
            <span>Target: {targetExam}</span>
          </div>
          <p className="text-xs text-brand-textPrimary italic leading-relaxed bg-white p-3 rounded border border-brand-border">
            "{getSampleScript()}"
          </p>
          <div className="flex items-center justify-between text-[11px] text-brand-textSecondary pt-1">
            <span>Estimated Duration: ~35 seconds</span>
            <span>Status: Ready to configure video whiteboard settings</span>
          </div>
        </div>

        {/* Simulated Waveform Preview Row */}
        <div className="flex items-center justify-between p-3 rounded-pw-sm bg-purple-50/70 border border-purple-200 text-xs">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleTogglePreview}
              className="w-8 h-8 rounded-full bg-brand-purple text-white flex items-center justify-center hover:bg-brand-purpleHover transition-colors shadow-xs"
              title="Click to preview audio waveform"
            >
              <Play className="w-4 h-4 fill-current ml-0.5" />
            </button>
            <div>
              <span className="font-bold text-brand-textPrimary block">
                Speech Synthesis Persona: {settings.voice} ({settings.language})
              </span>
              <span className="text-[11px] text-brand-textSecondary">
                Audio upload not required. Proceed to Step 3 (Settings) directly.
              </span>
            </div>
          </div>

          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
            Ready to Advance
          </span>
        </div>
      </div>
    </div>
  );
};

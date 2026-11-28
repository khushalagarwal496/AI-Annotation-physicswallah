import React, { useState } from 'react';
import { ProjectSettings, VoiceMode, AIVoiceSettings } from '../../types';
import {
  FileImage,
  Music,
  Settings,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Hash,
  Copy,
  Check,
  BookOpen,
  GraduationCap,
  Award
} from 'lucide-react';
import { PrimaryButton } from '../common/PrimaryButton';

interface GenerationSummaryProps {
  questionFile: File | null;
  questionPreview?: string;
  audioFile: File | null;
  audioDuration?: number;
  settings: ProjectSettings;
  title: string;
  subject: string;
  targetExam?: string;
  videoId?: string;
  voiceMode?: VoiceMode;
  aiVoiceSettings?: AIVoiceSettings;
  onSwitchToTeacherVoice?: () => void;
  onGenerate: () => void;
  isGenerating: boolean;
  generationStage: string;
  generationPercent: number;
}

export const GenerationSummary: React.FC<GenerationSummaryProps> = ({
  questionFile,
  questionPreview,
  audioFile,
  audioDuration = 28,
  settings,
  title,
  subject,
  targetExam,
  videoId,
  voiceMode = 'teacher',
  aiVoiceSettings,
  onSwitchToTeacherVoice,
  onGenerate,
  isGenerating,
  generationStage,
  generationPercent
}) => {
  const isReady = voiceMode === 'ai' ? !!questionFile : (!!questionFile && !!audioFile);
  const [copiedId, setCopiedId] = useState(false);

  const handleCopyId = async () => {
    if (!videoId) return;
    try {
      await navigator.clipboard.writeText(videoId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch (err) {
      console.error('Failed to copy ID', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Video Identity & Metadata Overview Card */}
      <div className="bg-white border border-brand-border rounded-pw p-5 shadow-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-brand-border pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-pw-sm bg-brand-lavender text-brand-purple flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-brand-yellow" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-brand-textPrimary">
                Video Specification & Identity
              </h4>
              <p className="text-xs text-brand-textSecondary">
                Verified teaching lesson information
              </p>
            </div>
          </div>

          {videoId && (
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="font-mono text-xs font-bold text-brand-purple bg-purple-50 px-2.5 py-1 rounded border border-purple-200 flex items-center gap-1.5">
                <Hash className="w-3.5 h-3.5 text-brand-purple" />
                {videoId}
              </span>
              <button
                type="button"
                onClick={handleCopyId}
                className="text-[11px] font-semibold text-slate-600 hover:text-brand-purple hover:bg-slate-100 p-1 rounded transition-colors"
                title="Copy Video ID"
              >
                {copiedId ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-pw-sm bg-brand-bg border border-brand-border">
            <span className="text-brand-textSecondary block mb-1 font-medium">Video Title</span>
            <p className="font-heading font-bold text-brand-textPrimary text-sm line-clamp-2">
              {title || 'Untitled Video'}
            </p>
          </div>

          <div className="p-3 rounded-pw-sm bg-brand-bg border border-brand-border">
            <span className="text-brand-textSecondary block mb-1 font-medium flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-brand-purple" />
              Subject
            </span>
            <span className="font-bold text-brand-textPrimary text-xs inline-block bg-purple-100 text-brand-purple px-2 py-0.5 rounded">
              {subject || 'General'}
            </span>
          </div>

          <div className="p-3 rounded-pw-sm bg-brand-bg border border-brand-border">
            <span className="text-brand-textSecondary block mb-1 font-medium flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-amber-600" />
              Target Exam
            </span>
            <span className="font-bold text-amber-800 text-xs inline-block bg-amber-100 px-2 py-0.5 rounded border border-amber-200">
              {targetExam || 'Not Exam Specific'}
            </span>
          </div>
        </div>
      </div>

      {/* Overview Cards: Uploaded Media & Selected Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Input Assets Card */}
        <div className="bg-white border border-brand-border rounded-pw p-5 shadow-card space-y-4">
          <div className="flex items-center gap-2 border-b border-brand-border pb-3">
            <div className="w-8 h-8 rounded-pw-sm bg-brand-lavender text-brand-purple flex items-center justify-center">
              <FileImage className="w-4 h-4 text-brand-purple" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-brand-textPrimary">
                Uploaded Media Assets
              </h4>
              <p className="text-xs text-brand-textSecondary">Verified and ready for AI processing</p>
            </div>
          </div>

          <div className="space-y-3">
            {/* Question file row */}
            <div className="flex items-center justify-between p-3 rounded-pw-sm bg-brand-bg border border-brand-border">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded bg-purple-100 text-brand-purple flex items-center justify-center flex-shrink-0">
                  <FileImage className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-brand-textPrimary truncate">
                    {questionFile ? questionFile.name : 'No question file attached'}
                  </p>
                  <p className="text-[11px] text-brand-textSecondary">
                    Question Sheet Background
                  </p>
                </div>
              </div>
              {questionFile && (
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Ready
                </span>
              )}
            </div>

            {/* Audio / Voice mode row */}
            {voiceMode === 'ai' ? (
              <div className="p-3.5 rounded-pw-sm bg-amber-50/70 border border-amber-200 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-amber-900 bg-amber-200/90 px-2 py-0.5 rounded-full border border-amber-300">
                    AI Voice Generation — Coming Soon
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Ready (No Audio Needed)
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded bg-amber-100 text-amber-800 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-amber-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-amber-950">
                      AI Voice Mode: {aiVoiceSettings?.language || 'Hinglish'} • {aiVoiceSettings?.voice || 'Male'}
                    </p>
                    <p className="text-[11px] text-amber-800">
                      Speed: {aiVoiceSettings?.speed || 'Normal'} • Style: {aiVoiceSettings?.style || 'Exam-focused'}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between p-3 rounded-pw-sm bg-brand-bg border border-brand-border">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded bg-yellow-100 text-brand-textPrimary flex items-center justify-center flex-shrink-0">
                    <Music className="w-5 h-5 text-brand-purple" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-brand-textPrimary truncate">
                      {audioFile ? audioFile.name : 'No audio voice recorded'}
                    </p>
                    <p className="text-[11px] text-brand-textSecondary">
                      Duration: ~{audioDuration}s • Teacher Voice Mode (Original Narration)
                    </p>
                  </div>
                </div>
                {audioFile && (
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Synced
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Selected Config Card */}
        <div className="bg-white border border-brand-border rounded-pw p-5 shadow-card space-y-4">
          <div className="flex items-center gap-2 border-b border-brand-border pb-3">
            <div className="w-8 h-8 rounded-pw-sm bg-brand-lavender text-brand-purple flex items-center justify-center">
              <Settings className="w-4 h-4 text-brand-purple" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-brand-textPrimary">
                Selected Output Settings
              </h4>
              <p className="text-xs text-brand-textSecondary">Whiteboard rendering parameters</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 rounded-pw-sm bg-brand-bg border border-brand-border">
              <span className="text-brand-textSecondary block mb-1">Canvas Format</span>
              <span className="font-bold text-brand-textPrimary">{settings.format} Landscape</span>
            </div>
            <div className="p-2.5 rounded-pw-sm bg-brand-bg border border-brand-border">
              <span className="text-brand-textSecondary block mb-1">Resolution</span>
              <span className="font-bold text-brand-textPrimary">{settings.resolution} Full HD</span>
            </div>
            <div className="p-2.5 rounded-pw-sm bg-brand-bg border border-brand-border">
              <span className="text-brand-textSecondary block mb-1">Ink Color</span>
              <span className="font-bold text-brand-textPrimary capitalize flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block"
                  style={{
                    backgroundColor:
                      settings.handwritingColor === 'blue'
                        ? '#0052CC'
                        : settings.handwritingColor === 'red'
                        ? '#D92D20'
                        : '#1B2124'
                  }}
                />
                {settings.handwritingColor} Ink
              </span>
            </div>
            <div className="p-2.5 rounded-pw-sm bg-brand-bg border border-brand-border">
              <span className="text-brand-textSecondary block mb-1">Writing Style</span>
              <span className="font-bold text-brand-textPrimary capitalize">{settings.handwritingStyle} Teacher</span>
            </div>
          </div>
        </div>
      </div>

      {/* Generation Progress Bar (when active) */}
      {isGenerating && (
        <div className="bg-white border-2 border-brand-purple rounded-pw p-6 shadow-soft-purple space-y-4 animate-in fade-in duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-lavender text-brand-purple flex items-center justify-center font-bold animate-spin">
                ⚙
              </div>
              <div>
                <h4 className="font-heading font-extrabold text-base text-brand-textPrimary">
                  Generating Teaching Video...
                </h4>
                <p className="text-xs text-brand-purple font-semibold">{generationStage}</p>
              </div>
            </div>
            <span className="font-heading font-extrabold text-xl text-brand-purple">
              {generationPercent}%
            </span>
          </div>

          <div className="w-full bg-brand-border h-3 rounded-full overflow-hidden">
            <div
              className="bg-brand-purple h-full transition-all duration-300 rounded-full"
              style={{ width: `${generationPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-4 gap-2 pt-2 text-center text-[11px] text-brand-textSecondary">
            <div className={generationPercent >= 20 ? 'text-brand-purple font-bold' : ''}>
              1. Audio Transcript
            </div>
            <div className={generationPercent >= 50 ? 'text-brand-purple font-bold' : ''}>
              2. Math OCR
            </div>
            <div className={generationPercent >= 80 ? 'text-brand-purple font-bold' : ''}>
              3. Stroke Alignment
            </div>
            <div className={generationPercent >= 95 ? 'text-brand-purple font-bold' : ''}>
              4. Video Render
            </div>
          </div>
        </div>
      )}

      {/* CTA Button */}
      {voiceMode === 'ai' ? (
        <div className="bg-amber-50/90 border border-amber-300 rounded-pw p-6 space-y-4 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-900 bg-amber-200 px-2.5 py-0.5 rounded-full border border-amber-300">
                  AI Voice Generation — Coming Soon
                </span>
                <span className="text-xs font-semibold text-amber-800">
                  Multimodal TTS integration in progress
                </span>
              </div>
              <h4 className="font-heading font-bold text-base text-amber-950">
                AI Voice Generation is Currently in Preview Mode
              </h4>
              <p className="text-xs text-amber-900/90 max-w-xl leading-relaxed">
                Actual AI narration generation is not connected yet. As per platform guidelines, no fake audio will be generated or pretended. You can review your settings, or switch to <strong>Teacher Voice Mode</strong> to synthesize your video with your authentic narration today!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto flex-shrink-0">
              {onSwitchToTeacherVoice && (
                <button
                  type="button"
                  onClick={onSwitchToTeacherVoice}
                  className="px-4 py-2.5 rounded-pw-sm bg-brand-purple text-white font-bold text-xs hover:bg-brand-purpleHover transition-colors shadow-sm flex items-center justify-center gap-1.5"
                >
                  <span>Switch to Teacher Voice Mode</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-brand-lavender/60 border border-purple-200 rounded-pw p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-heading font-bold text-base text-brand-textPrimary">
              Ready to Synthesize Video?
            </h4>
            <p className="text-xs text-brand-textSecondary">
              Our AI will match every spoken word with real digital whiteboard handwriting.
            </p>
          </div>

          <PrimaryButton
            size="lg"
            variant="primary"
            onClick={onGenerate}
            disabled={!isReady || isGenerating}
            isLoading={isGenerating}
            icon={<Sparkles className="w-5 h-5 text-brand-yellow" />}
            className="w-full sm:w-auto min-w-[240px]"
          >
            {isGenerating ? 'Synthesizing...' : 'Generate Teaching Video'}
          </PrimaryButton>
        </div>
      )}
    </div>
  );
};

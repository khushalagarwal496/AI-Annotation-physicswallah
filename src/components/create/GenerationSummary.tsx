import React from 'react';
import { ProjectSettings } from '../../types';
import { FileImage, Music, Settings, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { PrimaryButton } from '../common/PrimaryButton';

interface GenerationSummaryProps {
  questionFile: File | null;
  questionPreview?: string;
  audioFile: File | null;
  audioDuration?: number;
  settings: ProjectSettings;
  title: string;
  subject: string;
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
  onGenerate,
  isGenerating,
  generationStage,
  generationPercent
}) => {
  const isReady = !!questionFile && !!audioFile;

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Input Assets Card */}
        <div className="bg-white border border-brand-border rounded-pw p-5 shadow-card space-y-4">
          <div className="flex items-center gap-2 border-b border-brand-border pb-3">
            <div className="w-8 h-8 rounded-pw-sm bg-brand-lavender text-brand-purple flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-brand-yellow" />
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

            {/* Audio file row */}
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
                    Duration: ~{audioDuration}s • Teacher Voice
                  </p>
                </div>
              </div>
              {audioFile && (
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Synced
                </span>
              )}
            </div>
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
    </div>
  );
};

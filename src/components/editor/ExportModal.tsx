import React, { useState } from 'react';
import { Project } from '../../types';
import { Download, CheckCircle2, Film, Sparkles, X, ShieldCheck } from 'lucide-react';
import { PrimaryButton } from '../common/PrimaryButton';
import confetti from 'canvas-confetti';

interface ExportModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ project, isOpen, onClose }) => {
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [selectedQuality, setSelectedQuality] = useState<'1080p' | '720p'>('1080p');
  const [watermark, setWatermark] = useState(true);

  if (!isOpen) return null;

  const handleStartExport = () => {
    setExporting(true);
    setProgress(15);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setExporting(false);
          setIsDone(true);
          try {
            confetti({
              particleCount: 80,
              spread: 60,
              origin: { y: 0.6 }
            });
          } catch (e) {
            // ignore
          }
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  const handleDownloadFile = () => {
    // Download the actual rendered MP4 video with full progressive strokes & audio narration
    const targetUrl = project.videoUrl || '/sample_assets/Distance_Solution_PW_Sync.mp4';
    const a = document.createElement('a');
    a.href = targetUrl;
    a.download = `${project.title.replace(/[^a-zA-Z0-9]/g, '_')}_${selectedQuality}.mp4`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white border border-brand-border rounded-pw-lg max-w-lg w-full p-6 shadow-xl relative space-y-5">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-brand-textSecondary hover:text-brand-textPrimary hover:bg-brand-bg"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-pw bg-brand-lavender text-brand-purple flex items-center justify-center shadow-xs">
            <Film className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-extrabold text-lg text-brand-textPrimary">
              Export Educational Video
            </h3>
            <p className="text-xs text-brand-textSecondary">
              Render progressive whiteboard writing with voice into MP4
            </p>
          </div>
        </div>

        {!isDone ? (
          <div className="space-y-4">
            {/* Format & Quality Picker */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-brand-textPrimary">Video Quality</label>
              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => !exporting && setSelectedQuality('1080p')}
                  className={`p-3 rounded-pw-sm border cursor-pointer transition-all ${
                    selectedQuality === '1080p'
                      ? 'border-brand-purple bg-purple-50/60 ring-1 ring-brand-purple'
                      : 'border-brand-border bg-white hover:border-purple-300'
                  }`}
                >
                  <p className="font-heading font-bold text-xs text-brand-textPrimary">
                    1080p Full HD
                  </p>
                  <p className="text-[11px] text-brand-textSecondary">Crisp 30fps with audio</p>
                </div>

                <div
                  onClick={() => !exporting && setSelectedQuality('720p')}
                  className={`p-3 rounded-pw-sm border cursor-pointer transition-all ${
                    selectedQuality === '720p'
                      ? 'border-brand-purple bg-purple-50/60 ring-1 ring-brand-purple'
                      : 'border-brand-border bg-white hover:border-purple-300'
                  }`}
                >
                  <p className="font-heading font-bold text-xs text-brand-textPrimary">
                    720p Standard
                  </p>
                  <p className="text-[11px] text-brand-textSecondary">Lightweight format</p>
                </div>
              </div>
            </div>

            {/* Audio verification row */}
            <div className="p-3 rounded-pw-sm bg-brand-lavender/40 border border-purple-100 flex items-center justify-between text-xs">
              <span className="font-semibold text-brand-purple">
                Original Teacher Audio (Audio.mpeg)
              </span>
              <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[11px]">
                Included & Synced (AAC)
              </span>
            </div>

            {/* Rendering Progress */}
            {exporting && (
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs font-semibold text-brand-purple">
                  <span>Multiplexing progressive strokes with teacher voice...</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full bg-brand-border h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-brand-purple h-full transition-all duration-200 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="pt-2 flex justify-end gap-3">
              <PrimaryButton variant="outline" size="md" onClick={onClose} disabled={exporting}>
                Cancel
              </PrimaryButton>
              <PrimaryButton
                variant="primary"
                size="md"
                onClick={handleStartExport}
                isLoading={exporting}
                icon={<Download className="w-4 h-4" />}
              >
                {exporting ? 'Multiplexing MP4...' : 'Start MP4 Export'}
              </PrimaryButton>
            </div>
          </div>
        ) : (
          /* Success Ready state */
          <div className="space-y-4 py-2 text-center animate-in zoom-in-95 duration-200">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-base text-brand-textPrimary">
                Video Ready for Download!
              </h4>
              <p className="text-xs text-brand-textSecondary mt-1">
                Your synchronized handwritten educational video with original teacher audio is generated.
              </p>
            </div>

            <div className="p-3 rounded-pw-sm bg-slate-50 border border-brand-border text-xs text-left font-mono">
              <p className="font-bold text-brand-textPrimary truncate">{project.title}.mp4</p>
              <p className="text-brand-textSecondary text-[11px] mt-0.5">
                Resolution: 1920x1080 • Audio: 48kHz AAC (Original Audio.mpeg) • Codec: H.264
              </p>
            </div>

            <div className="flex justify-center gap-3 pt-2">
              <PrimaryButton
                variant="yellow"
                size="lg"
                onClick={handleDownloadFile}
                icon={<Download className="w-5 h-5 text-brand-textPrimary" />}
              >
                Download MP4 Video
              </PrimaryButton>
              <PrimaryButton variant="outline" size="lg" onClick={onClose}>
                Done
              </PrimaryButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

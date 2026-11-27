import React from 'react';
import { AnnotationStep } from '../../types';
import { Clock, Edit3, Plus, Sparkles, CheckCircle2, Check, ArrowRight, BookOpen, Sigma, Target } from 'lucide-react';

interface AnnotationTimelineProps {
  annotations: AnnotationStep[];
  currentTime: number;
  onSeek: (time: number) => void;
  onEditStep: (step: AnnotationStep) => void;
  onAddStep: () => void;
}

export const AnnotationTimeline: React.FC<AnnotationTimelineProps> = ({
  annotations,
  currentTime,
  onSeek,
  onEditStep,
  onAddStep
}) => {
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = Math.floor(secs % 60);
    return `${mins}:${remaining < 10 ? '0' : ''}${remaining}`;
  };

  const getStepIcon = (type: string, isPassed: boolean, isActive: boolean) => {
    if (isPassed) {
      return <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />;
    }
    if (isActive) {
      return <Sparkles className="w-3.5 h-3.5 text-brand-purple animate-spin" />;
    }
    switch (type) {
      case 'formula':
        return <Sigma className="w-3.5 h-3.5 text-indigo-500" />;
      case 'answer':
        return <Target className="w-3.5 h-3.5 text-brand-teal" />;
      default:
        return <BookOpen className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-[18px] p-4 sm:p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex flex-col h-full max-h-[640px]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-3.5">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-heading font-extrabold text-sm text-brand-textPrimary">
              Handwritten Steps
            </h3>
            <span className="text-xs bg-brand-lavender text-brand-purple font-extrabold px-2 py-0.5 rounded-full">
              {annotations.length}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Synchronized with teacher voice cadence
          </p>
        </div>

        <button
          onClick={onAddStep}
          className="text-xs font-bold text-brand-purple hover:text-brand-purpleHover bg-brand-lavender hover:bg-purple-100 px-3 py-1.5 rounded-xl inline-flex items-center gap-1.5 transition-all shadow-2xs active:scale-95"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Step</span>
        </button>
      </div>

      {/* Timeline Step Cards List */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1.5 custom-scrollbar">
        {annotations.map((step, idx) => {
          const isActive = currentTime >= step.timestamp && currentTime < step.timestamp + step.duration;
          const isPassed = currentTime >= step.timestamp + step.duration;
          const stepProgress = isActive
            ? Math.min(100, Math.max(0, ((currentTime - step.timestamp) / step.duration) * 100))
            : isPassed
            ? 100
            : 0;

          return (
            <div
              key={step.id}
              onClick={() => onSeek(step.timestamp)}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all duration-200 group relative overflow-hidden ${
                isActive
                  ? 'border-brand-purple bg-gradient-to-r from-purple-50/90 via-white to-purple-50/30 shadow-sm ring-1 ring-brand-purple/40'
                  : isPassed
                  ? 'border-slate-200 bg-white hover:border-purple-200 hover:shadow-2xs'
                  : 'border-slate-150 bg-slate-50/40 hover:bg-white hover:border-slate-200'
              }`}
            >
              {/* Active Step Progress Line at bottom */}
              {isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-purple-100">
                  <div
                    className="h-full bg-brand-purple transition-all duration-100"
                    style={{ width: `${stepProgress}%` }}
                  />
                </div>
              )}

              {/* Step Header */}
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md flex items-center gap-1 ${
                      isActive
                        ? 'bg-brand-purple text-white shadow-xs'
                        : isPassed
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {getStepIcon(step.type, isPassed, isActive)}
                    <span>{formatTime(step.timestamp)}</span>
                  </span>

                  <span className="text-xs font-heading font-bold text-brand-textPrimary truncate max-w-[150px]">
                    {step.title}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  {isPassed && (
                    <span className="text-[10px] text-emerald-600 font-semibold px-1.5 py-0.2 rounded bg-emerald-50">
                      Done
                    </span>
                  )}
                  {isActive && (
                    <span className="text-[10px] text-brand-purple font-extrabold px-1.5 py-0.2 rounded bg-purple-100 animate-pulse">
                      Writing Now
                    </span>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditStep(step);
                    }}
                    className="p-1 rounded-md text-slate-400 hover:text-brand-purple hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Edit Step Metadata"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Mathematical Equation Card */}
              {step.mathFormula && (
                <div className="bg-white/80 rounded-lg px-2.5 py-1.5 my-1.5 border border-purple-100/80 font-mono text-xs text-brand-purple font-semibold shadow-2xs">
                  {step.mathFormula.split('\n')[0]}
                </div>
              )}

              {/* Spoken Explanation Description */}
              <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                {step.stepDescription}
              </p>
            </div>
          );
        })}
      </div>

      {/* Sync Quality Status Footer */}
      <div className="pt-3 border-t border-slate-150 mt-2.5">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-[11px] font-medium">Whisper Cadence Match</span>
          </span>
          <span className="font-bold text-xs font-mono text-brand-purple bg-purple-50 px-2 py-0.5 rounded-full border border-purple-100">
            100% Synced
          </span>
        </div>
      </div>
    </div>
  );
};

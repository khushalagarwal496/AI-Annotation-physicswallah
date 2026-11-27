import React, { useState } from 'react';
import { Project, HandwritingStroke } from '../../types';
import { Maximize2, Minimize2, Grid, RotateCcw, Volume2, Sparkles, Play } from 'lucide-react';
import distanceStrokes from '../../data/distanceStrokes.json';

interface WhiteboardCanvasProps {
  project: Project;
  currentTime: number;
  isPlaying: boolean;
  onSeek: (time: number) => void;
  onTogglePlay: () => void;
}

export const WhiteboardCanvas: React.FC<WhiteboardCanvasProps> = ({
  project,
  currentTime,
  isPlaying,
  onSeek,
  onTogglePlay
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showGrid, setShowGrid] = useState(false);

  const strokes: HandwritingStroke[] = (project.strokes && project.strokes.length > 0)
    ? project.strokes
    : (distanceStrokes as any);

  const toggleFullscreen = () => {
    const el = document.getElementById('whiteboard-container');
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen().catch((err) => console.log(err));
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch((err) => console.log(err));
      setIsFullscreen(false);
    }
  };

  // Find currently active stroke and compute tip position
  let activeStrokeTip: { x: number; y: number } | null = null;
  const activeStroke = strokes.find(
    (s) => currentTime >= s.startTime && currentTime < s.endTime
  );

  if (activeStroke && activeStroke.points.length >= 2) {
    const dur = Math.max(0.01, activeStroke.duration);
    const prog = Math.min(1.0, Math.max(0.0, (currentTime - activeStroke.startTime) / dur));
    const targetIdx = Math.min(
      activeStroke.points.length - 1,
      Math.floor(prog * (activeStroke.points.length - 1))
    );
    const pt = activeStroke.points[targetIdx];
    if (pt) {
      activeStrokeTip = { x: pt[0], y: pt[1] };
    }
  }

  // Find current step title
  const activeAnnotation = project.annotations?.find(
    (a) => currentTime >= a.timestamp && currentTime < a.timestamp + a.duration
  );

  return (
    <div
      id="whiteboard-container"
      className="relative w-full rounded-[20px] p-2 bg-gradient-to-b from-slate-100 via-slate-150 to-slate-200 border border-slate-300/80 shadow-[0_20px_50px_rgba(90,75,218,0.14)] select-none group transition-all"
    >
      {/* Inner Whiteboard Display Chassis */}
      <div
        className="relative w-full aspect-[16/9] bg-white rounded-[14px] overflow-hidden border border-slate-200 shadow-inner flex flex-col"
        style={{
          backgroundImage: showGrid
            ? 'radial-gradient(#CBD5E1 1.2px, transparent 1.2px)'
            : 'none',
          backgroundSize: '24px 24px'
        }}
      >
        {/* Top Digital SmartBoard Header Bar */}
        <div className="absolute top-0 left-0 right-0 h-11 bg-white/95 backdrop-blur-md border-b border-slate-150 px-4 flex items-center justify-between z-20 shadow-xs">
          {/* Left: Engine & Live Audio Indicator */}
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-heading font-extrabold text-emerald-800">
                Natural Writing Engine
              </span>
            </div>

            {/* Live Audio Waves */}
            <div className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-purple-50 border border-purple-100">
              <div className="flex items-end gap-0.5 h-3">
                <span
                  className={`w-0.5 rounded-full bg-brand-purple transition-all duration-150 ${
                    isPlaying ? 'h-3 animate-pulse' : 'h-1'
                  }`}
                />
                <span
                  className={`w-0.5 rounded-full bg-brand-purple transition-all duration-150 ${
                    isPlaying ? 'h-2 animate-pulse delay-75' : 'h-1.5'
                  }`}
                />
                <span
                  className={`w-0.5 rounded-full bg-brand-purple transition-all duration-150 ${
                    isPlaying ? 'h-3.5 animate-pulse delay-150' : 'h-1'
                  }`}
                />
                <span
                  className={`w-0.5 rounded-full bg-brand-purple transition-all duration-150 ${
                    isPlaying ? 'h-2.5 animate-pulse' : 'h-1.5'
                  }`}
                />
              </div>
              <span className="text-[10px] font-mono font-bold text-brand-purple">
                {isPlaying ? 'Narration Live' : 'Voice Synced'}
              </span>
            </div>
          </div>

          {/* Center: Current Active Equation Milestone Capsule */}
          {activeAnnotation && (
            <div className="hidden md:flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-brand-lavender border border-purple-200/60 text-brand-purple text-xs font-semibold animate-in fade-in duration-200 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-brand-purple" />
              <span className="font-heading truncate max-w-[240px]">
                {activeAnnotation.title}
              </span>
            </div>
          )}

          {/* Right: Quick Tools */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onSeek(0)}
              title="Reset Whiteboard to Beginning"
              className="p-1.5 rounded-lg text-slate-500 hover:text-brand-purple hover:bg-slate-100 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setShowGrid(!showGrid)}
              title="Toggle Grid Matrix"
              className={`p-1.5 rounded-lg text-xs flex items-center gap-1 transition-all ${
                showGrid
                  ? 'bg-purple-100 text-brand-purple font-bold shadow-2xs'
                  : 'text-slate-500 hover:text-brand-purple hover:bg-slate-100'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={toggleFullscreen}
              className="p-1.5 rounded-lg text-slate-500 hover:text-brand-purple hover:bg-slate-100 transition-colors"
              title="Toggle Fullscreen SmartBoard"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Main Progressive SVG Handwriting Canvas */}
        <div
          className="relative w-full h-full pt-11 cursor-pointer"
          onClick={onTogglePlay}
        >
          {/* Question Background Sheet */}
          <img
            src={
              project.questionImageUrl &&
              !project.questionImageUrl.startsWith('blob:') &&
              !project.questionImageUrl.toLowerCase().endsWith('.pdf')
                ? project.questionImageUrl
                : '/sample_assets/Question_Distance.png'
            }
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = '/sample_assets/Question_Distance.png';
            }}
            alt="Question Background"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
          />

          {/* Natural SVG Stroke Handwriting Overlay */}
          <svg
            viewBox="0 0 1920 1080"
            className="absolute inset-0 w-full h-full pointer-events-none select-none"
          >
            {strokes.map((stroke) => {
              const isStarted = currentTime >= stroke.startTime;
              if (!isStarted) return null;

              const isCompleted = currentTime >= stroke.endTime;
              const dur = Math.max(0.01, stroke.duration);
              const progress = isCompleted
                ? 1.0
                : Math.max(0.0, Math.min(1.0, (currentTime - stroke.startTime) / dur));

              const dashArray = stroke.length || 100;
              const dashOffset = dashArray * (1.0 - progress);

              return (
                <path
                  key={stroke.id}
                  d={stroke.d}
                  fill="none"
                  stroke={stroke.color || '#111827'}
                  strokeWidth={stroke.strokeWidth || 4.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    strokeDasharray: dashArray,
                    strokeDashoffset: dashOffset,
                    transition: 'none'
                  }}
                />
              );
            })}

            {/* Glowing Apple Pencil Stylus Nib Cursor */}
            {activeStrokeTip && (
              <g className="animate-in fade-in duration-100">
                {/* Stylus radar pulse */}
                <circle
                  cx={activeStrokeTip.x}
                  cy={activeStrokeTip.y}
                  r="14"
                  fill="rgba(90, 75, 218, 0.15)"
                />
                {/* Secondary halo */}
                <circle
                  cx={activeStrokeTip.x}
                  cy={activeStrokeTip.y}
                  r="8"
                  fill="rgba(90, 75, 218, 0.3)"
                />
                {/* Pen nib point */}
                <circle
                  cx={activeStrokeTip.x}
                  cy={activeStrokeTip.y}
                  r="4"
                  fill="#D92D20"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
              </g>
            )}
          </svg>
        </div>

        {/* Center Frosted Play Overlay when Paused */}
        {!isPlaying && (
          <div
            onClick={onTogglePlay}
            className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px] flex flex-col items-center justify-center cursor-pointer z-30 transition-all hover:bg-slate-900/30"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-brand-purple to-indigo-600 text-white flex items-center justify-center shadow-[0_12px_35px_rgba(90,75,218,0.5)] transform hover:scale-110 active:scale-95 transition-all">
              <Play className="w-7 h-7 ml-1 fill-white" />
            </div>
            <span className="mt-3 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-semibold tracking-wide border border-white/10 shadow-sm">
              Click or Press <kbd className="px-1.5 py-0.5 rounded bg-white/20 font-mono text-[10px]">Space</kbd> to Play
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

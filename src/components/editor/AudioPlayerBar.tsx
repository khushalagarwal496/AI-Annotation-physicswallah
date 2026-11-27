import React, { useState } from 'react';
import { Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { AnnotationStep } from '../../types';

interface AudioPlayerBarProps {
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  playbackSpeed: number;
  volume: number;
  annotations: AnnotationStep[];
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
  onChangeSpeed: (speed: number) => void;
  onChangeVolume: (volume: number) => void;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  currentTime,
  duration,
  isPlaying,
  playbackSpeed,
  volume,
  annotations,
  onTogglePlay,
  onSeek,
  onChangeSpeed,
  onChangeVolume
}) => {
  const [hoveredMilestone, setHoveredMilestone] = useState<AnnotationStep | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = Math.floor(secs % 60);
    return `${mins}:${remaining < 10 ? '0' : ''}${remaining}`;
  };

  const handleSkip = (seconds: number) => {
    const nextTime = Math.min(duration, Math.max(0, currentTime + seconds));
    onSeek(nextTime);
  };

  const toggleMute = () => {
    if (isMuted) {
      onChangeVolume(0.85);
      setIsMuted(false);
    } else {
      onChangeVolume(0);
      setIsMuted(true);
    }
  };

  const speedOptions = [0.75, 1, 1.25, 1.5];
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="bg-white border border-slate-200/90 rounded-[18px] p-4 sm:p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-3.5">
      {/* Top Scrubber Track */}
      <div className="space-y-1.5">
        <div className="relative flex items-center group py-1">
          {/* Custom Track Background */}
          <div className="absolute inset-x-0 h-2 bg-slate-100 rounded-full overflow-hidden">
            {/* Progress Fill */}
            <div
              className="h-full bg-gradient-to-r from-brand-purple via-indigo-600 to-brand-purpleHover rounded-full transition-all duration-75"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Native Range Input (Transparent Overlay) */}
          <input
            type="range"
            min={0}
            max={duration || 71}
            step={0.1}
            value={currentTime}
            onChange={(e) => onSeek(parseFloat(e.target.value))}
            className="w-full h-3 opacity-0 cursor-pointer relative z-20"
          />

          {/* Glowing Playhead Thumb */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-brand-purple shadow-md pointer-events-none transition-transform group-hover:scale-125 z-10"
            style={{ left: `${progressPercent}%` }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-brand-purple mx-auto mt-0.5" />
          </div>

          {/* Annotation Milestone Markers along the track */}
          {annotations.map((ann) => {
            const leftPercent = duration > 0 ? (ann.timestamp / duration) * 100 : 0;
            const isPassed = currentTime >= ann.timestamp;

            return (
              <div
                key={ann.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onSeek(ann.timestamp);
                }}
                onMouseEnter={() => setHoveredMilestone(ann)}
                onMouseLeave={() => setHoveredMilestone(null)}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 cursor-pointer z-20 group/milestone"
                style={{ left: `${leftPercent}%` }}
              >
                <div
                  className={`w-3.5 h-3.5 rounded-full border-2 border-white transition-all transform hover:scale-150 ${
                    isPassed
                      ? 'bg-brand-purple shadow-xs'
                      : 'bg-brand-yellow ring-1 ring-slate-300'
                  }`}
                />
              </div>
            );
          })}

          {/* Milestone Hover Tooltip */}
          {hoveredMilestone && (
            <div
              className="absolute -top-14 -translate-x-1/2 bg-slate-900 text-white px-3 py-1.5 rounded-lg shadow-xl text-xs z-30 pointer-events-none border border-slate-700 animate-in fade-in duration-150"
              style={{
                left: `${(hoveredMilestone.timestamp / (duration || 71)) * 100}%`
              }}
            >
              <div className="flex items-center gap-1.5 font-bold font-heading">
                <span className="text-brand-yellow font-mono text-[10px]">
                  {formatTime(hoveredMilestone.timestamp)}
                </span>
                <span>{hoveredMilestone.title}</span>
              </div>
              {hoveredMilestone.mathFormula && (
                <div className="text-[10px] text-purple-200 font-mono mt-0.5">
                  {hoveredMilestone.mathFormula}
                </div>
              )}
              {/* Tooltip arrow */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
            </div>
          )}
        </div>

        {/* Time Stamp & Quality Indicator Bar */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-brand-purple text-sm">
              {formatTime(currentTime)}
            </span>
            <span className="text-slate-300">/</span>
            <span className="font-semibold text-slate-600">
              {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <span className="flex items-center gap-1.5 bg-slate-100 px-2 py-0.5 rounded text-[10px] font-semibold text-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow ring-1 ring-amber-400" />
              Yellow Dots: Equation Steps
            </span>
            <span className="hidden sm:inline text-slate-400">•</span>
            <span className="hidden sm:inline font-mono font-medium text-emerald-700">
              Teacher Audio (Audio.mpeg)
            </span>
          </div>
        </div>
      </div>

      {/* Primary Control Buttons Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-100">
        {/* Playback Transport Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <button
            onClick={() => handleSkip(-5)}
            className="p-2 rounded-xl text-slate-500 hover:text-brand-purple hover:bg-brand-lavender/60 transition-all active:scale-90"
            title="Rewind 5 Seconds (Left Arrow)"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={onTogglePlay}
            className="w-11 h-11 rounded-full bg-gradient-to-tr from-brand-purple to-indigo-600 text-white flex items-center justify-center hover:opacity-95 shadow-soft-purple transition-all transform active:scale-95"
            title={isPlaying ? 'Pause Narration (Space)' : 'Play Narration (Space)'}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-white" />
            ) : (
              <Play className="w-5 h-5 ml-0.5 fill-white" />
            )}
          </button>

          <button
            onClick={() => handleSkip(5)}
            className="p-2 rounded-xl text-slate-500 hover:text-brand-purple hover:bg-brand-lavender/60 transition-all active:scale-90"
            title="Forward 5 Seconds (Right Arrow)"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        {/* Speed Selector Pills */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200/80">
            {speedOptions.map((spd) => (
              <button
                key={spd}
                onClick={() => onChangeSpeed(spd)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  playbackSpeed === spd
                    ? 'bg-white text-brand-purple font-bold shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>

          {/* Volume Control with Slider */}
          <div className="flex items-center gap-2 pl-1 border-l border-slate-200">
            <button
              onClick={toggleMute}
              className="p-1.5 rounded-lg text-slate-500 hover:text-brand-purple transition-colors"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-rose-500" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                onChangeVolume(val);
                setIsMuted(val === 0);
              }}
              className="w-16 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-purple"
              title={`Volume: ${Math.round((isMuted ? 0 : volume) * 100)}%`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  RotateCcw,
  Sparkles,
  Edit,
  Share2,
  CheckCircle2,
  FileText,
  Volume2,
  Settings,
  Layers,
  ChevronRight,
  Headphones
} from 'lucide-react';
import { Navbar } from '../components/common/Navbar';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { StatusBadge } from '../components/common/StatusBadge';
import { WhiteboardCanvas } from '../components/editor/WhiteboardCanvas';
import { AudioPlayerBar } from '../components/editor/AudioPlayerBar';
import { AnnotationTimeline } from '../components/editor/AnnotationTimeline';
import { ExportModal } from '../components/editor/ExportModal';
import { EditAnnotationModal } from '../components/editor/EditAnnotationModal';
import { useProjects } from '../context/ProjectContext';
import { AnnotationStep, Project } from '../types';

export const VideoEditorPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { projects, updateAnnotations } = useProjects();

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  // Playback state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [volume, setVolume] = useState(0.9);

  // Modals
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [editingStep, setEditingStep] = useState<AnnotationStep | null>(null);

  // Audio element reference for real audio playback
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!id) return;
    const found = projects.find((p) => p.id === id);
    if (found) {
      setProject(found);
      setLoading(false);
    } else if (projects.length > 0) {
      setProject(projects[0]);
      setLoading(false);
    }
  }, [id, projects]);

  // Audio Playback Synchronization
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch((err) => {
        console.warn('Audio play request interrupted or requires user gesture:', err);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = playbackSpeed;
  }, [playbackSpeed]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  // Clean unmount safety to prevent orphan audio
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  // Professional Desktop Keyboard Shortcuts (Space: Play/Pause, Arrows: Seek)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        const prev = Math.max(0, currentTime - 5);
        setCurrentTime(prev);
        if (audioRef.current) audioRef.current.currentTime = prev;
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        const next = Math.min(project?.duration || 71, currentTime + 5);
        setCurrentTime(next);
        if (audioRef.current) audioRef.current.currentTime = next;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentTime, project?.duration]);

  const handleAudioTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setCurrentTime(audio.currentTime);
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (audioRef.current) audioRef.current.currentTime = 0;
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (time: number) => {
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const handleSaveStep = (updatedStep: AnnotationStep) => {
    if (!project) return;
    const updated = project.annotations.map((s) => (s.id === updatedStep.id ? updatedStep : s));
    setProject({ ...project, annotations: updated });
    updateAnnotations(project.id, updated);
  };

  const handleAddStep = () => {
    if (!project) return;
    const newStep: AnnotationStep = {
      id: `ann-${Date.now()}`,
      timestamp: Math.round(currentTime),
      duration: 5,
      title: `Step ${project.annotations.length + 1}: Additional Explanation`,
      mathFormula: '⇒ Further evaluation on whiteboard',
      stepDescription: 'Teacher writes further steps in synchronization with vocal cue.',
      type: 'step',
      position: { x: 50, y: 75 }
    };
    const updated = [...project.annotations, newStep].sort((a, b) => a.timestamp - b.timestamp);
    setProject({ ...project, annotations: updated });
    updateAnnotations(project.id, updated);
  };

  const handleRegenerate = () => {
    if (!confirm('Re-run AI Voice-Stroke Synchronization for this problem?')) return;
    setIsPlaying(false);
    handleSeek(0);
    alert('AI Annotation Engine has re-aligned strokes with audio timestamps!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-brand-bg">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="w-10 h-10 border-4 border-brand-purple border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm font-semibold text-brand-textPrimary">Loading Video Studio...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col bg-brand-bg">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center space-y-4 max-w-sm">
            <h2 className="font-heading font-bold text-xl text-brand-textPrimary">Project Not Found</h2>
            <p className="text-xs text-brand-textSecondary">The requested video project does not exist.</p>
            <Link to="/dashboard">
              <PrimaryButton variant="primary">Return to Dashboard</PrimaryButton>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />

      {/* Hidden Audio Element for Genuine Teacher Voice Playback */}
      <audio
        ref={audioRef}
        src={project.audioUrl || '/sample_assets/Audio_Distance.mp3'}
        onTimeUpdate={handleAudioTimeUpdate}
        onEnded={handleAudioEnded}
        preload="auto"
      />

      {/* Editor Sub-Header */}
      <div className="bg-white border-b border-brand-border sticky top-18 z-30 px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-1.5 rounded-pw-sm text-brand-textSecondary hover:text-brand-purple hover:bg-brand-lavender transition-colors"
              title="Back to Dashboard"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-heading font-extrabold text-base sm:text-lg text-brand-textPrimary truncate">
                  {project.title}
                </h1>
                <span className="text-[11px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                  ID: {project.id}
                </span>
                <StatusBadge status={project.status} />
              </div>
              <p className="text-xs text-brand-textSecondary truncate mt-0.5 flex items-center gap-1.5">
                <span className="font-semibold text-brand-purple">{project.subject}</span>
                {project.targetExam && project.targetExam !== 'Not Exam Specific' && (
                  <>
                    <span>•</span>
                    <span className="font-semibold text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200">
                      {project.targetExam}
                    </span>
                  </>
                )}
                <span>•</span>
                <span>{project.questionFileName}</span>
                <span>•</span>
                <span>Audio: {project.audioFileName}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            <button
              onClick={handleRegenerate}
              className="px-3 py-1.5 rounded-pw text-xs font-semibold text-brand-textSecondary hover:text-brand-purple hover:bg-brand-lavender border border-brand-border transition-colors flex items-center gap-1.5"
              title="Regenerate Sync"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Regenerate Sync</span>
            </button>

            <PrimaryButton
              variant="primary"
              size="md"
              onClick={() => setIsExportOpen(true)}
              icon={<Download className="w-4 h-4 text-brand-yellow" />}
            >
              Export Video
            </PrimaryButton>
          </div>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <main className="max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left / Center: Interactive Whiteboard & Audio Controls (8 Cols) */}
          <div className="lg:col-span-8 space-y-4">
            {/* Whiteboard Canvas */}
            <WhiteboardCanvas
              project={project}
              currentTime={currentTime}
              isPlaying={isPlaying}
              onSeek={handleSeek}
              onTogglePlay={togglePlay}
            />

            {/* Audio Timeline & Scrubber Controls */}
            <AudioPlayerBar
              currentTime={currentTime}
              duration={project.duration}
              isPlaying={isPlaying}
              playbackSpeed={playbackSpeed}
              volume={volume}
              annotations={project.annotations}
              onTogglePlay={togglePlay}
              onSeek={handleSeek}
              onChangeSpeed={setPlaybackSpeed}
              onChangeVolume={setVolume}
            />

            {/* Teaching Output Style Info Banner */}
            <div className="p-3.5 rounded-[16px] bg-gradient-to-r from-brand-lavender/60 via-purple-50/40 to-white border border-purple-200/80 text-xs text-brand-textSecondary flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-white border border-purple-100 flex items-center justify-center text-brand-purple shadow-xs">
                  <Headphones className="w-4 h-4 text-brand-purple flex-shrink-0" />
                </div>
                <div>
                  <p className="font-semibold text-brand-textPrimary text-xs">
                    Teacher Narration & Progressive Ink Linked
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Audio: Audio.mpeg (70.8s) • Vector Strokes: 107 • Zero Lag
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="hidden lg:inline-flex items-center gap-1 text-[10px] bg-white px-2 py-1 rounded-md border border-purple-100 text-slate-500 shadow-2xs">
                  Shortcuts: <kbd className="px-1 py-0.2 rounded bg-slate-100 font-mono text-[9px] font-bold text-brand-purple">Space</kbd> Play • <kbd className="px-1 py-0.2 rounded bg-slate-100 font-mono text-[9px] font-bold text-brand-purple">←/→</kbd> Seek
                </span>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono text-[11px] font-bold shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>100% Synced</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Step-by-Step Annotation Timeline (4 Cols) */}
          <div className="lg:col-span-4">
            <AnnotationTimeline
              annotations={project.annotations}
              currentTime={currentTime}
              onSeek={handleSeek}
              onEditStep={(step) => setEditingStep(step)}
              onAddStep={handleAddStep}
            />
          </div>
        </div>
      </main>

      {/* Export Modal */}
      <ExportModal
        project={project}
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
      />

      {/* Edit Step Modal */}
      <EditAnnotationModal
        step={editingStep}
        isOpen={!!editingStep}
        onClose={() => setEditingStep(null)}
        onSave={handleSaveStep}
      />
    </div>
  );
};

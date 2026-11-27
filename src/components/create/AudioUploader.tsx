import React, { useState, useRef, useEffect } from 'react';
import { Mic, Music, Play, Pause, RotateCcw, X, CheckCircle, RefreshCw, Volume2 } from 'lucide-react';
import { PrimaryButton } from '../common/PrimaryButton';

interface AudioUploaderProps {
  onAudioSelect: (file: File | null, audioUrl?: string, duration?: number) => void;
  selectedAudio: File | null;
  audioUrl?: string;
  duration?: number;
}

export const AudioUploader: React.FC<AudioUploaderProps> = ({
  onAudioSelect,
  selectedAudio,
  audioUrl,
  duration = 28
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const acceptedAudioTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/x-m4a', 'audio/m4a'];

  const validateAndProcess = (file: File) => {
    setErrorMsg(null);
    if (!acceptedAudioTypes.includes(file.type) && !file.name.match(/\.(mp3|wav|m4a|mpeg)$/i)) {
      setErrorMsg('Unsupported audio format. Please upload MP3, WAV, MPEG, or M4A.');
      return;
    }

    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev === null || prev >= 100) {
          clearInterval(interval);
          const url = URL.createObjectURL(file);
          // Get duration
          const tempAudio = new Audio(url);
          tempAudio.onloadedmetadata = () => {
            const detectedDuration = Math.round(tempAudio.duration) || 28;
            onAudioSelect(file, url, detectedDuration);
          };
          tempAudio.onerror = () => {
            onAudioSelect(file, url, 28);
          };
          return null;
        }
        return prev + 25;
      });
    }, 100);
  };

  const handleSampleAudio = (voiceType: 'distance' | 'alakh' | 'english') => {
    setErrorMsg(null);
    setUploadProgress(30);
    setTimeout(() => {
      setUploadProgress(100);
      setTimeout(() => {
        setUploadProgress(null);
        if (voiceType === 'distance') {
          const sampleFile = new File(['audio_blob'], 'Audio.mpeg', { type: 'audio/mpeg' });
          onAudioSelect(sampleFile, '/sample_assets/Audio_Distance.mp3', 71);
        } else {
          const fileName = voiceType === 'alakh' 
            ? 'teacher_hinglish_projectile_narration.mp3'
            : 'faculty_english_physics_concept.mp3';
          const sampleFile = new File(['audio_blob'], fileName, { type: 'audio/mp3' });
          onAudioSelect(sampleFile, undefined, 32);
        }
      }, 200);
    }, 300);
  };

  // Real audio playback
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    let timer: any;
    if (isPlaying && !audioUrl) {
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [isPlaying, duration, audioUrl]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleRemove = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    onAudioSelect(null, undefined, undefined);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = Math.floor(secs % 60);
    return `${mins}:${remaining < 10 ? '0' : ''}${remaining}`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-heading font-bold text-base text-brand-textPrimary">
            Teacher Voice Narration
          </h3>
          <p className="text-xs text-brand-textSecondary">
            Upload the raw teacher voice note. The AI will transcribe speech and sync every stroke.
          </p>
        </div>
        {!selectedAudio && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-brand-textSecondary hidden sm:inline">Try Demo:</span>
            <button
              type="button"
              onClick={() => handleSampleAudio('distance')}
              className="text-xs font-bold px-2.5 py-1 rounded bg-brand-purple text-white hover:bg-brand-purpleHover shadow-xs transition-colors"
            >
              + Original Narration (Audio.mpeg Provided)
            </button>
            <button
              type="button"
              onClick={() => handleSampleAudio('alakh')}
              className="text-xs font-semibold px-2.5 py-1 rounded bg-purple-50 text-brand-purple hover:bg-purple-100 border border-purple-200 transition-colors"
            >
              + Hinglish Voice
            </button>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".mp3,.wav,.m4a,.mpeg,audio/*"
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            validateAndProcess(e.target.files[0]);
          }
        }}
      />

      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          onTimeUpdate={() => {
            if (audioRef.current) setCurrentTime(Math.round(audioRef.current.currentTime));
          }}
          onEnded={() => {
            setIsPlaying(false);
            setCurrentTime(0);
          }}
        />
      )}

      {/* Selected Audio Player state */}
      {selectedAudio ? (
        <div className="border border-brand-border rounded-pw p-5 bg-white shadow-card space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={togglePlay}
                className="w-12 h-12 rounded-full bg-brand-purple text-white flex items-center justify-center hover:bg-brand-purpleHover shadow-soft-purple transition-all transform active:scale-95 flex-shrink-0"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </button>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Teacher Voice Ready</span>
                </div>
                <h4 className="font-heading font-bold text-sm text-brand-textPrimary truncate max-w-xs">
                  {selectedAudio.name}
                </h4>
                <p className="text-xs text-brand-textSecondary">
                  Duration: {formatTime(duration)} • Whisper Speech Recognition Enabled
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <PrimaryButton
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                icon={<RefreshCw className="w-3.5 h-3.5" />}
              >
                Replace
              </PrimaryButton>
              <button
                type="button"
                onClick={handleRemove}
                className="p-2 rounded-pw-sm text-brand-textSecondary hover:text-red-600 hover:bg-red-50 transition-colors"
                title="Remove audio"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Waveform Scrubber Simulation */}
          <div className="bg-brand-lavender/40 border border-purple-100 rounded-pw-sm p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono font-semibold text-brand-purple">
              <span>{formatTime(currentTime)}</span>
              <div className="flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5 text-brand-purple" />
                <span>Original Teacher Cadence</span>
              </div>
              <span>{formatTime(duration)}</span>
            </div>

            {/* Simulated Audio Wave bars */}
            <div className="h-8 flex items-center justify-between gap-1 px-1">
              {Array.from({ length: 40 }).map((_, i) => {
                const heightPercent = 20 + Math.sin(i * 0.4) * 35 + ((i % 5) * 10);
                const isPassed = (i / 40) <= (currentTime / duration);
                return (
                  <div
                    key={i}
                    onClick={() => setCurrentTime(Math.round((i / 40) * duration))}
                    className={`w-1 rounded-full cursor-pointer transition-all duration-150 ${
                      isPassed ? 'bg-brand-purple' : 'bg-purple-200 hover:bg-purple-300'
                    }`}
                    style={{ height: `${Math.min(100, Math.max(15, heightPercent))}%` }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Dropzone state */
        <div
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
              validateAndProcess(e.dataTransfer.files[0]);
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-pw p-8 text-center cursor-pointer transition-all duration-200 ${
            isDragging
              ? 'border-brand-purple bg-purple-50/50 scale-[1.01]'
              : 'border-brand-border bg-white hover:border-brand-purple/50 hover:bg-brand-lavender/30'
          }`}
        >
          {uploadProgress !== null ? (
            <div className="max-w-xs mx-auto space-y-3 py-4">
              <div className="flex justify-between text-xs font-semibold text-brand-purple">
                <span>Processing teacher voice stream...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full bg-brand-border h-2 rounded-full overflow-hidden">
                <div
                  className="bg-brand-purple h-full transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-yellow-50 text-brand-textPrimary flex items-center justify-center border border-yellow-200 shadow-xs">
                <Mic className="w-7 h-7 text-brand-purple" />
              </div>
              <div>
                <p className="font-heading font-bold text-sm text-brand-textPrimary">
                  Click to upload audio or drag & drop file
                </p>
                <p className="text-xs text-brand-textSecondary mt-1">
                  Supports MP3, WAV, MPEG, and M4A voice recordings
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-textSecondary bg-brand-bg px-3 py-1 rounded-full border border-brand-border">
                <Music className="w-3.5 h-3.5 text-brand-purple" />
                Clear teacher voice with minimal background noise yields best results
              </div>
            </div>
          )}
        </div>
      )}

      {errorMsg && (
        <p className="text-xs font-medium text-rose-600 bg-rose-50 p-2.5 rounded-pw-sm border border-rose-200">
          {errorMsg}
        </p>
      )}
    </div>
  );
};

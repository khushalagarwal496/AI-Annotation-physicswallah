import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UploadCloud,
  Mic,
  Settings,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Check,
  CheckCircle2,
  AlertCircle,
  Copy,
  RefreshCw,
  Hash,
  BookOpen,
  GraduationCap
} from 'lucide-react';
import { Navbar } from '../components/common/Navbar';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { SearchableSelect } from '../components/common/SearchableSelect';
import { TargetExamSelect, SPECIAL_EXAM_OPTIONS } from '../components/common/TargetExamSelect';
import { UploadDropzone } from '../components/create/UploadDropzone';
import { AudioUploader } from '../components/create/AudioUploader';
import { VoiceModeSelector } from '../components/create/VoiceModeSelector';
import { AIVoiceConfig } from '../components/create/AIVoiceConfig';
import { SettingsStep } from '../components/create/SettingsStep';
import { GenerationSummary } from '../components/create/GenerationSummary';
import { ProjectSettings, Project, VoiceMode, AIVoiceSettings } from '../types';
import { useProjects } from '../context/ProjectContext';

const SUBJECT_OPTIONS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Other'
];

const getSubjectCode = (subj: string): string => {
  switch (subj.trim().toLowerCase()) {
    case 'mathematics':
      return 'MATH';
    case 'physics':
      return 'PHY';
    case 'chemistry':
      return 'CHEM';
    case 'biology':
      return 'BIO';
    default:
      return 'GEN';
  }
};

const generateNextUniqueId = (subj: string, existingProjects: Project[]): string => {
  const code = getSubjectCode(subj);
  const existingUpperIds = new Set(existingProjects.map((p) => p.id.toUpperCase()));

  for (let i = 1; i <= 999; i++) {
    const candidate = `PW-${code}-${String(i).padStart(3, '0')}`;
    if (!existingUpperIds.has(candidate)) {
      return candidate;
    }
  }

  const year = new Date().getFullYear();
  let candidate = `VID-${year}-${String(Math.floor(Math.random() * 9000) + 1000)}`;
  while (existingUpperIds.has(candidate)) {
    candidate = `VID-${year}-${String(Math.floor(Math.random() * 9000) + 1000)}`;
  }
  return candidate;
};

export const CreateVideoPage: React.FC = () => {
  const navigate = useNavigate();
  const { projects, createProject } = useProjects();

  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State (preserved across steps 1-4)
  const [title, setTitle] = useState('Distance Between Two Points A(1, 2) and (4, 6)');
  const [subject, setSubject] = useState('Mathematics');
  const [customSubject, setCustomSubject] = useState('');
  const [targetExam, setTargetExam] = useState('JEE Main');
  const [customTargetExam, setCustomTargetExam] = useState('');

  // Voice Narration Mode State
  const [voiceMode, setVoiceMode] = useState<VoiceMode>('teacher');
  const [aiVoiceSettings, setAiVoiceSettings] = useState<AIVoiceSettings>({
    language: 'Hinglish',
    voice: 'Male',
    speed: 'Normal',
    style: 'Exam-focused'
  });

  // Video ID State
  const [videoId, setVideoId] = useState('');
  const [isIdManuallyEdited, setIsIdManuallyEdited] = useState(false);
  const [copiedVideoId, setCopiedVideoId] = useState(false);

  // Field Touched State for Validation
  const [touched, setTouched] = useState({
    title: false,
    videoId: false,
    subject: false,
    targetExam: false
  });

  // Media Inputs
  const [questionFile, setQuestionFile] = useState<File | null>(null);
  const [questionPreview, setQuestionPreview] = useState<string | undefined>();
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | undefined>();
  const [audioDuration, setAudioDuration] = useState<number>(28);

  // Settings State
  const [settings, setSettings] = useState<ProjectSettings>({
    format: '16:9',
    resolution: '1080p',
    handwritingColor: 'black',
    handwritingStyle: 'natural',
    annotationSpeed: 'normal'
  });

  // Generation Loading State
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStage, setGenerationStage] = useState('');
  const [generationPercent, setGenerationPercent] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Initialize Video ID on mount or when projects load
  useEffect(() => {
    if (!videoId && projects) {
      const generated = generateNextUniqueId(subject, projects);
      setVideoId(generated);
    }
  }, [projects]);

  // Handle Subject Change: update suggested ID only if teacher hasn't manually customized it
  const handleSubjectChange = (newSubject: string) => {
    setSubject(newSubject);
    setTouched((prev) => ({ ...prev, subject: true }));

    // Do NOT silently overwrite manually entered ID!
    if (!isIdManuallyEdited) {
      const nextId = generateNextUniqueId(newSubject, projects);
      setVideoId(nextId);
    }
  };

  // Explicit Regenerate Unique Video ID button handler
  const handleRegenerateId = () => {
    const freshId = generateNextUniqueId(subject, projects);
    setVideoId(freshId);
    setIsIdManuallyEdited(false);
    setTouched((prev) => ({ ...prev, videoId: true }));
  };

  // Copy Video ID to Clipboard
  const handleCopyId = async () => {
    if (!videoId.trim()) return;
    try {
      await navigator.clipboard.writeText(videoId.trim());
      setCopiedVideoId(true);
      setTimeout(() => setCopiedVideoId(false), 2000);
    } catch (err) {
      console.error('Failed to copy Video ID', err);
    }
  };

  // Effective values
  const effectiveSubject = subject === 'Other' ? customSubject.trim() : subject;
  const effectiveTargetExam =
    targetExam === SPECIAL_EXAM_OPTIONS.OTHER ? customTargetExam.trim() : targetExam;

  // Validation Rules
  const TITLE_MIN = 3;
  const TITLE_MAX = 120;
  const trimmedTitle = title.trim();
  const trimmedId = videoId.trim().toUpperCase();

  const isTitleValid = trimmedTitle.length >= TITLE_MIN && title.length <= TITLE_MAX;
  const isIdFormatValid = /^[A-Z0-9_-]{3,32}$/i.test(trimmedId);
  const isDuplicateId = projects.some((p) => p.id.toUpperCase() === trimmedId);
  const isIdValid = trimmedId.length >= 3 && isIdFormatValid && !isDuplicateId;
  const isSubjectValid = subject === 'Other' ? !!customSubject.trim() : !!subject;
  const isTargetExamValid =
    targetExam === SPECIAL_EXAM_OPTIONS.OTHER ? !!customTargetExam.trim() : !!targetExam;

  // Derived Error Messages
  const titleError =
    touched.title || errorMsg
      ? !trimmedTitle
        ? 'Video Title is required.'
        : trimmedTitle.length < TITLE_MIN
        ? `Title must be at least ${TITLE_MIN} characters.`
        : title.length > TITLE_MAX
        ? `Title cannot exceed ${TITLE_MAX} characters.`
        : undefined
      : undefined;

  const videoIdError =
    touched.videoId || errorMsg
      ? !trimmedId
        ? 'Video ID is required.'
        : !isIdFormatValid
        ? 'Video ID must be 3-32 characters (letters, numbers, hyphens, underscores).'
        : isDuplicateId
        ? `Video ID "${trimmedId}" is already taken. Please choose a unique ID or click Auto-Generate.`
        : undefined
      : undefined;

  const subjectError =
    touched.subject || errorMsg
      ? !subject
        ? 'Subject is required.'
        : subject === 'Other' && !customSubject.trim()
        ? 'Please specify custom subject.'
        : undefined
      : undefined;

  const targetExamError =
    touched.targetExam || errorMsg
      ? !targetExam
        ? 'Target Exam is required.'
        : targetExam === SPECIAL_EXAM_OPTIONS.OTHER && !customTargetExam.trim()
        ? 'Please specify custom exam name.'
        : undefined
      : undefined;

  const validateMetadata = (): boolean => {
    setTouched({
      title: true,
      videoId: true,
      subject: true,
      targetExam: true
    });

    if (!isTitleValid) {
      setErrorMsg('Please enter a valid Video Title (3-120 characters).');
      return false;
    }
    if (!isIdValid) {
      if (isDuplicateId) {
        setErrorMsg(`Video ID "${trimmedId}" already exists. Please choose a unique ID or click Auto-Generate.`);
      } else {
        setErrorMsg('Please enter a valid unique Video ID (e.g. PW-MATH-001 or VID-2026-0001).');
      }
      return false;
    }
    if (!isSubjectValid) {
      setErrorMsg('Please select or specify a Subject.');
      return false;
    }
    if (!isTargetExamValid) {
      setErrorMsg('Please select or specify a Target Exam.');
      return false;
    }
    return true;
  };

  const steps = [
    { number: 1, title: 'Upload Question', icon: UploadCloud, subtitle: 'Image or PDF' },
    {
      number: 2,
      title: voiceMode === 'ai' ? 'AI Voice Config' : 'Add Audio',
      icon: voiceMode === 'ai' ? Sparkles : Mic,
      subtitle: voiceMode === 'ai' ? 'Narration Settings' : 'Teacher Voice'
    },
    { number: 3, title: 'Settings', icon: Settings, subtitle: 'Ink & Canvas' },
    { number: 4, title: 'Generate', icon: Sparkles, subtitle: 'AI Whiteboard' }
  ];

  const handleNext = () => {
    setErrorMsg(null);

    // Validate metadata fields
    if (!validateMetadata()) {
      return;
    }

    if (currentStep === 1 && !questionFile) {
      setErrorMsg('Please upload a question image/PDF or pick a demo question to continue.');
      return;
    }
    if (currentStep === 2 && voiceMode === 'teacher' && !audioFile) {
      setErrorMsg('Please upload a teacher voice recording or select demo audio to continue.');
      return;
    }
    setCurrentStep((prev) => Math.min(4, prev + 1));
  };

  const handleBack = () => {
    setErrorMsg(null);
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleGenerate = async () => {
    if (!validateMetadata()) {
      return;
    }

    if (voiceMode === 'teacher' && (!questionFile || !audioFile)) {
      setErrorMsg('Both question image and teacher audio narration are required in Teacher Voice Mode.');
      return;
    }
    if (voiceMode === 'ai' && !questionFile) {
      setErrorMsg('Question image is required.');
      return;
    }

    try {
      setIsGenerating(true);
      setErrorMsg(null);

      const newProject = await createProject(
        {
          id: trimmedId,
          title: trimmedTitle,
          subject: effectiveSubject,
          targetExam: effectiveTargetExam,
          voiceMode,
          aiVoiceSettings: voiceMode === 'ai' ? aiVoiceSettings : undefined,
          questionFile,
          questionFileUrl: questionPreview,
          audioFile: voiceMode === 'teacher' ? audioFile : null,
          audioFileUrl: voiceMode === 'teacher' ? audioUrl : undefined,
          audioDuration: voiceMode === 'teacher' ? audioDuration : 35,
          settings
        },
        (stage, percent) => {
          setGenerationStage(stage);
          setGenerationPercent(percent);
        }
      );

      // Navigate directly to the newly generated video editor
      setTimeout(() => {
        navigate(`/editor/${newProject.id}`);
      }, 500);
    } catch (err: any) {
      setErrorMsg('Generation failed. Please try again.');
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />

      <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 flex-1 space-y-8">
        {/* Page Title */}
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-brand-purple uppercase tracking-wider bg-brand-lavender px-3 py-1 rounded-full">
            Video Creation Studio
          </span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-brand-textPrimary">
            Create AI Teaching Video
          </h1>
          <p className="text-xs sm:text-sm text-brand-textSecondary max-w-xl mx-auto">
            Step-by-step workflow: Upload question, add teacher voice, choose your pen style, and let the AI generate synchronized handwriting.
          </p>
        </div>

        {/* Step Progress Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-pw border border-brand-border shadow-card">
          <div className="grid grid-cols-4 gap-2 sm:gap-4 relative">
            {steps.map((step) => {
              const Icon = step.icon;
              const isCompleted = currentStep > step.number;
              const isCurrent = currentStep === step.number;

              return (
                <div
                  key={step.number}
                  onClick={() => {
                    if (currentStep > step.number) setCurrentStep(step.number);
                  }}
                  className={`flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-3 cursor-pointer transition-all ${
                    isCurrent
                      ? 'text-brand-purple'
                      : isCompleted
                      ? 'text-emerald-700'
                      : 'text-brand-textSecondary'
                  }`}
                >
                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all shadow-xs ${
                      isCurrent
                        ? 'bg-brand-purple text-white ring-4 ring-purple-100 shadow-soft-purple'
                        : isCompleted
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-brand-bg border border-brand-border text-brand-textSecondary'
                    }`}
                  >
                    {isCompleted ? <Check className="w-5 h-5 stroke-[2.5]" /> : <Icon className="w-4 h-4 sm:w-5 sm:h-5" />}
                  </div>

                  <div className="text-center sm:text-left min-w-0">
                    <p className="text-xs font-heading font-bold truncate">
                      {step.title}
                    </p>
                    <p className="text-[10px] text-brand-textSecondary hidden sm:block">
                      {step.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-pw border border-brand-border shadow-card p-6 sm:p-8 space-y-6">
          {/* Metadata Section: Video Title, Video ID, Subject, Target Class */}
          <div className="pb-6 border-b border-brand-border space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Left Column: 1. Video Title & 2. Video ID directly below */}
              <div className="space-y-4">
                {/* 1. Video Title */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-brand-textPrimary">
                      Video Title / Problem Statement <span className="text-rose-500">*</span>
                    </label>
                    <span
                      className={`text-[11px] font-mono ${
                        title.length > TITLE_MAX
                          ? 'text-rose-600 font-bold'
                          : title.length >= TITLE_MIN
                          ? 'text-emerald-600'
                          : 'text-slate-400'
                      }`}
                    >
                      {title.length}/{TITLE_MAX}
                    </span>
                  </div>
                  <input
                    type="text"
                    value={title}
                    maxLength={TITLE_MAX}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      setTouched((prev) => ({ ...prev, title: true }));
                    }}
                    onBlur={() => setTouched((prev) => ({ ...prev, title: true }))}
                    placeholder="e.g. JEE Kinematics - Projectile Motion Problem 1"
                    className={`w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border transition-colors focus:outline-none ${
                      titleError
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-400'
                        : 'border-brand-border focus:border-brand-purple focus:ring-1 focus:ring-brand-purple'
                    }`}
                  />
                  {titleError ? (
                    <p className="text-[11px] text-rose-600 font-medium mt-1">{titleError}</p>
                  ) : (
                    <p className="text-[11px] text-brand-textSecondary mt-1">
                      Descriptive title shown to students on whiteboards and search.
                    </p>
                  )}
                </div>

                {/* 2. Video ID (Separate field below Video Title) */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-brand-textPrimary flex items-center gap-1.5">
                      <Hash className="w-3.5 h-3.5 text-brand-purple" />
                      <span>Video ID</span>
                      <span className="text-rose-500">*</span>
                    </label>

                    <div className="flex items-center gap-2">
                      {/* Copy Button */}
                      <button
                        type="button"
                        onClick={handleCopyId}
                        disabled={!trimmedId}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-purple hover:text-brand-purple/80 hover:bg-brand-lavender px-2 py-0.5 rounded transition-colors"
                        title="Copy Video ID"
                      >
                        {copiedVideoId ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-600 font-bold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy ID</span>
                          </>
                        )}
                      </button>

                      {/* Auto-Generate Button */}
                      <button
                        type="button"
                        onClick={handleRegenerateId}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-brand-purple hover:bg-slate-100 px-2 py-0.5 rounded transition-colors"
                        title="Generate a fresh unique Video ID"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Auto-Generate</span>
                      </button>
                    </div>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      value={videoId}
                      onChange={(e) => {
                        setVideoId(e.target.value.toUpperCase());
                        setIsIdManuallyEdited(true); // User manually customized ID
                        setTouched((prev) => ({ ...prev, videoId: true }));
                      }}
                      onBlur={() => setTouched((prev) => ({ ...prev, videoId: true }))}
                      placeholder="e.g. PW-MATH-001 or VID-2026-0001"
                      className={`w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border font-mono tracking-wide uppercase transition-colors focus:outline-none ${
                        videoIdError
                          ? 'border-rose-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-400 bg-rose-50/20'
                          : isIdValid
                          ? 'border-emerald-300 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-400'
                          : 'border-brand-border focus:border-brand-purple focus:ring-1 focus:ring-brand-purple'
                      }`}
                    />
                  </div>

                  {videoIdError ? (
                    <p className="text-[11px] text-rose-600 font-medium mt-1">{videoIdError}</p>
                  ) : isIdValid ? (
                    <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-medium mt-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Unique ID verified ({isIdManuallyEdited ? 'Custom' : 'Auto-generated'})</span>
                    </div>
                  ) : (
                    <p className="text-[11px] text-brand-textSecondary mt-1">
                      Format: PW-MATH-001 or VID-2026-0001 (must be unique).
                    </p>
                  )}
                </div>
              </div>

              {/* Right Column: 3. Subject & 4. Target Exam */}
              <div className="space-y-4">
                {/* 3. Subject Searchable Dropdown */}
                <SearchableSelect
                  label="Subject"
                  required
                  options={SUBJECT_OPTIONS}
                  value={subject}
                  onChange={handleSubjectChange}
                  placeholder="Select subject..."
                  allowOther
                  otherValue={customSubject}
                  onOtherChange={(val) => {
                    setCustomSubject(val);
                    setTouched((prev) => ({ ...prev, subject: true }));
                  }}
                  otherPlaceholder="Specify subject (e.g., Computer Science)..."
                  error={subjectError}
                  helperText="Choose the educational discipline for accurate AI notation style."
                />

                {/* 4. Target Exam Categorized Dropdown */}
                <TargetExamSelect
                  label="Target Exam"
                  required
                  value={targetExam}
                  onChange={(val) => {
                    setTargetExam(val);
                    setTouched((prev) => ({ ...prev, targetExam: true }));
                  }}
                  customExamValue={customTargetExam}
                  onCustomExamChange={(val) => {
                    setCustomTargetExam(val);
                    setTouched((prev) => ({ ...prev, targetExam: true }));
                  }}
                  error={targetExamError}
                  helperText="Competitive entrance exam or curriculum."
                />
              </div>
            </div>

            {/* Voice Narration Mode Selector */}
            <div className="pt-4 mt-2 border-t border-brand-border">
              <VoiceModeSelector
                value={voiceMode}
                onChange={(mode) => {
                  setVoiceMode(mode);
                  setErrorMsg(null);
                }}
              />
            </div>
          </div>

          {/* Active Step Content (Preserves all input states when switching steps) */}
          <div className="py-2">
            {currentStep === 1 && (
              <UploadDropzone
                selectedFile={questionFile}
                previewUrl={questionPreview}
                onFileSelect={(file, url) => {
                  setQuestionFile(file);
                  setQuestionPreview(url);
                }}
              />
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                {/* Voice Mode Quick Toggle Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-pw bg-white border border-brand-border gap-2 shadow-xs">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-brand-textPrimary">Current Voice Mode:</span>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        voiceMode === 'teacher'
                          ? 'bg-purple-100 text-brand-purple border border-purple-200'
                          : 'bg-amber-100 text-amber-900 border border-amber-300'
                      }`}
                    >
                      {voiceMode === 'teacher' ? '🎙️ Teacher Voice Mode (Original Narration)' : '✨ AI Voice Mode (Coming Soon)'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setVoiceMode(voiceMode === 'teacher' ? 'ai' : 'teacher');
                      setErrorMsg(null);
                    }}
                    className="text-xs font-bold text-brand-purple hover:underline self-start sm:self-auto inline-flex items-center gap-1"
                  >
                    <span>Switch to {voiceMode === 'teacher' ? 'AI Voice Mode' : 'Teacher Voice Mode'}</span> →
                  </button>
                </div>

                {voiceMode === 'teacher' ? (
                  <AudioUploader
                    selectedAudio={audioFile}
                    audioUrl={audioUrl}
                    duration={audioDuration}
                    onAudioSelect={(file, url, dur) => {
                      setAudioFile(file);
                      setAudioUrl(url);
                      if (dur) setAudioDuration(dur);
                    }}
                  />
                ) : (
                  <AIVoiceConfig
                    settings={aiVoiceSettings}
                    onChange={(updated) => setAiVoiceSettings((prev) => ({ ...prev, ...updated }))}
                    onSwitchToTeacherVoice={() => setVoiceMode('teacher')}
                    subject={effectiveSubject}
                    targetExam={effectiveTargetExam}
                  />
                )}
              </div>
            )}

            {currentStep === 3 && (
              <SettingsStep
                settings={settings}
                onChange={(updated) => setSettings((prev) => ({ ...prev, ...updated }))}
              />
            )}

            {currentStep === 4 && (
              <GenerationSummary
                questionFile={questionFile}
                questionPreview={questionPreview}
                audioFile={voiceMode === 'teacher' ? audioFile : null}
                audioDuration={voiceMode === 'teacher' ? audioDuration : 35}
                settings={settings}
                title={trimmedTitle}
                subject={effectiveSubject}
                targetExam={effectiveTargetExam}
                videoId={trimmedId}
                voiceMode={voiceMode}
                aiVoiceSettings={aiVoiceSettings}
                onSwitchToTeacherVoice={() => setVoiceMode('teacher')}
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
                generationStage={generationStage}
                generationPercent={generationPercent}
              />
            )}
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="flex items-center gap-2 p-3 rounded-pw-sm bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-6 border-t border-brand-border">
            <PrimaryButton
              variant="outline"
              size="md"
              onClick={handleBack}
              disabled={currentStep === 1 || isGenerating}
              icon={<ChevronLeft className="w-4 h-4" />}
            >
              Back
            </PrimaryButton>

            {currentStep < 4 ? (
              <PrimaryButton
                variant="primary"
                size="md"
                onClick={handleNext}
                icon={<ChevronRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Continue to Step {currentStep + 1}
              </PrimaryButton>
            ) : (
              <span className="text-xs text-brand-textSecondary font-medium">
                Click "Generate Teaching Video" above to synthesize
              </span>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

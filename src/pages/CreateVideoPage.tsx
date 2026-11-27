import React, { useState } from 'react';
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
  AlertCircle
} from 'lucide-react';
import { Navbar } from '../components/common/Navbar';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { UploadDropzone } from '../components/create/UploadDropzone';
import { AudioUploader } from '../components/create/AudioUploader';
import { SettingsStep } from '../components/create/SettingsStep';
import { GenerationSummary } from '../components/create/GenerationSummary';
import { ProjectSettings } from '../types';
import { useProjects } from '../context/ProjectContext';

export const CreateVideoPage: React.FC = () => {
  const navigate = useNavigate();
  const { createProject } = useProjects();

  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const [title, setTitle] = useState('Distance Between Two Points A(1, 2) and (4, 6)');
  const [subject, setSubject] = useState('Mathematics • Coordinate Geometry (Class 10)');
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

  const steps = [
    { number: 1, title: 'Upload Question', icon: UploadCloud, subtitle: 'Image or PDF' },
    { number: 2, title: 'Add Audio', icon: Mic, subtitle: 'Teacher Voice' },
    { number: 3, title: 'Settings', icon: Settings, subtitle: 'Ink & Canvas' },
    { number: 4, title: 'Generate', icon: Sparkles, subtitle: 'AI Whiteboard' }
  ];

  const handleNext = () => {
    setErrorMsg(null);
    if (currentStep === 1 && !questionFile) {
      setErrorMsg('Please upload a question image/PDF or pick a demo question to continue.');
      return;
    }
    if (currentStep === 2 && !audioFile) {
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
    if (!questionFile || !audioFile) {
      setErrorMsg('Both question image and teacher audio narration are required.');
      return;
    }

    try {
      setIsGenerating(true);
      setErrorMsg(null);

      const newProject = await createProject(
        {
          title,
          subject,
          questionFile,
          questionFileUrl: questionPreview,
          audioFile,
          audioFileUrl: audioUrl,
          audioDuration,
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
            {steps.map((step, idx) => {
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
          {/* Metadata Inputs (Title & Subject) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 border-b border-brand-border">
            <div>
              <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                Video Title / Problem Statement
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. JEE Kinematics - Projectile Motion Problem 1"
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:ring-1 focus:ring-brand-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-textPrimary mb-1">
                Subject & Target Class
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Physics • Class 11 JEE / NEET"
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border border-brand-border focus:border-brand-purple focus:ring-1 focus:ring-brand-purple focus:outline-none"
              />
            </div>
          </div>

          {/* Active Step Content */}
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
                audioFile={audioFile}
                audioDuration={audioDuration}
                settings={settings}
                title={title}
                subject={subject}
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
                generationStage={generationStage}
                generationPercent={generationPercent}
              />
            )}
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="flex items-center gap-2 p-3 rounded-pw-sm bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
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

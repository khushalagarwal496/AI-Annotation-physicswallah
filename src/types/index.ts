export type ProjectStatus = 'completed' | 'processing' | 'failed' | 'draft';

export type HandwritingColor = 'black' | 'blue' | 'red';
export type HandwritingStyle = 'natural' | 'cursive' | 'neat';
export type AnnotationSpeed = 'auto' | 'normal' | 'fast';
export type VideoResolution = '720p' | '1080p';
export type VideoFormat = '16:9' | '4:3' | '9:16';

export type VoiceMode = 'teacher' | 'ai';
export type AIVoiceLanguage = 'Hindi' | 'English' | 'Hinglish';
export type AIVoiceGender = 'Male' | 'Female';
export type AIVoiceSpeed = 'Slow' | 'Normal' | 'Fast';
export type AIVoiceStyle = 'Simple' | 'Detailed' | 'Exam-focused';

export interface AIVoiceSettings {
  language: AIVoiceLanguage;
  voice: AIVoiceGender;
  speed: AIVoiceSpeed;
  style: AIVoiceStyle;
}

export interface HandwritingStroke {
  id: string;
  points: [number, number][];
  d: string;
  startTime: number;
  endTime: number;
  duration: number;
  color: string;
  strokeWidth: number;
  length: number;
  tag?: string;
}

export interface AnnotationStep {
  id: string;
  timestamp: number; // in seconds
  duration: number; // display animation duration
  title: string;
  mathFormula?: string;
  stepDescription: string;
  type: 'step' | 'formula' | 'highlight' | 'diagram' | 'answer';
  position: {
    x: number; // percentage 0-100
    y: number; // percentage 0-100
  };
  highlightBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  color?: string;
}

export interface ProjectSettings {
  format: VideoFormat;
  resolution: VideoResolution;
  handwritingColor: HandwritingColor;
  handwritingStyle: HandwritingStyle;
  annotationSpeed: AnnotationSpeed;
}

export interface Project {
  id: string;
  title: string;
  subject: string;
  targetClass?: string;
  targetExam?: string;
  voiceMode?: VoiceMode;
  aiVoiceSettings?: AIVoiceSettings;
  createdAt: string;
  updatedAt: string;
  status: ProjectStatus;
  duration: number; // total duration in seconds
  thumbnail: string;
  questionImageUrl: string;
  questionFileName: string;
  questionFilePreview?: string;
  audioUrl?: string;
  audioFileName?: string;
  audioDuration?: number;
  settings: ProjectSettings;
  annotations: AnnotationStep[];
  strokes?: HandwritingStroke[];
  videoUrl?: string;
  progressPercent?: number;
  currentProcessingStage?: string;
}

export interface CreateProjectPayload {
  id?: string;
  title: string;
  subject: string;
  targetClass?: string;
  targetExam?: string;
  voiceMode?: VoiceMode;
  aiVoiceSettings?: AIVoiceSettings;
  questionFile: File | null;
  questionFileUrl?: string;
  audioFile: File | null;
  audioFileUrl?: string;
  audioDuration?: number;
  settings: ProjectSettings;
}

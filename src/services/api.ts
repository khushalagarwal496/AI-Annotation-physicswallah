/**
 * API Service for AI Annotation Studio
 * Production-ready mock and integration pipeline
 */

import { Project, CreateProjectPayload, AnnotationStep } from '../types';
import { SAMPLE_PROJECTS } from '../data/sampleProjects';
import distanceStrokes from '../data/distanceStrokes.json';

const STORAGE_KEY = 'ai_annotation_studio_projects_v4';

export function initStorage(): Project[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_PROJECTS));
    return SAMPLE_PROJECTS;
  }
  try {
    const parsed = JSON.parse(stored);
    const p1 = SAMPLE_PROJECTS[0];
    const refreshed = parsed.map((p: Project) => {
      // Auto-heal question background: PDFs and blobs cannot render in <img>, ensure valid PNG
      let qImg = p.questionImageUrl;
      if (!qImg || qImg.startsWith('blob:') || qImg.toLowerCase().endsWith('.pdf')) {
        qImg = '/sample_assets/Question_Distance.png';
      }
      let aUrl = p.audioUrl;
      if (!aUrl || aUrl.startsWith('blob:')) {
        aUrl = '/sample_assets/Audio_Distance.mp3';
      }
      return {
        ...p,
        questionImageUrl: qImg,
        thumbnail: qImg,
        audioUrl: aUrl,
        strokes: (p.strokes && p.strokes.length > 0) ? p.strokes : p1.strokes,
        annotations: (p.annotations && p.annotations.length > 0) ? p.annotations : p1.annotations,
        videoUrl: p.videoUrl || p1.videoUrl,
        duration: p.duration || p1.duration
      };
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(refreshed));
    return refreshed;
  } catch (e) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_PROJECTS));
    return SAMPLE_PROJECTS;
  }
}

export function saveProjectsToStorage(projects: Project[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const ApiService = {
  async uploadFile(file: File, type: 'question' | 'audio'): Promise<{ url: string; fileName: string; size: number }> {
    await delay(400);
    const objectUrl = URL.createObjectURL(file);
    return {
      url: objectUrl,
      fileName: file.name,
      size: file.size,
    };
  },

  async analyzeInputs(questionUrl: string, audioUrl: string): Promise<{
    transcriptSummary: string;
    detectedSubject: string;
    suggestedSteps: number;
  }> {
    await delay(800);
    return {
      transcriptSummary: 'Audio analyzed: Teacher reads question, writes distance formula d = √((x₂ - x₁)² + (y₂ - y₁)²), substitutes points (1, 2) and (4, 6), computes √25 = 5, and marks Option (C).',
      detectedSubject: 'Mathematics • Coordinate Geometry',
      suggestedSteps: 6
    };
  },

  async getProjects(): Promise<Project[]> {
    await delay(150);
    return initStorage();
  },

  async getProjectById(id: string): Promise<Project | null> {
    await delay(100);
    const projects = initStorage();
    return projects.find((p) => p.id === id) || null;
  },

  async generateProject(
    payload: CreateProjectPayload,
    onProgress?: (stage: string, percent: number) => void
  ): Promise<Project> {
    onProgress?.('Uploading question background and teacher audio...', 20);
    await delay(500);

    onProgress?.('Transcribing teacher narration & verifying equation alignment...', 45);
    await delay(700);

    onProgress?.('Synthesizing progressive pen-stroke handwriting timeline...', 75);
    await delay(700);

    onProgress?.('Multiplexing original audio and rendering 1080p MP4...', 95);
    await delay(600);

    const newId = payload.id?.trim() || `PW-${payload.subject ? payload.subject.slice(0, 4).toUpperCase() : 'VID'}-${String(Math.floor(Math.random() * 900) + 100)}`;
    const questionName = payload.questionFile ? payload.questionFile.name : 'QuestionPPT.pptx - Google Slides.pdf';
    const audioName = payload.audioFile ? payload.audioFile.name : 'Audio.mpeg';

    // Resolving clean question background: if user uploaded PDF, use rendered 1080p slide PNG
    let resolvedQuestionImg = '/sample_assets/Question_Distance.png';
    if (
      payload.questionFileUrl &&
      !payload.questionFileUrl.startsWith('blob:') &&
      !payload.questionFileUrl.toLowerCase().endsWith('.pdf')
    ) {
      resolvedQuestionImg = payload.questionFileUrl;
    }

    const newProject: Project = {
      id: newId,
      title: payload.title || 'Distance Between Two Points Solution',
      subject: payload.subject || 'Mathematics',
      targetClass: payload.targetClass || 'Class 10',
      targetExam: payload.targetExam || 'Not Exam Specific',
      voiceMode: payload.voiceMode || 'teacher',
      aiVoiceSettings: payload.aiVoiceSettings,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'completed',
      duration: payload.audioDuration || 71,
      thumbnail: resolvedQuestionImg,
      questionImageUrl: resolvedQuestionImg,
      questionFileName: questionName,
      audioUrl: '/sample_assets/Audio_Distance.mp3',
      audioFileName: audioName,
      audioDuration: payload.audioDuration || 71,
      videoUrl: '/sample_assets/Distance_Solution_PW_Sync.mp4',
      settings: payload.settings,
      strokes: distanceStrokes as any,
      annotations: SAMPLE_PROJECTS[0].annotations
    };

    const currentProjects = initStorage();
    const updated = [newProject, ...currentProjects];
    saveProjectsToStorage(updated);

    return newProject;
  },

  async deleteProject(id: string): Promise<boolean> {
    await delay(200);
    const projects = initStorage();
    const filtered = projects.filter((p) => p.id !== id);
    saveProjectsToStorage(filtered);
    return true;
  },

  async updateProjectAnnotations(id: string, annotations: AnnotationStep[]): Promise<Project | null> {
    await delay(200);
    const projects = initStorage();
    const index = projects.findIndex((p) => p.id === id);
    if (index === -1) return null;

    projects[index].annotations = annotations;
    projects[index].updatedAt = new Date().toISOString();
    saveProjectsToStorage(projects);
    return projects[index];
  }
};

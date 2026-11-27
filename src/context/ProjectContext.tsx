import React, { createContext, useContext, useState, useEffect } from 'react';
import { Project, CreateProjectPayload, AnnotationStep } from '../types';
import { ApiService, initStorage } from '../services/api';

interface ProjectContextType {
  projects: Project[];
  loading: boolean;
  activeProject: Project | null;
  setActiveProject: (project: Project | null) => void;
  loadProject: (id: string) => Promise<Project | null>;
  createProject: (
    payload: CreateProjectPayload,
    onProgress?: (stage: string, percent: number) => void
  ) => Promise<Project>;
  deleteProject: (id: string) => Promise<void>;
  updateAnnotations: (id: string, annotations: AnnotationStep[]) => Promise<void>;
  refreshProjects: () => Promise<void>;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const refreshProjects = async () => {
    try {
      const list = await ApiService.getProjects();
      setProjects(list);
    } catch (e) {
      console.error('Failed to load projects', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const list = initStorage();
    setProjects(list);
    setLoading(false);
  }, []);

  const loadProject = async (id: string): Promise<Project | null> => {
    const found = await ApiService.getProjectById(id);
    if (found) {
      setActiveProject(found);
    }
    return found;
  };

  const createProject = async (
    payload: CreateProjectPayload,
    onProgress?: (stage: string, percent: number) => void
  ): Promise<Project> => {
    const created = await ApiService.generateProject(payload, onProgress);
    await refreshProjects();
    setActiveProject(created);
    return created;
  };

  const deleteProject = async (id: string): Promise<void> => {
    await ApiService.deleteProject(id);
    await refreshProjects();
    if (activeProject?.id === id) {
      setActiveProject(null);
    }
  };

  const updateAnnotations = async (id: string, annotations: AnnotationStep[]): Promise<void> => {
    const updated = await ApiService.updateProjectAnnotations(id, annotations);
    if (updated) {
      setActiveProject(updated);
      await refreshProjects();
    }
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        loading,
        activeProject,
        setActiveProject,
        loadProject,
        createProject,
        deleteProject,
        updateAnnotations,
        refreshProjects
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
};

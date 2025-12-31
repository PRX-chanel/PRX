
import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import type { Project, CollaborationRequest } from '../types';
import { RequestStatus } from '../types';

interface DataContextType {
  projects: Project[];
  requests: CollaborationRequest[];
  addProject: (project: Omit<Project, 'id' | 'date'>) => void;
  updateProject: (id: string, projectData: Omit<Project, 'id' | 'date'>) => void;
  deleteProject: (id: string) => void;
  getProjectById: (id: string) => Project | undefined;
  addRequest: (request: Omit<CollaborationRequest, 'id' | 'date' | 'status'>) => void;
  updateRequestStatus: (id: string, status: RequestStatus) => void;
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const ADMIN_PASSWORD = "prx_admin_2024"; // Simple hardcoded password

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [requests, setRequests] = useState<CollaborationRequest[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    try {
        const storedProjects = localStorage.getItem('projects');
        if (storedProjects) setProjects(JSON.parse(storedProjects));

        const storedRequests = localStorage.getItem('requests');
        if (storedRequests) setRequests(JSON.parse(storedRequests));

        const storedAuth = sessionStorage.getItem('isAdminAuthenticated');
        if (storedAuth === 'true') setIsAuthenticated(true);
    } catch (error) {
        console.error("Failed to parse data from localStorage", error);
        localStorage.removeItem('projects');
        localStorage.removeItem('requests');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('requests', JSON.stringify(requests));
  }, [requests]);

  const addProject = (projectData: Omit<Project, 'id' | 'date'>) => {
    const newProject: Project = {
      ...projectData,
      id: new Date().toISOString(),
      date: new Date().toISOString(),
    };
    setProjects(prev => [newProject, ...prev]);
  };

  const updateProject = (id: string, projectData: Omit<Project, 'id' | 'date'>) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...projectData } : p));
  }

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };
  
  const getProjectById = (id: string) => {
    return projects.find(p => p.id === id);
  }

  const addRequest = (requestData: Omit<CollaborationRequest, 'id' | 'date' | 'status'>) => {
    const newRequest: CollaborationRequest = {
      ...requestData,
      id: new Date().toISOString(),
      date: new Date().toISOString(),
      status: RequestStatus.PENDING,
    };
    setRequests(prev => [newRequest, ...prev]);
  };

  const updateRequestStatus = (id: string, status: RequestStatus) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  const login = (password: string): boolean => {
    if (password === ADMIN_PASSWORD) {
        setIsAuthenticated(true);
        sessionStorage.setItem('isAdminAuthenticated', 'true');
        return true;
    }
    return false;
  }

  const logout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('isAdminAuthenticated');
  }

  return (
    <DataContext.Provider value={{ projects, requests, addProject, updateProject, deleteProject, getProjectById, addRequest, updateRequestStatus, isAuthenticated, login, logout }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
   
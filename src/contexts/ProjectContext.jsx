import React, { createContext, useContext, useState } from 'react';

const ProjectContext = createContext();

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Mobile Banking App',
      description: 'Next-gen mobile banking experience',
      designs: [
        { id: 1, name: 'Login Screen', status: 'analyzed', aiScore: 8.5, compliance: 'passed' },
        { id: 2, name: 'Dashboard', status: 'pending', aiScore: null, compliance: 'pending' },
        { id: 3, name: 'Transfer Flow', status: 'analyzed', aiScore: 7.2, compliance: 'warning' }
      ],
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-20')
    },
    {
      id: 2,
      name: 'E-commerce Platform',
      description: 'Modern shopping experience',
      designs: [
        { id: 4, name: 'Product Grid', status: 'analyzed', aiScore: 9.1, compliance: 'passed' },
        { id: 5, name: 'Checkout Flow', status: 'analyzing', aiScore: null, compliance: 'pending' }
      ],
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-18')
    }
  ]);

  const [selectedDesign, setSelectedDesign] = useState(null);
  const [auditResults, setAuditResults] = useState({});

  const addProject = (project) => {
    const newProject = {
      ...project,
      id: Date.now(),
      designs: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setProjects([...projects, newProject]);
    return newProject;
  };

  const updateProject = (projectId, updates) => {
    setProjects(projects.map(p => 
      p.id === projectId ? { ...p, ...updates, updatedAt: new Date() } : p
    ));
  };

  const addDesign = (projectId, design) => {
    const newDesign = {
      ...design,
      id: Date.now(),
      status: 'pending',
      aiScore: null,
      compliance: 'pending'
    };
    
    updateProject(projectId, {
      designs: [...projects.find(p => p.id === projectId).designs, newDesign]
    });
    
    return newDesign;
  };

  const runAIAnalysis = async (designId) => {
    // Simulate AI analysis
    const design = projects.flatMap(p => p.designs).find(d => d.id === designId);
    if (!design) return;

    // Update status to analyzing
    setProjects(projects.map(p => ({
      ...p,
      designs: p.designs.map(d => 
        d.id === designId ? { ...d, status: 'analyzing' } : d
      )
    })));

    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 3000));

    const mockResults = {
      score: Math.random() * 3 + 7, // 7-10 range
      suggestions: [
        'Increase button contrast ratio for better accessibility',
        'Add loading states for async operations',
        'Consider reducing cognitive load in navigation',
        'Optimize touch targets for mobile interaction'
      ],
      compliance: Math.random() > 0.3 ? 'passed' : 'warning',
      accessibility: Math.random() > 0.2 ? 'passed' : 'warning'
    };

    setAuditResults(prev => ({
      ...prev,
      [designId]: mockResults
    }));

    // Update design with results
    setProjects(projects.map(p => ({
      ...p,
      designs: p.designs.map(d => 
        d.id === designId ? { 
          ...d, 
          status: 'analyzed',
          aiScore: mockResults.score,
          compliance: mockResults.compliance
        } : d
      )
    })));
  };

  return (
    <ProjectContext.Provider value={{
      projects,
      selectedDesign,
      auditResults,
      setSelectedDesign,
      addProject,
      updateProject,
      addDesign,
      runAIAnalysis
    }}>
      {children}
    </ProjectContext.Provider>
  );
};
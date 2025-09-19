import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ProjectView from './components/ProjectView';
import MarketplaceView from './components/MarketplaceView';
import { ProjectProvider } from './contexts/ProjectContext';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedProject, setSelectedProject] = useState(null);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onProjectSelect={(project) => {
          setSelectedProject(project);
          setCurrentView('project');
        }} />;
      case 'project':
        return <ProjectView project={selectedProject} onBack={() => setCurrentView('dashboard')} />;
      case 'marketplace':
        return <MarketplaceView />;
      default:
        return <Dashboard onProjectSelect={(project) => {
          setSelectedProject(project);
          setCurrentView('project');
        }} />;
    }
  };

  return (
    <ProjectProvider>
      <div className="min-h-screen gradient-mesh">
        <div className="flex">
          <Sidebar currentView={currentView} onViewChange={setCurrentView} />
          <main className="flex-1 ml-0 lg:ml-64">
            {renderView()}
          </main>
        </div>
      </div>
    </ProjectProvider>
  );
}

export default App;
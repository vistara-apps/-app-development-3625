import React, { useState } from 'react';
import { ArrowLeft, Upload, Eye, Code, Shield, Zap, Plus } from 'lucide-react';
import DesignItem from './DesignItem';
import AIReviewModal from './AIReviewModal';
import ARViewer from './ARViewer';
import CodeExportModal from './CodeExportModal';
import UploadDesignModal from './UploadDesignModal';
import { useProject } from '../contexts/ProjectContext';

const ProjectView = ({ project, onBack }) => {
  const [selectedDesign, setSelectedDesign] = useState(null);
  const [showAIReview, setShowAIReview] = useState(false);
  const [showARViewer, setShowARViewer] = useState(false);
  const [showCodeExport, setShowCodeExport] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const { projects, runAIAnalysis, auditResults } = useProject();

  // Get updated project data
  const currentProject = projects.find(p => p.id === project.id) || project;

  const handleAIAnalysis = async (design) => {
    setSelectedDesign(design);
    await runAIAnalysis(design.id);
    setShowAIReview(true);
  };

  const handleARPreview = (design) => {
    setSelectedDesign(design);
    setShowARViewer(true);
  };

  const handleCodeExport = (design) => {
    setSelectedDesign(design);
    setShowCodeExport(true);
  };

  const getStatusStats = () => {
    const total = currentProject.designs.length;
    const analyzed = currentProject.designs.filter(d => d.status === 'analyzed').length;
    const analyzing = currentProject.designs.filter(d => d.status === 'analyzing').length;
    
    return { total, analyzed, analyzing, pending: total - analyzed - analyzing };
  };

  const stats = getStatusStats();

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div className="flex items-center space-x-4 mb-4 lg:mb-0">
            <button
              onClick={onBack}
              className="p-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 hover:bg-white/20 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">
                {currentProject.name}
              </h1>
              <p className="text-white/70">{currentProject.description}</p>
            </div>
          </div>
          
          <button
            onClick={() => setShowUpload(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200"
          >
            <Upload size={16} />
            <span>Upload Design</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="text-2xl font-bold text-white">{stats.total}</div>
            <div className="text-white/70 text-sm">Total Designs</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="text-2xl font-bold text-green-400">{stats.analyzed}</div>
            <div className="text-white/70 text-sm">Analyzed</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="text-2xl font-bold text-yellow-400">{stats.analyzing}</div>
            <div className="text-white/70 text-sm">Analyzing</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
            <div className="text-2xl font-bold text-gray-400">{stats.pending}</div>
            <div className="text-white/70 text-sm">Pending</div>
          </div>
        </div>

        {/* Designs */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 overflow-hidden">
          <div className="p-6 border-b border-white/20">
            <h2 className="text-xl font-bold text-white">Designs</h2>
          </div>
          
          <div className="p-6">
            {currentProject.designs.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-white/50 text-lg mb-4">No designs uploaded yet</div>
                <button
                  onClick={() => setShowUpload(true)}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-200"
                >
                  Upload Your First Design
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {currentProject.designs.map((design) => (
                  <DesignItem
                    key={design.id}
                    design={design}
                    onAIAnalysis={() => handleAIAnalysis(design)}
                    onARPreview={() => handleARPreview(design)}
                    onCodeExport={() => handleCodeExport(design)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modals */}
        {showAIReview && selectedDesign && (
          <AIReviewModal
            isOpen={showAIReview}
            onClose={() => setShowAIReview(false)}
            design={selectedDesign}
            results={auditResults[selectedDesign.id]}
          />
        )}

        {showARViewer && selectedDesign && (
          <ARViewer
            isOpen={showARViewer}
            onClose={() => setShowARViewer(false)}
            design={selectedDesign}
          />
        )}

        {showCodeExport && selectedDesign && (
          <CodeExportModal
            isOpen={showCodeExport}
            onClose={() => setShowCodeExport(false)}
            design={selectedDesign}
          />
        )}

        {showUpload && (
          <UploadDesignModal
            isOpen={showUpload}
            onClose={() => setShowUpload(false)}
            projectId={currentProject.id}
          />
        )}
      </div>
    </div>
  );
};

export default ProjectView;
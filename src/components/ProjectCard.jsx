import React from 'react';
import { Calendar, Users, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

const ProjectCard = ({ project, onClick }) => {
  const getComplianceIcon = (compliance) => {
    switch (compliance) {
      case 'passed':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      default:
        return <div className="w-4 h-4 rounded-full bg-gray-300" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'analyzed':
        return 'bg-green-500';
      case 'analyzing':
        return 'bg-yellow-500';
      case 'pending':
        return 'bg-gray-400';
      default:
        return 'bg-gray-400';
    }
  };

  const analyzedDesigns = project.designs.filter(d => d.status === 'analyzed');
  const avgScore = analyzedDesigns.length > 0 
    ? (analyzedDesigns.reduce((sum, d) => sum + (d.aiScore || 0), 0) / analyzedDesigns.length).toFixed(1)
    : 'N/A';

  return (
    <div
      onClick={onClick}
      className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-200 cursor-pointer group animate-slide-up"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-200 transition-colors">
            {project.name}
          </h3>
          <p className="text-white/70 text-sm line-clamp-2">
            {project.description}
          </p>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-white/70">Designs</span>
          <span className="text-white font-medium">{project.designs.length}</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-white/70">AI Score</span>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-blue-400" />
            <span className="text-white font-medium">{avgScore}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-white/70 text-sm">
          <Calendar className="w-4 h-4" />
          <span>{project.updatedAt.toLocaleDateString()}</span>
        </div>

        <div className="flex items-center space-x-1">
          {project.designs.slice(0, 3).map((design, index) => (
            <div
              key={design.id}
              className="flex items-center space-x-1"
            >
              <div className={`w-2 h-2 rounded-full ${getStatusColor(design.status)}`} />
              {design.compliance && getComplianceIcon(design.compliance)}
            </div>
          ))}
          {project.designs.length > 3 && (
            <span className="text-white/50 text-xs ml-1">+{project.designs.length - 3}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
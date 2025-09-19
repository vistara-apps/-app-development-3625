import React from 'react';
import { Eye, Code, Shield, Zap, Clock, CheckCircle, AlertTriangle } from 'lucide-react';

const DesignItem = ({ design, onAIAnalysis, onARPreview, onCodeExport }) => {
  const getStatusIcon = () => {
    switch (design.status) {
      case 'analyzed':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'analyzing':
        return <Clock className="w-5 h-5 text-yellow-400 animate-spin" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getComplianceIcon = () => {
    switch (design.compliance) {
      case 'passed':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      default:
        return <div className="w-4 h-4 rounded-full bg-gray-400" />;
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">{design.name}</h3>
          <div className="flex items-center space-x-2">
            {getStatusIcon()}
            <span className="text-white/70 text-sm capitalize">{design.status}</span>
          </div>
        </div>
        
        {design.aiScore && (
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg px-3 py-1">
            <div className="text-white font-bold text-sm">{design.aiScore.toFixed(1)}</div>
          </div>
        )}
      </div>

      {design.status === 'analyzed' && (
        <div className="flex items-center justify-between mb-4 p-3 bg-white/5 rounded-lg">
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-blue-400" />
            <span className="text-white/70 text-sm">Compliance</span>
          </div>
          {getComplianceIcon()}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          onClick={onAIAnalysis}
          disabled={design.status === 'analyzing'}
          className="flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm hover:shadow-lg transition-all duration-200 disabled:opacity-50"
        >
          <Zap size={14} />
          <span>{design.status === 'analyzing' ? 'Analyzing...' : 'AI Analysis'}</span>
        </button>
        
        <button
          onClick={onARPreview}
          className="flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg text-sm hover:shadow-lg transition-all duration-200"
        >
          <Eye size={14} />
          <span>AR Preview</span>
        </button>
        
        <button
          onClick={onCodeExport}
          className="flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg text-sm hover:shadow-lg transition-all duration-200"
        >
          <Code size={14} />
          <span>Export Code</span>
        </button>
      </div>
    </div>
  );
};

export default DesignItem;
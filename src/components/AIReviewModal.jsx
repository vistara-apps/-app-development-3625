import React from 'react';
import { X, TrendingUp, AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';

const AIReviewModal = ({ isOpen, onClose, design, results }) => {
  if (!isOpen || !results) return null;

  const getScoreColor = (score) => {
    if (score >= 8.5) return 'text-green-400';
    if (score >= 7) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreGradient = (score) => {
    if (score >= 8.5) return 'from-green-500 to-emerald-500';
    if (score >= 7) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-pink-500';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white/10 backdrop-blur-md rounded-xl border border-white/20 w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fade-in">
        <div className="sticky top-0 bg-white/10 backdrop-blur-md p-6 border-b border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">AI Analysis Results</h2>
              <p className="text-white/70">{design.name}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* AI Score */}
          <div className="text-center">
            <div className={`text-4xl font-bold mb-2 bg-gradient-to-r ${getScoreGradient(results.score)} bg-clip-text text-transparent`}>
              {results.score.toFixed(1)}/10
            </div>
            <div className="text-white/70">Overall UX Score</div>
            <div className="w-full bg-white/10 rounded-full h-2 mt-3">
              <div 
                className={`h-2 rounded-full bg-gradient-to-r ${getScoreGradient(results.score)}`}
                style={{ width: `${results.score * 10}%` }}
              />
            </div>
          </div>

          {/* Status Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-lg p-4 border border-white/20">
              <div className="flex items-center space-x-2 mb-2">
                {results.compliance === 'passed' ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-yellow-400" />
                )}
                <span className="text-white font-medium">Compliance</span>
              </div>
              <div className={`text-sm ${results.compliance === 'passed' ? 'text-green-400' : 'text-yellow-400'}`}>
                {results.compliance === 'passed' ? 'All checks passed' : 'Issues found'}
              </div>
            </div>

            <div className="bg-white/10 rounded-lg p-4 border border-white/20">
              <div className="flex items-center space-x-2 mb-2">
                {results.accessibility === 'passed' ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-yellow-400" />
                )}
                <span className="text-white font-medium">Accessibility</span>
              </div>
              <div className={`text-sm ${results.accessibility === 'passed' ? 'text-green-400' : 'text-yellow-400'}`}>
                {results.accessibility === 'passed' ? 'WCAG compliant' : 'Needs attention'}
              </div>
            </div>
          </div>

          {/* Suggestions */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Lightbulb className="w-5 h-5 text-yellow-400" />
              <h3 className="text-lg font-semibold text-white">AI Recommendations</h3>
            </div>
            
            <div className="space-y-3">
              {results.suggestions.map((suggestion, index) => (
                <div key={index} className="bg-white/10 rounded-lg p-4 border border-white/20">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm">{suggestion}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200">
              Apply Suggestions
            </button>
            <button className="flex-1 px-4 py-3 bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition-all duration-200">
              Export Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIReviewModal;
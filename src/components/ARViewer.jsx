import React, { useState } from 'react';
import { X, RotateCw, ZoomIn, ZoomOut, Move, Download } from 'lucide-react';

const ARViewer = ({ isOpen, onClose, design }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState('phone');

  React.useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setIsLoading(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const viewModes = [
    { id: 'phone', label: 'Phone', icon: '📱' },
    { id: 'tablet', label: 'Tablet', icon: '📱' },
    { id: 'desktop', label: 'Desktop', icon: '💻' },
    { id: 'watch', label: 'Watch', icon: '⌚' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white/10 backdrop-blur-md rounded-xl border border-white/20 w-full max-w-5xl h-[90vh] flex flex-col animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <div>
            <h2 className="text-xl font-bold text-white">AR Preview</h2>
            <p className="text-white/70">{design.name}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between p-4 border-b border-white/20 gap-4">
          <div className="flex items-center space-x-2">
            {viewModes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setViewMode(mode.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                  viewMode === mode.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                <span>{mode.icon}</span>
                <span>{mode.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors">
              <RotateCw className="w-4 h-4 text-white" />
            </button>
            <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors">
              <ZoomIn className="w-4 h-4 text-white" />
            </button>
            <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors">
              <ZoomOut className="w-4 h-4 text-white" />
            </button>
            <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors">
              <Move className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {/* AR Viewer */}
        <div className="flex-1 flex items-center justify-center p-6">
          {isLoading ? (
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-white/20 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
              <div className="text-white text-lg">Loading AR Environment...</div>
              <div className="text-white/70 text-sm">Preparing 3D assets and scene</div>
            </div>
          ) : (
            <div className="relative w-full h-full bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg overflow-hidden">
              {/* Simulated AR Environment */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20">
                {/* Device Frame */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  {viewMode === 'phone' && (
                    <div className="w-48 h-96 bg-gray-900 rounded-3xl p-2 shadow-2xl">
                      <div className="w-full h-full bg-white rounded-2xl overflow-hidden relative">
                        {/* Mock Design Preview */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100">
                          <div className="p-4">
                            <div className="h-8 bg-blue-500 rounded mb-4"></div>
                            <div className="space-y-2">
                              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                              <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                              <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                            </div>
                            <div className="mt-6 space-y-3">
                              <div className="h-16 bg-white rounded-lg shadow"></div>
                              <div className="h-16 bg-white rounded-lg shadow"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {viewMode === 'tablet' && (
                    <div className="w-64 h-48 bg-gray-900 rounded-2xl p-2 shadow-2xl">
                      <div className="w-full h-full bg-white rounded-xl overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100">
                          <div className="p-6">
                            <div className="h-8 bg-blue-500 rounded mb-6"></div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <div className="h-4 bg-gray-300 rounded"></div>
                                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                              </div>
                              <div className="h-20 bg-white rounded-lg shadow"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* AR Overlays */}
                <div className="absolute top-20 left-20 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                  <div className="text-xs text-gray-800">Design Metrics</div>
                  <div className="text-lg font-bold text-blue-600">8.5/10</div>
                </div>

                <div className="absolute bottom-20 right-20 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                  <div className="text-xs text-gray-800">Accessibility</div>
                  <div className="text-lg font-bold text-green-600">✓ WCAG</div>
                </div>

                {/* Floating Elements */}
                <div className="absolute top-32 right-32 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <div className="absolute bottom-32 left-32 w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-white/20">
          <div className="text-white/70 text-sm">
            Use controls above to navigate the AR environment
          </div>
          <div className="flex space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition-all duration-200">
              <Download size={16} />
              <span>Save View</span>
            </button>
            <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200">
              Share AR Link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ARViewer;
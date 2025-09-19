import React, { useState } from 'react';
import { X, Upload, FileImage, File } from 'lucide-react';
import { useProject } from '../contexts/ProjectContext';

const UploadDesignModal = ({ isOpen, onClose, projectId }) => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const { addDesign } = useProject();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFiles = (fileList) => {
    const validFiles = fileList.filter(file => {
      const validTypes = ['image/png', 'image/jpg', 'image/jpeg', 'image/svg+xml', '.fig', '.sketch', '.xd'];
      return validTypes.some(type => file.type === type || file.name.endsWith(type));
    });
    setFiles([...files, ...validFiles]);
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) return;

    setUploading(true);
    
    // Simulate upload process
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      addDesign(projectId, {
        name: file.name.split('.')[0],
        type: file.type || 'design-file',
        fileUrl: URL.createObjectURL(file)
      });
    }
    
    setUploading(false);
    setFiles([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white/10 backdrop-blur-md rounded-xl border border-white/20 w-full max-w-2xl animate-fade-in">
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <h2 className="text-xl font-bold text-white">Upload Design Files</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="p-6">
          {/* Drop Zone */}
          <div
            className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
              dragActive
                ? 'border-blue-400 bg-blue-500/10'
                : 'border-white/30 hover:border-white/50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="w-12 h-12 text-white/50 mx-auto mb-4" />
            <div className="text-white text-lg font-medium mb-2">
              Drop your design files here
            </div>
            <div className="text-white/70 text-sm mb-4">
              or click to browse files
            </div>
            
            <input
              type="file"
              multiple
              accept=".fig,.sketch,.xd,.png,.jpg,.jpeg,.svg"
              onChange={(e) => handleFiles(Array.from(e.target.files))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <div className="text-white/50 text-xs">
              Supports: Figma (.fig), Sketch (.sketch), Adobe XD (.xd), PNG, JPG, SVG
            </div>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="mt-6">
              <h3 className="text-white font-medium mb-3">Selected Files</h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {files.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {file.type.startsWith('image/') ? (
                        <FileImage className="w-5 h-5 text-blue-400" />
                      ) : (
                        <File className="w-5 h-5 text-purple-400" />
                      )}
                      <div>
                        <div className="text-white text-sm font-medium">{file.name}</div>
                        <div className="text-white/70 text-xs">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFile(index)}
                      className="p-1 hover:bg-white/10 rounded text-white/70 hover:text-white transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upload Options */}
          <div className="mt-6 p-4 bg-white/5 rounded-lg">
            <div className="text-white font-medium mb-3">Upload Options</div>
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-white/70 text-sm">
                <input type="checkbox" defaultChecked className="rounded" />
                <span>Auto-run AI analysis after upload</span>
              </label>
              <label className="flex items-center space-x-2 text-white/70 text-sm">
                <input type="checkbox" defaultChecked className="rounded" />
                <span>Generate AR preview assets</span>
              </label>
              <label className="flex items-center space-x-2 text-white/70 text-sm">
                <input type="checkbox" className="rounded" />
                <span>Create code export templates</span>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3 mt-6">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition-all duration-200"
            >
              Cancel
            </button>
            <button
              onClick={handleUpload}
              disabled={files.length === 0 || uploading}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? 'Uploading...' : `Upload ${files.length} File${files.length !== 1 ? 's' : ''}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadDesignModal;
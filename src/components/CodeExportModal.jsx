import React, { useState } from 'react';
import { X, Copy, Download, Check } from 'lucide-react';

const CodeExportModal = ({ isOpen, onClose, design }) => {
  const [selectedFramework, setSelectedFramework] = useState('react-native');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const frameworks = [
    { id: 'react-native', label: 'React Native', icon: '⚛️' },
    { id: 'react', label: 'React Web', icon: '⚛️' },
    { id: 'flutter', label: 'Flutter', icon: '🎯' },
    { id: 'swift', label: 'Swift UI', icon: '🍎' }
  ];

  const getCodeExample = () => {
    switch (selectedFramework) {
      case 'react-native':
        return `import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ${design.name.replace(/\s+/g, '')}Screen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome</Text>
        <Text style={styles.subtitle}>Your banking dashboard</Text>
      </View>
      
      <View style={styles.content}>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.buttonText}>View Balance</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Transfer Money</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 20,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
  },
  content: {
    flex: 1,
  },
  primaryButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginBottom: 16,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  secondaryButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default ${design.name.replace(/\s+/g, '')}Screen;`;

      case 'react':
        return `import React from 'react';

const ${design.name.replace(/\s+/g, '')}Component = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-md mx-auto">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome
          </h1>
          <p className="text-gray-600">Your banking dashboard</p>
        </header>
        
        <main className="space-y-4">
          <button className="w-full bg-blue-500 text-white font-semibold py-4 px-6 rounded-xl hover:bg-blue-600 transition-colors">
            View Balance
          </button>
          
          <button className="w-full border border-gray-300 text-gray-700 font-semibold py-4 px-6 rounded-xl hover:bg-gray-50 transition-colors">
            Transfer Money
          </button>
        </main>
      </div>
    </div>
  );
};

export default ${design.name.replace(/\s+/g, '')}Component;`;

      default:
        return `// Code generation for ${selectedFramework} coming soon...`;
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getCodeExample());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDownload = () => {
    const code = getCodeExample();
    const filename = `${design.name.replace(/\s+/g, '')}.${selectedFramework === 'react-native' || selectedFramework === 'react' ? 'jsx' : 'txt'}`;
    
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white/10 backdrop-blur-md rounded-xl border border-white/20 w-full max-w-4xl max-h-[90vh] flex flex-col animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <div>
            <h2 className="text-xl font-bold text-white">Export Code</h2>
            <p className="text-white/70">{design.name}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Framework Selection */}
        <div className="p-6 border-b border-white/20">
          <div className="flex flex-wrap gap-2">
            {frameworks.map((framework) => (
              <button
                key={framework.id}
                onClick={() => setSelectedFramework(framework.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm transition-colors ${
                  selectedFramework === framework.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                <span>{framework.icon}</span>
                <span>{framework.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Code Editor */}
        <div className="flex-1 p-6 overflow-hidden">
          <div className="h-full bg-gray-900 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="ml-3 text-gray-300 text-sm">
                  {design.name.replace(/\s+/g, '')}.{selectedFramework === 'react-native' || selectedFramework === 'react' ? 'jsx' : 'txt'}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center space-x-2 px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded text-white text-sm transition-colors"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>
            
            <div className="h-96 overflow-y-auto">
              <pre className="p-4 text-sm text-gray-300 font-mono leading-relaxed">
                <code>{getCodeExample()}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-white/20">
          <div className="text-white/70 text-sm">
            Production-ready code generated from your design
          </div>
          <div className="flex space-x-3">
            <button
              onClick={handleDownload}
              className="flex items-center space-x-2 px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition-all duration-200"
            >
              <Download size={16} />
              <span>Download</span>
            </button>
            <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200">
              Generate Full Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeExportModal;
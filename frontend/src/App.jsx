import React, { useState } from 'react';

// Inline Card component to avoid import resolution issues
const Card = ({ children, title, subtitle, className = "" }) => {
  return (
    <div className={`bg-white rounded-lg p-6 shadow-sm border border-stone-200 ${className}`}>
      {(title || subtitle) && (
        <div className="mb-4">
          {title && <h2 className="text-base font-semibold text-stone-800">{title}</h2>}
          {subtitle && <p className="text-sm text-stone-500 mt-1">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
};

import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Converter from './views/Converter';
import ConverterImageTextExtraction from './views/converter-image-text-extraction';

// Map tool IDs to their full paths and labels
const TOOLS = [
  { id: 'converter', label: 'Image Converter', path: '/tools/image-converter' },
  { id: 'upscaler', label: 'Image Upscaler', path: '/tools/upscaler' },
  { id: 'text-extractor', label: 'Text Extraction', path: '/tools/text-extraction' },
  { id: 'pdf-tool', label: 'PDF Tool', path: '/tools/pdf-tool' },
];

function App() {
  const [activeTool, setActiveTool] = useState('converter');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTools = TOOLS.filter(tool => 
    tool.label.toLowerCase().includes(searchTerm.toLowerCase()) || 
    tool.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getActiveTool = () => TOOLS.find(tool => tool.id === activeTool) || TOOLS[0];
  const activeToolInfo = getActiveTool();

  const renderToolContent = () => {
    switch (activeTool) {
      case 'converter':
        return (
          <div className="p-6 sm:p-8 max-w-2xl mx-auto">
            <Converter />
          </div>
        );
      case 'upscaler':
        return (
          <div className="p-6 sm:p-8 max-w-2xl mx-auto">
            <Card title="Image Upscaler" subtitle="Increase image resolution intelligently with AI-powered enhancement.">
              <p className="text-stone-500 text-center py-8">Coming soon...</p>
            </Card>
          </div>
        );
      case 'text-extractor':
        return <ConverterImageTextExtraction />;
      case 'pdf-tool':
        return (
          <div className="p-6 sm:p-8 max-w-2xl mx-auto">
            <Card title="PDF Tool" subtitle="Merge, split, and edit PDF files.">
              <p className="text-stone-500 text-center py-8">Coming soon...</p>
            </Card>
          </div>
        );
      default:
        return (
          <div className="p-6 sm:p-8 max-w-2xl mx-auto">
            <Card title={activeToolInfo?.label || 'Tool'} subtitle={activeToolInfo?.path || ''}>
              <p className="text-stone-500 text-center py-8">This tool is not yet implemented.</p>
            </Card>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <Header onSearch={setSearchTerm} activeTool={activeToolInfo?.label} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          tools={filteredTools} 
          activeTool={activeTool} 
          onToolSelect={setActiveTool} 
        />
        <main className="flex-1 overflow-y-auto bg-stone-50/50">
          {renderToolContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
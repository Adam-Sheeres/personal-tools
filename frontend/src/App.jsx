import React, { useState } from 'react';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Converter from './views/Converter';

const tools = [
  { id: 'converter', label: 'Image Converter' },
  { id: 'upscaler', label: 'Image Upscaler' },
  { id: 'pdf-tool', label: 'PDF Tool' },
];

function App() {
  const [activeTool, setActiveTool] = useState('converter');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTools = tools.filter(tool => 
    tool.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderTool = () => {
    switch (activeTool) {
      case 'converter':
        return <Converter />;
      case 'upscaler':
        return <div className="p-8">Upscaler coming soon...</div>;
      case 'pdf-tool':
        return <div className="p-8">PDF Tool coming soon...</div>;
      default:
        return <Converter />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-background)]">
      <Header onSearch={setSearchTerm} />
      <div className="flex flex-1">
        <Sidebar 
          tools={filteredTools} 
          activeTool={activeTool} 
          onToolSelect={setActiveTool} 
        />
        <main className="flex-1 overflow-y-auto">
          {renderTool()}
        </main>
      </div>
    </div>
  );
}

export default App;

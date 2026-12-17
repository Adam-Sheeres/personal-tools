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
        return (
          <div className="p-6 sm:p-8 max-w-2xl mx-auto">
            <Card title="Image Upscaler" subtitle="Increase image resolution intelligently.">
              <p className="text-slate-500 text-center py-8">Coming soon...</p>
            </Card>
          </div>
        );
      case 'pdf-tool':
        return (
          <div className="p-6 sm:p-8 max-w-2xl mx-auto">
            <Card title="PDF Tool" subtitle="Work with PDF files.">
              <p className="text-slate-500 text-center py-8">Coming soon...</p>
            </Card>
          </div>
        );
      default:
        return <Converter />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header onSearch={setSearchTerm} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          tools={filteredTools} 
          activeTool={activeTool} 
          onToolSelect={setActiveTool} 
        />
        <main className="flex-1 overflow-y-auto bg-slate-50/50">
          {renderTool()}
        </main>
      </div>
    </div>
  );
}

export default App;

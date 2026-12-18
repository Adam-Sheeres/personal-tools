import React, { useEffect, useState } from 'react';
import Card from './components/ui/Card';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Converter from './views/Converter';
import ConverterImageTextExtraction from './views/converter-image-text-extraction';

const ComingSoon = ({ title, subtitle }) => (
  <Card title={title} subtitle={subtitle}>
    <p className="py-8 text-center text-secondary">Coming soon</p>
  </Card>
);

// To add a tool, add an entry here. The first one is the default.
const TOOLS = [
  {
    label: 'Image Converter',
    path: '/tools/image-converter',
    view: <Converter />,
    group: 'images',
  },
  {
    label: 'Image Upscaler',
    path: '/tools/upscaler',
    view: (
      <ComingSoon
        title="Image Upscaler"
        subtitle="Increase the resolution of an image."
      />
    ),
    group: 'images',
  },
  {
    label: 'Text Extraction',
    path: '/tools/text-extraction',
    view: <ConverterImageTextExtraction />,
    group: 'extract',
  },
  {
    label: 'PDF Tool',
    path: '/tools/pdf-tool',
    view: (
      <ComingSoon
        title="PDF Tool"
        subtitle="Merge, split, and edit PDF files."
      />
    ),
    group: 'pdf',
  },
];

function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Navigate to a tool path
  const navigateToTool = (toolPath) => {
    if (window.history.pushState) {
      setPath(toolPath);
      window.history.pushState(null, '', toolPath);
    } else {
      window.location.href = toolPath;
    }
  };

  // Find the active tool based on current path
  const activeTool = TOOLS.find((tool) => tool.path === path) || TOOLS[0];

  // Filter tools by search term
  const filteredTools = searchTerm
    ? TOOLS.filter(
        (tool) =>
          tool.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tool.group?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : TOOLS;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header onSearch={setSearchTerm} activeTool={activeTool?.label} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          tools={filteredTools} 
          activePath={path} 
          onNavigate={navigateToTool} 
        />
        <main className="flex-1 overflow-y-auto bg-background/50 p-6 sm:p-8 max-w-2xl mx-auto">
          {activeTool?.view}
        </main>
      </div>
    </div>
  );
}

export default App;

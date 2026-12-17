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
  },
  {
    label: 'Text Extraction',
    path: '/tools/text-extraction',
    view: <ConverterImageTextExtraction />,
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
  },
];

function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [searchTerm, setSearchTerm] = useState('');

  const activeTool =
    TOOLS.find((tool) => tool.path === path.replace(/\/+$/, '')) || TOOLS[0];

  // Back/forward buttons
  useEffect(() => {
    const syncPath = () => setPath(window.location.pathname);
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  // "/" and unknown paths show the default tool, so make the URL say so
  useEffect(() => {
    if (window.location.pathname !== activeTool.path) {
      window.history.replaceState(null, '', activeTool.path);
    }
    document.title = `${activeTool.label} - Personal Tools`;
  }, [path, activeTool]);

  const navigate = (newPath) => {
    if (newPath !== window.location.pathname)
      window.history.pushState(null, '', newPath);
    setPath(newPath);
  };

  const visibleTools = TOOLS.filter((tool) =>
    tool.label.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <div className="flex h-screen flex-col">
      <Header onSearch={setSearchTerm} />
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <Sidebar
          tools={visibleTools}
          activePath={activeTool.path}
          onNavigate={navigate}
        />
        <main className="min-h-0 flex-1 overflow-y-auto p-4 md:p-8">
          <div className="mx-auto max-w-2xl">{activeTool.view}</div>
        </main>
      </div>
    </div>
  );
}

export default App;

import React from 'react';
import ToolItem from '../common/ToolItem';

// A left rail on desktop, a scrollable row under the header on small screens
const Sidebar = ({ tools, activePath, onNavigate }) => {
  return (
    <nav
      aria-label="Tools"
      className="flex flex-shrink-0 gap-1 overflow-x-auto border-b border-border bg-surface p-3 md:w-64 md:flex-col md:overflow-y-auto md:border-b-0 md:border-r"
    >
      {tools.map((tool) => (
        <ToolItem
          key={tool.path}
          label={tool.label}
          path={tool.path}
          isActive={tool.path === activePath}
          onNavigate={onNavigate}
        />
      ))}
      {tools.length === 0 && (
        <p className="px-4 py-2.5 text-sm text-secondary">
          No tools match your search.
        </p>
      )}
    </nav>
  );
};

export default Sidebar;

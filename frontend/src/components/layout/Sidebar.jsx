import React from 'react';
import ToolItem from '../common/ToolItem';

const Sidebar = ({ tools, activeTool, onToolSelect }) => {
  return (
    <div className="w-64 border-r border-[var(--color-border)] bg-white h-screen p-4 flex-shrink-0">
      <nav className="space-y-1">
        {/* Tools heading */}
        <p className={`px-3 text-xs font-semibold uppercase tracking-wide mb-2 ml-1`} style={{ color: 'var(--color-secondary)' }}>
          Tools
        </p>
        {tools.map((tool) => (
          <ToolItem
            key={tool.id}
            label={tool.label}
            isActive={activeTool === tool.id}
            onClick={() => onToolSelect && onToolSelect(tool.id)}
          />
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;

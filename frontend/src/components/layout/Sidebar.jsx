import React from 'react';
import ToolItem from '../common/ToolItem';

const Sidebar = ({ tools, activeTool, onToolSelect }) => {
  return (
    <div className="w-64 border-r border-[var(--color-border)] bg-[var(--color-surface)] h-full p-4">
      <nav className="space-y-1">
        <p className="text-xs font-semibold text-[var(--color-secondary)] uppercase tracking-wider mb-4">Tools</p>
        {tools.map((tool) => (
          <ToolItem
            key={tool.id}
            label={tool.label}
            isActive={activeTool === tool.id}
            onClick={() => onToolSelect(tool.id)}
          />
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;

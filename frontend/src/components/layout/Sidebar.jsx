import React from 'react';
import ToolItem from '../common/ToolItem';

// Group labels for sidebar categories
const GROUP_LABELS = {
  images: 'Images',
  pdf: 'PDF',
  extract: 'Extract',
};

// A left rail on desktop, a scrollable row under the header on small screens
const Sidebar = ({ tools, activePath, onNavigate }) => {
  // Group tools by their group field
  const groupedTools = {};
  tools.forEach((tool) => {
    const groupKey = tool.group || 'other';
    if (!groupedTools[groupKey]) {
      groupedTools[groupKey] = [];
    }
    groupedTools[groupKey].push(tool);
  });

  return (
    <nav
      aria-label="Tools"
      className="flex flex-shrink-0 gap-1 overflow-x-auto border-b border-border bg-surface p-3 md:w-64 md:flex-col md:overflow-y-auto md:border-b-0 md:border-r"
    >
      {Object.keys(groupedTools).map((groupKey) => (
        <div key={groupKey} className="mb-2">
          {/* Group header */}
          <p className={`px-3 py-1 text-xs font-semibold uppercase tracking-wide`} style={{ color: 'var(--color-secondary)' }}>
            {GROUP_LABELS[groupKey] || groupKey}
          </p>
          {/* Tools in this group */}
          {groupedTools[groupKey].map((tool) => (
            <ToolItem
              key={tool.path}
              label={tool.label}
              path={tool.path}
              isActive={tool.path === activePath}
              onNavigate={onNavigate}
            />
          ))}
        </div>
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

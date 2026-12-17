import React from 'react';

// The real file input is stretched, invisible, over the whole box, so the browser
// handles clicking, keyboard use and drag-and-drop. Never put it inside a <button>:
// the button takes the click and the file dialog doesn't open.
const FilePicker = ({ label, file, onSelect, accept }) => {
  return (
    <div>
      <span className="mb-2 block text-sm font-medium">{label}</span>
      <div className="relative rounded-md border border-dashed border-stone-400 bg-background px-4 py-8 text-center text-sm transition-colors focus-within:border-primary focus-within:ring-1 focus-within:ring-primary hover:border-primary">
        <p className="truncate font-medium text-primary">
          {file ? file.name : 'Choose a file'}
        </p>
        <p className="mt-1 text-secondary">
          {file
            ? 'Click to choose a different file'
            : 'or drag and drop it here'}
        </p>
        <input
          type="file"
          aria-label={label}
          accept={accept}
          onChange={(e) => onSelect(e.target.files[0] || null)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>
    </div>
  );
};

export default FilePicker;

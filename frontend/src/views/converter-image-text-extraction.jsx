import React from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const ConverterImageTextExtraction = () => {
  return (
    <div className="p-6 sm:p-8 max-w-2xl mx-auto">
      <Card title="Image Text Extraction" subtitle="Extract text from images (OCR) and convert to editable formats.">
        <div className="space-y-5">
          {/* File selection */}
          <div>
            <label className={`block text-sm font-medium mb-2`} style={{ color: 'var(--color-text)' }}>Select Image</label>
            <div className="flex items-center gap-3">
              <input 
                type="file" 
                accept="image/*"
                className={`block w-full text-sm file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border file:border-[var(--color-border)] file:text-sm file:font-semibold file:bg-[var(--color-primary)]/10 file:text-[var(--color-primary)] hover:file:bg-[var(--color-primary)]/20`}
              />
            </div>
          </div>

          {/* Output format */}
          <div>
            <label className={`block text-sm font-medium mb-2`} style={{ color: 'var(--color-text)' }}>Output Format</label>
            <select 
              className={`w-full p-2.5 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)] transition-colors bg-white`}
            >
              <option value="txt">Plain Text (.txt)</option>
              <option value="pdf">PDF Document</option>
              <option value="docx">Microsoft Word (.docx)</option>
            </select>
          </div>

          {/* Action button */}
          <Button className="w-full">
            Extract Text
          </Button>

          {/* Info message */}
          <p className={`text-sm text-center`} style={{ color: 'var(--color-secondary)' }}>
            Supports JPG, PNG, and WebP images. Minimum 600x600px recommended for best accuracy.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default ConverterImageTextExtraction;

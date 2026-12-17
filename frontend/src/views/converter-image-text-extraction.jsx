import React from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const ConverterImageTextExtraction = () => {
  const [file, setFile] = useState(null);
  const [outputFormat, setOutputFormat] = useState('txt');
  const handleFileChange = (e) => setFile(e.target.files[0]);

  return (
    <div className="p-6 sm:p-8 max-w-2xl mx-auto">
      <Card title="Image Text Extraction" subtitle="Extract text from images (OCR) and convert to editable formats.">
        <div className="space-y-5">
          {/* File Selection */}
          <div>
            <label className={`block text-sm font-medium mb-2`} style={{ color: 'var(--color-text)' }}>Select Image</label>
            <Button variant="secondary" className="w-full justify-center">
              Choose File
              <input 
                type="file" 
                onChange={(e) => handleFileChange(e)}
                accept="image/*"
                className="absolute left-[-9999px]"
              />
            </Button>
          </div>

          {/* Output format */}
          <div>
            <label className={`block text-sm font-medium mb-2`} style={{ color: 'var(--color-text)' }}>Output Format</label>
            <select 
              value={outputFormat}
              onChange={(e) => setOutputFormat(e.target.value)}
              className={`w-full p-2.5 border border-[var(--color-border)] rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20`}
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

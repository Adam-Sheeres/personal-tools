import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import FilePicker from '../components/ui/FilePicker';
import Select from '../components/ui/Select';

const OUTPUT_FORMATS = [
  { value: 'txt', label: 'Plain text (.txt)' },
  { value: 'pdf', label: 'PDF document (.pdf)' },
  { value: 'docx', label: 'Microsoft Word (.docx)' },
];

const ConverterImageTextExtraction = () => {
  const [file, setFile] = useState(null);
  const [outputFormat, setOutputFormat] = useState('txt');

  return (
    <Card title="Text Extraction" subtitle="Pull the text out of an image.">
      <div className="space-y-6">
        <FilePicker
          label="Image"
          file={file}
          onSelect={setFile}
          accept="image/*"
        />
        <Select
          label="Output format"
          value={outputFormat}
          onChange={setOutputFormat}
          options={OUTPUT_FORMATS}
        />
        {/* No OCR endpoint exists in the backend yet */}
        <Button className="w-full" disabled>
          Extract text (coming soon)
        </Button>
      </div>
    </Card>
  );
};

export default ConverterImageTextExtraction;

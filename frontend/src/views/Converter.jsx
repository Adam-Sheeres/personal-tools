import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import FilePicker from '../components/ui/FilePicker';
import Select from '../components/ui/Select';

const TARGET_FORMATS = [
  { value: 'jpg', label: 'JPG' },
  { value: 'png', label: 'PNG' },
  { value: 'webp', label: 'WebP' },
];

const Converter = () => {
  const [file, setFile] = useState(null);
  const [targetFormat, setTargetFormat] = useState('jpg');
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState('');
  const [downloadUrl, setDownloadUrl] = useState(null);

  const clearResult = () => {
    setError('');
    setDownloadUrl(null);
  };

  const handleFileSelect = (newFile) => {
    setFile(newFile);
    clearResult();
  };

  const handleFormatChange = (newFormat) => {
    setTargetFormat(newFormat);
    clearResult();
  };

  const handleConvert = async () => {
    clearResult();
    setIsConverting(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('target_format', targetFormat);

    try {
      const response = await fetch('/convert', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        setDownloadUrl(data.download_url);
      } else {
        let message = `Request failed (${response.status})`;
        try {
          const error = await response.json();
          if (error?.detail) message = error.detail;
        } catch {
          // Ignore non-JSON error bodies
        }
        setError(message);
      }
    } catch {
      setError("Can't reach the server. Check that the backend is running.");
    } finally {
      setIsConverting(false);
    }
  };

  return (
    <Card
      title="Image Converter"
      subtitle="Convert an image to JPG, PNG, or WebP."
    >
      {/* Locked while converting so the result always matches what's selected */}
      <fieldset disabled={isConverting} className="space-y-6">
        <FilePicker
          label="Image"
          file={file}
          onSelect={handleFileSelect}
          accept="image/*"
        />
        <Select
          label="Convert to"
          value={targetFormat}
          onChange={handleFormatChange}
          options={TARGET_FORMATS}
        />
        <Button onClick={handleConvert} disabled={!file} className="w-full">
          {isConverting ? 'Converting...' : 'Convert'}
        </Button>
      </fieldset>

      <div role="status" className="text-center text-sm font-medium">
        {error && <p className="mt-6 text-red-700">{error}</p>}
        {downloadUrl && (
          <a
            href={downloadUrl}
            download
            className="mt-6 inline-block text-primary underline"
          >
            Download converted image
          </a>
        )}
      </div>
    </Card>
  );
};

export default Converter;

import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Converter = () => {
  const [file, setFile] = useState(null);
  const [targetFormat, setTargetFormat] = useState('jpg');
  const [status, setStatus] = useState('');
  const [downloadUrl, setDownloadUrl] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setStatus('');
    setDownloadUrl(null);
  };

  const handleConvert = async () => {
    if (!file) {
      setStatus('Please select a file first.');
      return;
    }

    setStatus('Processing...');
    setDownloadUrl(null);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('target_format', targetFormat);

    try {
      const response = await fetch('/convert', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        const data = await response.json();
        setDownloadUrl(data.download_url);
        setStatus('Success!');
      } else {
        let message = `Request failed (${response.status})`;
        try {
          const error = await response.json();
          if (error?.detail) message = error.detail;
        } catch {
          // Ignore non-JSON error bodies
        }
        setStatus(`Error: ${message}`);
      }
    } catch (err) {
      setStatus('Error connecting to server.');
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Card title="Image Converter" subtitle="Convert images to your desired format instantly.">
        <div className="space-y-6">
          {/* File Selection */}
          <div>
            <label className={`block text-sm font-medium mb-2`} style={{ color: 'var(--color-text)' }}>Select File</label>
            <Button variant="secondary" className="w-full justify-center">
              Choose File
              <input 
                type="file" 
                onChange={handleFileChange} 
                accept="image/*"
                className="absolute left-[-9999px]"
              />
            </Button>
          </div>
          
          {/* Target Format */}
          <div>
            <label className={`block text-sm font-medium mb-2`} style={{ color: 'var(--color-text)' }}>Target Format</label>
            <select 
              value={targetFormat}
              onChange={(e) => setTargetFormat(e.target.value)}
              className={`w-full p-2.5 border border-[var(--color-border)] rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20`}
            >
              <option value="jpg">JPG</option>
              <option value="png">PNG</option>
              <option value="webp">WebP</option>
            </select>
          </div>

          {/* Convert Button */}
          <Button onClick={handleConvert} className="w-full">
            Convert & Download
          </Button>

          {/* Status Messages */}
          {status && (
            <p className={`text-center mt-4 text-sm font-medium`} style={{ color: status.includes('Error') ? '#dc2626' : 'var(--color-secondary)' }}>
              {status}
            </p>
          )}
          
          {/* Download Link */}
          {downloadUrl && (
            <div className="mt-4 text-center">
              <a 
                href={downloadUrl} 
                download
                target="_blank" 
                rel="noreferrer"
                className={`text-[var(--color-primary)] underline font-medium hover:text-[var(--color-primary)]/80`}
              >
                Click here to download your file
              </a>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default Converter;

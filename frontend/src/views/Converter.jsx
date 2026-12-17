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
          <div>
            <label className="block text-sm font-medium mb-2">Select File</label>
            <input 
              type="file" 
              onChange={handleFileChange} 
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Target Format</label>
            <select 
              value={targetFormat}
              onChange={(e) => setTargetFormat(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="jpg">JPG</option>
              <option value="png">PNG</option>
              <option value="webp">WebP</option>
            </select>
          </div>

          <Button onClick={handleConvert} className="w-full">
            Convert & Download
          </Button>

          {status && <p className="text-center mt-4 text-sm font-medium">{status}</p>}
          
          {downloadUrl && (
            <div className="mt-4 text-center">
              <a 
                href={downloadUrl} 
                download
                target="_blank" 
                rel="noreferrer"
                className="text-blue-600 underline font-bold"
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

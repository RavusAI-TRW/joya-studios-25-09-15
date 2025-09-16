import React, { useState, useRef, useCallback } from 'react';
import { Upload, X, CheckCircle, AlertCircle, Image as ImageIcon, Film, Loader } from 'lucide-react';

interface UploadedFile {
  id: string;
  file: File;
  preview: string;
  status: 'uploading' | 'success' | 'error';
  progress: number;
}

const FileUpload: React.FC = () => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processMessage, setProcessMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  const maxFileSize = 10 * 1024 * 1024; // 10MB

  const validateFile = (file: File): string | null => {
    if (!acceptedTypes.includes(file.type)) {
      return `File type ${file.type} is not supported. Please upload JPG, PNG, GIF, or WebP images.`;
    }
    if (file.size > maxFileSize) {
      return `File size must be less than 10MB. Current size: ${(file.size / 1024 / 1024).toFixed(2)}MB`;
    }
    return null;
  };

  const simulateUpload = (fileId: string) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setUploadedFiles(prev => 
          prev.map(f => f.id === fileId ? { ...f, status: 'success', progress: 100 } : f)
        );
      } else {
        setUploadedFiles(prev => 
          prev.map(f => f.id === fileId ? { ...f, progress } : f)
        );
      }
    }, 200);
  };

  const processFiles = useCallback((files: FileList) => {
    setError(null);
    const newFiles: UploadedFile[] = [];

    Array.from(files).forEach(file => {
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }

      const id = Math.random().toString(36).substr(2, 9);
      const preview = URL.createObjectURL(file);
      
      newFiles.push({
        id,
        file,
        preview,
        status: 'uploading',
        progress: 0
      });
    });

    if (newFiles.length > 0) {
      setUploadedFiles(prev => [...prev, ...newFiles]);
      newFiles.forEach(file => simulateUpload(file.id));
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFiles(files);
    }
  }, [processFiles]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFiles(files);
    }
  }, [processFiles]);

  const removeFile = (id: string) => {
    setUploadedFiles(prev => {
      const fileToRemove = prev.find(f => f.id === id);
      if (fileToRemove) {
        URL.revokeObjectURL(fileToRemove.preview);
      }
      return prev.filter(f => f.id !== id);
    });
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const handleGenerateFilm = async () => {
    const successfulFiles = uploadedFiles.filter(f => f.status === 'success');
    
    if (successfulFiles.length === 0) {
      setError('No successfully uploaded images to process.');
      return;
    }

    setIsProcessing(true);
    setError(null);
    setProcessMessage(null);

    try {
      const formData = new FormData();
      
      // Add each successful file to the form data
      successfulFiles.forEach((uploadedFile, index) => {
        formData.append(`image_${index}`, uploadedFile.file);
      });
      
      // Add metadata
      formData.append('total_images', successfulFiles.length.toString());
      formData.append('timestamp', new Date().toISOString());

      // Replace with your actual n8n webhook URL
      const n8nWebhookUrl = 'https://n8n.srv933539.hstgr.cloud/webhook/08ff3a55-d862-4b4a-9170-f2296e93f717';
      
      const response = await fetch(n8nWebhookUrl, {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        setProcessMessage(`Successfully sent ${successfulFiles.length} images to processing workflow!`);
        console.log('Workflow response:', result);
      } else {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error sending to n8n workflow:', error);
      setError(`Failed to send images to processing workflow: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsProcessing(false);
    }
  };
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      {/* Company Logo/Name */}
      <div className="absolute top-8 left-8 z-20">
        <div className="text-4xl tracking-wide dm-serif-text-regular">
          <span className="text-white">Joya</span> <span className="text-amber-400">Studios</span>
        </div>
      </div>
      
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-5xl dm-serif-text-regular text-center mb-12">Drop In Your Favorite Memories</h1>
        
        {/* Upload Area */}
        <div
          className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 cursor-pointer ${
            isDragOver 
              ? 'border-amber-400 bg-amber-400/10 scale-105' 
              : 'border-gray-600 hover:border-amber-400 hover:bg-amber-400/5'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={openFileDialog}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={acceptedTypes.join(',')}
            onChange={handleFileSelect}
            className="hidden"
          />
          
          <div className="flex flex-col items-center space-y-4">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-colors duration-300 ${
              isDragOver ? 'bg-amber-400 text-black' : 'bg-gray-700 text-amber-400'
            }`}>
              <Upload className="w-10 h-10" />
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-2">
                {isDragOver ? 'Drop your images here' : 'Drag and drop images here'}
              </h3>
              <p className="text-gray-400 mb-4">
                or <span className="text-amber-400 underline">click to browse</span>
              </p>
            </div>
            
            <div className="text-sm text-gray-500 space-y-1">
              <p>Supported formats: JPG, PNG, GIF, WebP</p>
              <p>Maximum file size: 10MB per image</p>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-6 p-4 bg-red-900/50 border border-red-500 rounded-lg flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-200">{error}</p>
          </div>
        )}

        {/* Success Message */}
        {processMessage && (
          <div className="mt-6 p-4 bg-green-900/50 border border-green-500 rounded-lg flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
            <p className="text-green-200">{processMessage}</p>
          </div>
        )}
        {/* Uploaded Files */}
        {uploadedFiles.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold mb-6 flex items-center">
              <ImageIcon className="w-6 h-6 mr-2 text-amber-400" />
              Uploaded Images ({uploadedFiles.length})
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {uploadedFiles.map((uploadedFile) => (
                <div key={uploadedFile.id} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
                  <div className="relative aspect-video">
                    <img
                      src={uploadedFile.preview}
                      alt={uploadedFile.file.name}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Status Overlay */}
                    {uploadedFile.status === 'uploading' && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-2"></div>
                          <p className="text-sm">{Math.round(uploadedFile.progress)}%</p>
                        </div>
                      </div>
                    )}
                    
                    {uploadedFile.status === 'success' && (
                      <div className="absolute top-2 right-2">
                        <CheckCircle className="w-6 h-6 text-green-400" />
                      </div>
                    )}
                    
                    {uploadedFile.status === 'error' && (
                      <div className="absolute inset-0 bg-red-900/50 flex items-center justify-center">
                        <AlertCircle className="w-8 h-8 text-red-400" />
                      </div>
                    )}
                    
                    {/* Remove Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(uploadedFile.id);
                      }}
                      className="absolute top-2 left-2 w-8 h-8 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors duration-200"
                    >
                      <X className="w-4 h-4 text-white" />
                    </button>
                  </div>
                  
                  <div className="p-4">
                    <p className="text-sm font-medium truncate mb-1">{uploadedFile.file.name}</p>
                    <p className="text-xs text-gray-400">
                      {(uploadedFile.file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                    
                    {/* Progress Bar */}
                    {uploadedFile.status === 'uploading' && (
                      <div className="mt-2">
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-amber-400 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${uploadedFile.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Continue Button */}
            {uploadedFiles.some(f => f.status === 'success') && (
              <div className="mt-8 text-center">
                <button 
                  onClick={handleGenerateFilm}
                  disabled={isProcessing}
                  className="bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 disabled:from-gray-600 disabled:to-gray-500 disabled:cursor-not-allowed text-black disabled:text-gray-300 px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 shadow-xl flex items-center space-x-2 mx-auto"
                >
                  {isProcessing ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Film className="w-5 h-5" />
                      <span>Generate Film</span>
                    </>
                  )}
                </button>
                <p className="text-sm text-gray-400 mt-2">
                  Continue with {uploadedFiles.filter(f => f.status === 'success').length} Images
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
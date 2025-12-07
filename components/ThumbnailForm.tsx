import React, { useState, useRef } from 'react';
import { UploadIcon, SparklesIcon } from './ui/Icons';

interface ThumbnailFormProps {
  onGenerate: (title: string, file: File) => void;
  isGenerating: boolean;
}

const ThumbnailForm: React.FC<ThumbnailFormProps> = ({ onGenerate, isGenerating }) => {
  const [title, setTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && selectedFile) {
      onGenerate(title, selectedFile);
    }
  };

  return (
    <div className="bg-[#1f1f1f] p-6 rounded-2xl border border-[#333] shadow-xl">
      <h2 className="text-xl font-bold mb-6 text-gray-100 flex items-center">
        <span className="w-2 h-8 bg-red-600 rounded mr-3"></span>
        Thumbnail Details
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title Input */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">
            Video Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. I SPENT 24 HOURS IN A HAUNTED HOUSE!"
            className="w-full bg-[#2a2a2a] text-white border border-[#444] rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all placeholder-gray-600"
            required
            disabled={isGenerating}
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">
            Your Headshot
          </label>
          <div
            className={`relative border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all ${
              previewUrl ? 'border-red-500/50 bg-[#2a2a2a]' : 'border-[#444] hover:border-gray-300 hover:bg-[#2a2a2a]'
            }`}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
             {previewUrl ? (
                <div className="relative w-full h-48">
                    <img 
                        src={previewUrl} 
                        alt="Preview" 
                        className="w-full h-full object-contain rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-lg">
                        <p className="text-white font-medium">Click to change</p>
                    </div>
                </div>
             ) : (
                 <>
                    <UploadIcon />
                    <p className="mt-2 text-sm text-gray-300">
                        Drag & drop or <span className="text-red-500 font-medium">browse</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</p>
                 </>
             )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
              disabled={isGenerating}
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!title || !selectedFile || isGenerating}
          className={`w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
            !title || !selectedFile || isGenerating
              ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg shadow-red-600/30'
          }`}
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating Magic...
            </>
          ) : (
            <>
              <SparklesIcon />
              Generate Thumbnail
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ThumbnailForm;
import React from 'react';
import { DownloadIcon, ImagePlaceHolderIcon, RefreshIcon } from './ui/Icons';

interface ThumbnailResultProps {
  imageUrl: string | null;
  isLoading: boolean;
  onDownload: () => void;
  onRegenerate: () => void; // Optional, connects back to form submit effectively
}

const ThumbnailResult: React.FC<ThumbnailResultProps> = ({ imageUrl, isLoading, onDownload, onRegenerate }) => {
  if (isLoading) {
    return (
      <div className="bg-[#1f1f1f] border border-[#333] rounded-2xl h-[400px] flex flex-col items-center justify-center p-8 animate-pulse shadow-xl">
        <div className="w-16 h-16 bg-[#333] rounded-full mb-4 animate-bounce"></div>
        <h3 className="text-xl font-bold text-gray-300">Designing your masterpiece...</h3>
        <p className="text-gray-500 mt-2 text-center max-w-xs">
          Analyzing title tone, adjusting facial expressions, and rendering typography.
        </p>
      </div>
    );
  }

  if (!imageUrl) {
    return (
      <div className="bg-[#1f1f1f] border border-[#333] border-dashed rounded-2xl h-[400px] flex flex-col items-center justify-center p-8 text-center shadow-xl">
        <ImagePlaceHolderIcon />
        <h3 className="text-xl font-bold text-gray-300">Your Thumbnail Here</h3>
        <p className="text-gray-500 mt-2 max-w-sm">
          Fill out the details on the left and hit generate to see the magic happen.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col space-y-4">
      <div className="group relative bg-[#1f1f1f] border border-[#333] rounded-2xl overflow-hidden shadow-2xl transition-all hover:shadow-red-900/20">
        <div className="aspect-video w-full bg-black relative">
            <img 
                src={imageUrl} 
                alt="Generated Thumbnail" 
                className="w-full h-full object-cover"
            />
            {/* Overlay for quick actions */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <button 
                    onClick={onDownload}
                    className="bg-white text-black px-6 py-3 rounded-full font-bold flex items-center hover:scale-105 transition-transform"
                >
                    <DownloadIcon /> Download
                </button>
            </div>
        </div>
      </div>

      <div className="flex justify-between items-center bg-[#1f1f1f] p-4 rounded-xl border border-[#333]">
        <div className="flex flex-col">
            <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Specs</span>
            <span className="text-sm text-gray-300">1280 x 720 • 16:9 • PNG</span>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={onDownload}
                className="bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-[#444] flex items-center"
            >
                <DownloadIcon />
                Save Image
            </button>
        </div>
      </div>
    </div>
  );
};

export default ThumbnailResult;
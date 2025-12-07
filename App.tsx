import React, { useState } from 'react';
import ThumbnailForm from './components/ThumbnailForm';
import ThumbnailResult from './components/ThumbnailResult';
import { generateThumbnail } from './services/gemini';

const App = () => {
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (title: string, file: File) => {
    setIsGenerating(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const imageUrl = await generateThumbnail({ title, imageFile: file });
      setGeneratedImage(imageUrl);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate thumbnail. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `thumbnail-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleRegenerate = () => {
      // This function exists to satisfy the prop, 
      // but the main "Generate" button on the form acts as the regenerator.
      // We could clear state here if we wanted to reset the flow.
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white selection:bg-red-500 selection:text-white">
      {/* Navbar */}
      <nav className="border-b border-[#222] bg-[#161616]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-orange-600 rounded-lg flex items-center justify-center">
               <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
            </div>
            <span className="font-bold text-xl tracking-tight">
              AI <span className="gradient-text">Thumbnails</span> Maker
            </span>
          </div>
          <div className="text-sm text-gray-400 hidden sm:block">
            Powered by Gemini
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Create Viral <span className="gradient-text">Thumbnails</span> in Seconds
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Upload your headshot, enter a title, and let our AI create a high-CTR, professional thumbnail tailored to your video's emotion.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-4xl mx-auto mb-8 bg-red-900/20 border border-red-500/50 text-red-200 px-6 py-4 rounded-xl flex items-center">
            <svg className="w-6 h-6 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Form */}
          <div className="order-2 lg:order-1">
             <ThumbnailForm onGenerate={handleGenerate} isGenerating={isGenerating} />
             
             <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                <div className="bg-[#1a1a1a] p-4 rounded-xl border border-[#333]">
                   <div className="text-red-500 font-bold text-xl mb-1">100%</div>
                   <div className="text-xs text-gray-500">Customizable</div>
                </div>
                <div className="bg-[#1a1a1a] p-4 rounded-xl border border-[#333]">
                   <div className="text-orange-500 font-bold text-xl mb-1">16:9</div>
                   <div className="text-xs text-gray-500">Optimized</div>
                </div>
                 <div className="bg-[#1a1a1a] p-4 rounded-xl border border-[#333]">
                   <div className="text-yellow-500 font-bold text-xl mb-1">High</div>
                   <div className="text-xs text-gray-500">CTR Design</div>
                </div>
             </div>
          </div>

          {/* Right Column: Result/Preview */}
          <div className="order-1 lg:order-2 sticky top-24">
             <ThumbnailResult 
                imageUrl={generatedImage} 
                isLoading={isGenerating} 
                onDownload={handleDownload}
                onRegenerate={handleRegenerate}
             />
             
             {/* Tips */}
             {!generatedImage && !isGenerating && (
                <div className="mt-6 text-sm text-gray-500 bg-[#161616] p-4 rounded-xl border border-[#222]">
                    <p className="font-semibold text-gray-400 mb-2">Pro Tips for better results:</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>Use a high-quality headshot with good lighting.</li>
                        <li>Keep the title short (under 6 words) for bigger text.</li>
                        <li>Use emotional words in your title for better facial matching.</li>
                    </ul>
                </div>
             )}
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
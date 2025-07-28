import { useState, useCallback } from 'react';
import { Eye } from 'lucide-react';
import ImageUpload from '@/components/image-upload';
import ImageCrop from '@/components/image-crop';
import LoadingState from '@/components/loading-state';
import AnalysisResults from '@/components/analysis-results';
import { ImageAnalyzer } from '@/lib/image-analysis';
import { MoodAnalyzer } from '@/lib/mood-analyzer';
import type { AnalysisResult } from '@shared/schema';

type AppState = 'capture' | 'crop' | 'analyzing' | 'results';

export default function Home() {
  const [state, setState] = useState<AppState>('capture');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);

  const imageAnalyzer = new ImageAnalyzer();
  const moodAnalyzer = new MoodAnalyzer();

  const handleImageSelect = useCallback(async (imageElement: HTMLImageElement) => {
    // First, show the image for cropping
    setSelectedImageUrl(imageElement.src);
    setState('crop');
  }, []);

  const handleCropComplete = useCallback(async (croppedImageElement: HTMLImageElement) => {
    setState('analyzing');
    
    try {
      // Add a small delay to show loading state
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Analyze the cropped image
      const imageData = await imageAnalyzer.analyzeImage(croppedImageElement);
      const result = moodAnalyzer.analyze(imageData);
      
      setAnalysisResult(result);
      setState('results');
    } catch (error) {
      console.error('Analysis failed:', error);
      setState('capture');
    }
  }, [imageAnalyzer, moodAnalyzer]);

  const handleBackToCrop = useCallback(() => {
    setState('crop');
  }, []);

  const handleNewAnalysis = useCallback(() => {
    setState('capture');
    setAnalysisResult(null);
    setSelectedImageUrl(null);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-slate-900">Room Mood Analyzer</h1>
                <p className="text-sm text-slate-600">Analyze your space's mood and vibes</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* Top Ad Space */}
        <div className="mb-6 h-24 bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center">
          <span className="text-slate-400 text-sm">Advertisement Space - Top Banner</span>
        </div>

        {state === 'capture' && (
          <ImageUpload 
            onImageSelect={handleImageSelect} 
            isAnalyzing={false}
          />
        )}

        {state === 'crop' && selectedImageUrl && (
          <ImageCrop
            imageUrl={selectedImageUrl}
            onCropComplete={handleCropComplete}
            onBack={handleNewAnalysis}
            isAnalyzing={false}
          />
        )}

        {state === 'analyzing' && <LoadingState />}

        {state === 'results' && analysisResult && (
          <AnalysisResults 
            result={analysisResult} 
            onNewAnalysis={handleNewAnalysis}
          />
        )}

        {/* Bottom Ad Space */}
        <div className="mt-6 h-20 bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center">
          <span className="text-slate-400 text-sm">Advertisement Space - Bottom Banner</span>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-slate-600 text-sm">Results are for reference only</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

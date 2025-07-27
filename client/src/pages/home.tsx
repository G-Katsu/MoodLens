import { useState, useCallback } from 'react';
import { Eye, Lock } from 'lucide-react';
import ImageUpload from '@/components/image-upload';
import LoadingState from '@/components/loading-state';
import AnalysisResults from '@/components/analysis-results';
import { ImageAnalyzer } from '@/lib/image-analysis';
import { MoodAnalyzer } from '@/lib/mood-analyzer';
import type { AnalysisResult } from '@shared/schema';

type AppState = 'capture' | 'analyzing' | 'results';

export default function Home() {
  const [state, setState] = useState<AppState>('capture');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const imageAnalyzer = new ImageAnalyzer();
  const moodAnalyzer = new MoodAnalyzer();

  const handleImageSelect = useCallback(async (imageElement: HTMLImageElement) => {
    setState('analyzing');
    
    try {
      // Add a small delay to show loading state
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Analyze the image
      const imageData = await imageAnalyzer.analyzeImage(imageElement);
      const result = moodAnalyzer.analyze(imageData);
      
      setAnalysisResult(result);
      setState('results');
    } catch (error) {
      console.error('Analysis failed:', error);
      setState('capture');
    }
  }, [imageAnalyzer, moodAnalyzer]);

  const handleNewAnalysis = useCallback(() => {
    setState('capture');
    setAnalysisResult(null);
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
                <p className="text-sm text-slate-600">Fun Room Vibes Checker - For Entertainment Only</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {state === 'capture' && (
          <ImageUpload 
            onImageSelect={handleImageSelect} 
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
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-slate-600 text-sm">Just for fun - results are for entertainment only</p>
              <p className="text-slate-500 text-xs mt-1">Everything stays on your device, nothing saved anywhere</p>
            </div>
            <div className="flex items-center space-x-6 text-sm text-slate-600">
              <span className="flex items-center space-x-2">
                <Eye className="w-4 h-4 text-green-600" />
                <span>Your photos stay private</span>
              </span>
              <span className="flex items-center space-x-2">
                <Lock className="w-4 h-4 text-green-600" />
                <span>No tracking</span>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

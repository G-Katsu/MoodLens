import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Image, Lock, X } from 'lucide-react';

interface ImageUploadProps {
  onImageSelect: (imageElement: HTMLImageElement) => Promise<void>;
  isAnalyzing: boolean;
}

export default function ImageUpload({ onImageSelect, isAnalyzing }: ImageUploadProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const handleFileSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file type
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, etc.)');
      return;
    }

    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('Image file is too large. Please select an image under 10MB.');
      return;
    }

    setError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setSelectedImage(result);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (imageRef.current && selectedImage) {
      await onImageSelect(imageRef.current);
    }
  }, [onImageSelect, selectedImage]);

  const handleClearImage = useCallback(() => {
    setSelectedImage(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  const triggerFileSelect = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  if (error) {
    return (
      <Card className="mb-6">
        <CardContent className="p-8 text-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <Upload className="w-8 h-8 text-red-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Upload Error</h3>
              <p className="text-slate-600 mb-4">{error}</p>
              <Button onClick={triggerFileSelect} variant="default">
                Try Again
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mb-6 overflow-hidden">
      <div className="bg-gradient-to-r from-primary to-blue-600 p-6">
        <h2 className="text-2xl font-semibold text-white mb-2">Analyze Your Space</h2>
        <p className="text-blue-100">Upload a photo of any room to get instant psychological insights</p>
      </div>
      
      <CardContent className="p-6">
        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
        
        {/* Image Preview Area */}
        <div className="relative mb-6">
          <div className="aspect-video bg-slate-100 rounded-lg overflow-hidden relative border-2 border-dashed border-slate-300">
            {selectedImage ? (
              <>
                <img 
                  ref={imageRef}
                  src={selectedImage}
                  alt="Room to analyze"
                  className="w-full h-full object-cover"
                  onLoad={() => {
                    // Image is loaded and ready for analysis
                  }}
                />
                
                {/* Clear image button */}
                <Button
                  onClick={handleClearImage}
                  variant="outline"
                  size="sm"
                  className="absolute top-4 right-4 bg-white hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </Button>
                
                {/* Image overlay guides */}
                <div className="absolute inset-4 border-2 border-white border-dashed rounded-lg opacity-50 pointer-events-none"></div>
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                  Room image ready for analysis
                </div>
              </>
            ) : (
              <div 
                className="w-full h-full flex items-center justify-center text-slate-600 cursor-pointer hover:bg-slate-200 transition-colors"
                onClick={triggerFileSelect}
              >
                <div className="text-center">
                  <Upload className="w-16 h-16 mx-auto mb-4 text-slate-400" />
                  <p className="text-lg font-medium text-slate-700 mb-2">Upload Room Photo</p>
                  <p className="text-sm text-slate-500">Click here or drag an image to begin analysis</p>
                  <p className="text-xs text-slate-400 mt-2">Supports JPG, PNG, WebP (max 10MB)</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex gap-3">
            {!selectedImage ? (
              <Button onClick={triggerFileSelect} className="flex items-center space-x-2">
                <Upload className="w-5 h-5" />
                <span>Choose Image</span>
              </Button>
            ) : (
              <Button 
                onClick={handleAnalyze} 
                disabled={isAnalyzing}
                className="bg-accent hover:bg-emerald-600 flex items-center space-x-2"
              >
                <Image className="w-5 h-5" />
                <span>{isAnalyzing ? 'Analyzing...' : 'Analyze Space'}</span>
              </Button>
            )}
            
            {selectedImage && (
              <Button onClick={triggerFileSelect} variant="outline">
                Change Image
              </Button>
            )}
          </div>
          
          <div className="text-sm text-slate-600 bg-slate-100 px-4 py-2 rounded-lg">
            <span className="flex items-center space-x-2">
              <Lock className="w-4 h-4 text-green-600" />
              <span>100% local processing</span>
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
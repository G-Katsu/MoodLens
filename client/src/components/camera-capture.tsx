import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Camera, Video, Lock } from 'lucide-react';

interface CameraCaptureProps {
  onCapture: (videoElement: HTMLVideoElement) => Promise<void>;
  isAnalyzing: boolean;
}

export default function CameraCapture({ onCapture, isAnalyzing }: CameraCaptureProps) {
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const enableCamera = useCallback(async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setCameraEnabled(true);
      }
    } catch (err) {
      console.error('Camera access failed:', err);
      setError('Camera access denied. Please grant camera permission to analyze your space.');
    }
  }, []);

  const handleCapture = useCallback(async () => {
    if (videoRef.current && streamRef.current) {
      await onCapture(videoRef.current);
    }
  }, [onCapture]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setCameraEnabled(false);
  }, []);

  // Cleanup on unmount
  useState(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  });

  if (error) {
    return (
      <Card className="mb-6">
        <CardContent className="p-8 text-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <Camera className="w-8 h-8 text-red-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Camera Access Required</h3>
              <p className="text-slate-600 mb-4">{error}</p>
              <Button onClick={enableCamera} variant="default">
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
        <p className="text-blue-100">Point your camera at any room to get instant psychological insights</p>
      </div>
      
      <CardContent className="p-6">
        {/* Camera Preview Area */}
        <div className="relative mb-6">
          <div className="aspect-video bg-slate-900 rounded-lg overflow-hidden relative">
            <video 
              ref={videoRef}
              className={`w-full h-full object-cover ${cameraEnabled ? 'block' : 'hidden'}`}
              autoPlay 
              muted 
              playsInline
            />
            
            {!cameraEnabled && (
              <div className="w-full h-full flex items-center justify-center text-slate-600">
                <div className="text-center">
                  <Camera className="w-16 h-16 mx-auto mb-4 text-slate-400" />
                  <p className="text-lg font-medium text-slate-700 mb-2">Camera Preview</p>
                  <p className="text-sm text-slate-500">Grant camera permission to begin analysis</p>
                </div>
              </div>
            )}
            
            {/* Camera overlay guides */}
            {cameraEnabled && (
              <>
                <div className="absolute inset-4 border-2 border-white border-dashed rounded-lg opacity-50 pointer-events-none"></div>
                <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                  Frame your room clearly
                </div>
              </>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex gap-3">
            {!cameraEnabled ? (
              <Button onClick={enableCamera} className="flex items-center space-x-2">
                <Video className="w-5 h-5" />
                <span>Enable Camera</span>
              </Button>
            ) : (
              <Button 
                onClick={handleCapture} 
                disabled={isAnalyzing}
                className="bg-accent hover:bg-emerald-600 flex items-center space-x-2"
              >
                <Camera className="w-5 h-5" />
                <span>{isAnalyzing ? 'Analyzing...' : 'Analyze Space'}</span>
              </Button>
            )}
            
            {cameraEnabled && (
              <Button onClick={stopCamera} variant="outline">
                Stop Camera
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

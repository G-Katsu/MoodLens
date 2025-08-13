import { useState, useRef, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Crop, RotateCcw } from 'lucide-react';

interface ImageCropProps {
  imageUrl: string;
  onCropComplete: (croppedImageElement: HTMLImageElement) => Promise<void>;
  onBack: () => void;
  isAnalyzing: boolean;
}

interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

export default function ImageCrop({ imageUrl, onCropComplete, onBack, isAnalyzing }: ImageCropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [cropArea, setCropArea] = useState<CropArea>({ x: 0, y: 0, width: 200, height: 200 });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [imageLoaded, setImageLoaded] = useState(false);

  // Initialize crop area when image loads
  useEffect(() => {
    if (imageLoaded && containerRef.current) {
      const container = containerRef.current;
      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;
      
      // Set initial crop area to center 40% of the image
      const size = Math.min(containerWidth, containerHeight) * 0.4;
      setCropArea({
        x: (containerWidth - size) / 2,
        y: (containerHeight - size) / 2,
        width: size,
        height: size
      });
    }
  }, [imageLoaded]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if clicking on resize handle (bottom-right corner)
    const resizeHandleSize = 20;
    const isOnResizeHandle = 
      x >= cropArea.x + cropArea.width - resizeHandleSize &&
      x <= cropArea.x + cropArea.width &&
      y >= cropArea.y + cropArea.height - resizeHandleSize &&
      y <= cropArea.y + cropArea.height;

    if (isOnResizeHandle) {
      setIsResizing(true);
      setDragStart({ x, y });
    } else if (
      x >= cropArea.x &&
      x <= cropArea.x + cropArea.width &&
      y >= cropArea.y &&
      y <= cropArea.y + cropArea.height
    ) {
      setIsDragging(true);
      setDragStart({ x: x - cropArea.x, y: y - cropArea.y });
    }
  }, [cropArea]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (isResizing) {
      const newWidth = Math.max(50, x - cropArea.x);
      const newHeight = Math.max(50, y - cropArea.y);
      const size = Math.min(newWidth, newHeight); // Keep square
      
      setCropArea(prev => ({
        ...prev,
        width: Math.min(size, rect.width - prev.x),
        height: Math.min(size, rect.height - prev.y)
      }));
    } else if (isDragging) {
      const newX = Math.max(0, Math.min(x - dragStart.x, rect.width - cropArea.width));
      const newY = Math.max(0, Math.min(y - dragStart.y, rect.height - cropArea.height));
      
      setCropArea(prev => ({
        ...prev,
        x: newX,
        y: newY
      }));
    }
  }, [isDragging, isResizing, dragStart, cropArea]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsResizing(false);
  }, []);

  const cropAndAnalyze = useCallback(async () => {
    if (!imageRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imageRef.current;
    const container = containerRef.current;
    if (!container) return;

    // Calculate the actual image coordinates
    const imageRect = img.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    // This is the offset of the image inside the container due to 'object-contain'
    const offsetX = imageRect.left - containerRect.left;
    const offsetY = imageRect.top - containerRect.top;
    
    const scaleX = img.naturalWidth / imageRect.width;
    const scaleY = img.naturalHeight / imageRect.height;
    
    // Adjust crop area coordinates to be relative to the image, not the container
    const relativeCropX = cropArea.x - offsetX;
    const relativeCropY = cropArea.y - offsetY;

    const cropX = relativeCropX * scaleX;
    const cropY = relativeCropY * scaleY;
    const cropWidth = cropArea.width * scaleX;
    const cropHeight = cropArea.height * scaleY;

    // Set canvas size to crop area
    canvas.width = cropWidth;
    canvas.height = cropHeight;

    // Draw the cropped portion
    ctx.drawImage(
      img,
      cropX, cropY, cropWidth, cropHeight,
      0, 0, cropWidth, cropHeight
    );

    // Create a new image element from the canvas
    const croppedImg = new Image();
    croppedImg.onload = () => {
      onCropComplete(croppedImg);
    };
    croppedImg.src = canvas.toDataURL();
  }, [cropArea, onCropComplete]);

  return (
    <Card className="mb-6 overflow-hidden">
      <div className="bg-gradient-to-r from-primary to-blue-600 p-6">
        <h2 className="text-2xl font-semibold text-white mb-2">Select Area to Analyze</h2>
        <p className="text-blue-100">Drag and resize the square to choose which part of your room to analyze</p>
      </div>
      
      <CardContent className="p-6">
        {/* Ad Space - Top */}
        <div className="mb-4 h-20 bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center">
          <span className="text-slate-400 text-sm">Advertisement Space</span>
        </div>

        {/* Image with crop overlay */}
        <div 
          ref={containerRef}
          className="relative mb-6 select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <img 
            ref={imageRef}
            src={imageUrl}
            alt="Room to analyze"
            className="w-full h-auto max-h-96 object-contain rounded-lg"
            onLoad={() => setImageLoaded(true)}
            draggable={false}
          />
          
          {imageLoaded && (
            <>
              {/* Overlay to darken non-selected areas */}
              <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg pointer-events-none">
                {/* Clear area for crop selection */}
                <div 
                  className="absolute bg-transparent"
                  style={{
                    left: cropArea.x,
                    top: cropArea.y,
                    width: cropArea.width,
                    height: cropArea.height,
                    boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.4)'
                  }}
                />
              </div>
              
              {/* Crop selection box */}
              <div
                className="absolute border-2 border-white border-dashed cursor-move"
                style={{
                  left: cropArea.x,
                  top: cropArea.y,
                  width: cropArea.width,
                  height: cropArea.height
                }}
              >
                {/* Resize handle */}
                <div 
                  className="absolute -bottom-2 -right-2 w-4 h-4 bg-white border border-gray-400 cursor-se-resize"
                />
                
                {/* Helper text */}
                <div className="absolute -top-8 left-0 bg-white px-2 py-1 rounded text-xs text-gray-700 whitespace-nowrap">
                  Drag to move • Resize from corner
                </div>
              </div>
            </>
          )}
        </div>

        {/* Hidden canvas for cropping */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex gap-3">
            <Button onClick={onBack} variant="outline">
              <RotateCcw className="w-4 h-4 mr-2" />
              Change Photo
            </Button>
            
            <Button 
              onClick={cropAndAnalyze}
              disabled={isAnalyzing || !imageLoaded}
              className="bg-accent hover:bg-emerald-600"
            >
              <Crop className="w-4 h-4 mr-2" />
              {isAnalyzing ? 'Analyzing...' : 'Analyze Selected Area'}
            </Button>
          </div>
        </div>

        {/* Ad Space - Bottom */}
        <div className="mt-4 h-16 bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center">
          <span className="text-slate-400 text-sm">Advertisement Space</span>
        </div>
      </CardContent>
    </Card>
  );
}
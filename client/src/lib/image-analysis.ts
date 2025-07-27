import type { ImageData } from "@shared/schema";

export class ImageAnalyzer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d')!;
  }

  async analyzeImage(imageElement: HTMLImageElement): Promise<ImageData> {
    // Set canvas size to match image
    this.canvas.width = imageElement.naturalWidth || imageElement.width;
    this.canvas.height = imageElement.naturalHeight || imageElement.height;

    // Draw image to canvas
    this.ctx.drawImage(imageElement, 0, 0);

    // Get image data
    const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
    const data = imageData.data;

    // Analyze image properties
    const colorTemperature = this.calculateColorTemperature(data);
    const brightness = this.calculateBrightness(data);
    const visualComplexity = this.calculateVisualComplexity(data, this.canvas.width, this.canvas.height);
    const dominantColors = this.getDominantColors(data);
    const averageColor = this.getAverageColor(data);

    return {
      colorTemperature,
      brightness,
      visualComplexity,
      dominantColors,
      averageColor
    };
  }

  private calculateColorTemperature(data: Uint8ClampedArray): number {
    let totalR = 0, totalG = 0, totalB = 0;
    const pixelCount = data.length / 4;

    for (let i = 0; i < data.length; i += 4) {
      totalR += data[i];
      totalG += data[i + 1];
      totalB += data[i + 2];
    }

    const avgR = totalR / pixelCount;
    const avgG = totalG / pixelCount;
    const avgB = totalB / pixelCount;

    // Calculate color temperature based on RGB ratios
    // Warmer colors have higher red/yellow, cooler have higher blue
    const warmthRatio = (avgR + avgG * 0.7) / (avgB + 1);
    
    // Map to Kelvin scale (approximately)
    // Higher warmth ratio = lower Kelvin (warmer)
    const kelvin = Math.max(2000, Math.min(8000, 6500 - (warmthRatio - 1) * 1500));
    
    return Math.round(kelvin);
  }

  private calculateBrightness(data: Uint8ClampedArray): number {
    let totalLuminance = 0;
    const pixelCount = data.length / 4;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      // Calculate luminance using standard formula
      const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
      totalLuminance += luminance;
    }

    return totalLuminance / pixelCount;
  }

  private calculateVisualComplexity(data: Uint8ClampedArray, width: number, height: number): number {
    // Simple edge detection to measure visual complexity
    let edgeCount = 0;
    const threshold = 30;

    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const centerIndex = (y * width + x) * 4;
        const centerLuminance = this.getLuminance(data, centerIndex);
        
        // Check 8 surrounding pixels
        const directions = [
          [-1, -1], [-1, 0], [-1, 1],
          [0, -1],           [0, 1],
          [1, -1],  [1, 0],  [1, 1]
        ];

        let maxDifference = 0;
        for (const [dx, dy] of directions) {
          const neighborIndex = ((y + dy) * width + (x + dx)) * 4;
          const neighborLuminance = this.getLuminance(data, neighborIndex);
          const difference = Math.abs(centerLuminance - neighborLuminance);
          maxDifference = Math.max(maxDifference, difference);
        }

        if (maxDifference > threshold) {
          edgeCount++;
        }
      }
    }

    // Normalize complexity to 0-100 scale
    const totalPixels = width * height;
    return Math.min(100, (edgeCount / totalPixels) * 1000);
  }

  private getDominantColors(data: Uint8ClampedArray): Array<{r: number, g: number, b: number, percentage: number}> {
    const colorMap = new Map<string, number>();
    const pixelCount = data.length / 4;

    // Sample every 10th pixel for performance
    for (let i = 0; i < data.length; i += 40) {
      const r = Math.floor(data[i] / 32) * 32;
      const g = Math.floor(data[i + 1] / 32) * 32;
      const b = Math.floor(data[i + 2] / 32) * 32;
      
      const colorKey = `${r},${g},${b}`;
      colorMap.set(colorKey, (colorMap.get(colorKey) || 0) + 1);
    }

    // Sort colors by frequency and get top 5
    const sortedColors = Array.from(colorMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    const totalSamples = pixelCount / 10;
    
    return sortedColors.map(([colorKey, count]) => {
      const [r, g, b] = colorKey.split(',').map(Number);
      return {
        r, g, b,
        percentage: (count / totalSamples) * 100
      };
    });
  }

  private getAverageColor(data: Uint8ClampedArray): {r: number, g: number, b: number} {
    let totalR = 0, totalG = 0, totalB = 0;
    const pixelCount = data.length / 4;

    for (let i = 0; i < data.length; i += 4) {
      totalR += data[i];
      totalG += data[i + 1];
      totalB += data[i + 2];
    }

    return {
      r: Math.round(totalR / pixelCount),
      g: Math.round(totalG / pixelCount),
      b: Math.round(totalB / pixelCount)
    };
  }

  private getLuminance(data: Uint8ClampedArray, index: number): number {
    const r = data[index];
    const g = data[index + 1];
    const b = data[index + 2];
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }
}

import { z } from "zod";

// Analysis result types
export const analysisResultSchema = z.object({
  energy: z.number().min(0).max(100),
  focus: z.number().min(0).max(100),
  creativity: z.number().min(0).max(100),
  relaxation: z.number().min(0).max(100),
  energyDescription: z.string(),
  focusDescription: z.string(),
  creativityDescription: z.string(),
  relaxationDescription: z.string(),
  colorTemp: z.string(),
  brightness: z.string(),
  complexity: z.string(),
  dominantColors: z.array(z.string()),
  psychologicalFactors: z.array(z.object({
    type: z.string(),
    description: z.string(),
    color: z.string()
  })),
  recommendations: z.array(z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum(['success', 'warning', 'info', 'improvement'])
  })),
  bestUseCases: z.array(z.string())
});

export const imageDataSchema = z.object({
  colorTemperature: z.number(),
  brightness: z.number(),
  visualComplexity: z.number(),
  dominantColors: z.array(z.object({
    r: z.number(),
    g: z.number(),
    b: z.number(),
    percentage: z.number()
  })),
  averageColor: z.object({
    r: z.number(),
    g: z.number(),
    b: z.number()
  })
});

export type AnalysisResult = z.infer<typeof analysisResultSchema>;
export type ImageData = z.infer<typeof imageDataSchema>;

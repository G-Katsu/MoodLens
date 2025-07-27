import type { ImageData, AnalysisResult } from "@shared/schema";

export class MoodAnalyzer {
  analyze(imageData: ImageData): AnalysisResult {
    const energy = this.calculateEnergy(imageData);
    const focus = this.calculateFocus(imageData);
    const creativity = this.calculateCreativity(imageData);
    const relaxation = this.calculateRelaxation(imageData);

    return {
      energy,
      focus,
      creativity,
      relaxation,
      energyDescription: this.getEnergyDescription(energy, imageData),
      focusDescription: this.getFocusDescription(focus, imageData),
      creativityDescription: this.getCreativityDescription(creativity, imageData),
      relaxationDescription: this.getRelaxationDescription(relaxation, imageData),
      colorTemp: this.getColorTempDescription(imageData.colorTemperature),
      brightness: this.getBrightnessDescription(imageData.brightness),
      complexity: this.getComplexityDescription(imageData.visualComplexity),
      dominantColors: this.getDominantColorHexes(imageData.dominantColors),
      psychologicalFactors: this.getPsychologicalFactors(imageData),
      recommendations: this.getRecommendations(energy, focus, creativity, relaxation, imageData),
      bestUseCases: this.getBestUseCases(energy, focus, creativity, relaxation)
    };
  }

  private calculateEnergy(imageData: ImageData): number {
    let score = 0;

    // Brightness contributes to energy (0-40 points)
    score += Math.min(40, (imageData.brightness / 255) * 40);

    // Warm colors increase energy (0-30 points)
    if (imageData.colorTemperature < 4000) {
      score += 30 - ((imageData.colorTemperature - 2000) / 2000) * 10;
    } else {
      score += 20 - ((imageData.colorTemperature - 4000) / 4000) * 20;
    }

    // High visual complexity can increase energy (0-30 points)
    score += Math.min(30, imageData.visualComplexity * 0.3);

    return Math.round(Math.min(100, score));
  }

  private calculateFocus(imageData: ImageData): number {
    let score = 50; // Base score

    // Moderate brightness is best for focus
    const optimalBrightness = 150;
    const brightnessDeviation = Math.abs(imageData.brightness - optimalBrightness);
    score += Math.max(-25, 25 - (brightnessDeviation / 50) * 25);

    // Lower visual complexity improves focus
    score += Math.max(-30, 30 - imageData.visualComplexity * 0.6);

    // Slightly cool colors improve focus
    if (imageData.colorTemperature >= 4500 && imageData.colorTemperature <= 6500) {
      score += 15;
    } else {
      score -= 10;
    }

    return Math.round(Math.max(0, Math.min(100, score)));
  }

  private calculateCreativity(imageData: ImageData): number {
    let score = 0;

    // Visual complexity enhances creativity (0-40 points)
    score += Math.min(40, imageData.visualComplexity * 0.4);

    // Warm colors inspire creativity (0-35 points)
    if (imageData.colorTemperature < 4500) {
      score += 35 - ((imageData.colorTemperature - 2000) / 2500) * 15;
    } else {
      score += 20;
    }

    // Color diversity enhances creativity (0-25 points)
    const colorDiversity = imageData.dominantColors.length * 5;
    score += Math.min(25, colorDiversity);

    return Math.round(Math.min(100, score));
  }

  private calculateRelaxation(imageData: ImageData): number {
    let score = 0;

    // Lower brightness promotes relaxation (0-35 points)
    score += Math.max(0, 35 - (imageData.brightness / 255) * 35);

    // Cool colors promote relaxation (0-35 points)
    if (imageData.colorTemperature > 5000) {
      score += 35 - ((imageData.colorTemperature - 5000) / 3000) * 15;
    } else {
      score += 20;
    }

    // Lower visual complexity promotes relaxation (0-30 points)
    score += Math.max(0, 30 - imageData.visualComplexity * 0.6);

    return Math.round(Math.min(100, score));
  }

  private getEnergyDescription(energy: number, imageData: ImageData): string {
    if (energy >= 75) {
      return `High stimulation from ${imageData.colorTemperature < 4000 ? 'warm' : 'bright'} lighting creates an energizing environment.`;
    } else if (energy >= 50) {
      return `Moderate energy levels from balanced lighting and color temperature.`;
    } else {
      return `Low energy environment due to ${imageData.brightness < 100 ? 'dim lighting' : 'cool color tones'}.`;
    }
  }

  private getFocusDescription(focus: number, imageData: ImageData): string {
    if (focus >= 75) {
      return `Excellent conditions for concentration with optimal lighting and minimal distractions.`;
    } else if (focus >= 50) {
      return `Decent focus conditions, though ${imageData.visualComplexity > 50 ? 'visual complexity may create some distraction' : 'lighting could be optimized'}.`;
    } else {
      return `Challenging focus environment due to ${imageData.visualComplexity > 70 ? 'high visual complexity' : 'suboptimal lighting conditions'}.`;
    }
  }

  private getCreativityDescription(creativity: number, imageData: ImageData): string {
    if (creativity >= 75) {
      return `Rich visual complexity and varied textures stimulate innovative thinking and brainstorming.`;
    } else if (creativity >= 50) {
      return `Moderate creative potential with ${imageData.visualComplexity > 40 ? 'some visual interest' : 'room for more inspiring elements'}.`;
    } else {
      return `Limited creative stimulation due to low visual complexity and monotonous color palette.`;
    }
  }

  private getRelaxationDescription(relaxation: number, imageData: ImageData): string {
    if (relaxation >= 75) {
      return `Highly calming environment with soft lighting and peaceful color tones.`;
    } else if (relaxation >= 50) {
      return `Moderately relaxing space with potential for improvement through lighting adjustments.`;
    } else {
      return `${imageData.brightness > 200 ? 'Bright lighting' : 'High visual complexity'} reduces the calming potential of this space.`;
    }
  }

  private getColorTempDescription(colorTemp: number): string {
    if (colorTemp < 3000) return `Very Warm (${colorTemp}K)`;
    if (colorTemp < 4000) return `Warm (${colorTemp}K)`;
    if (colorTemp < 5000) return `Neutral (${colorTemp}K)`;
    if (colorTemp < 6500) return `Cool (${colorTemp}K)`;
    return `Very Cool (${colorTemp}K)`;
  }

  private getBrightnessDescription(brightness: number): string {
    const lux = Math.round(brightness * 40); // Approximate lux calculation
    if (brightness < 50) return `Low (${lux} lux)`;
    if (brightness < 150) return `Moderate (${lux} lux)`;
    if (brightness < 200) return `High (${lux} lux)`;
    return `Very High (${lux} lux)`;
  }

  private getComplexityDescription(complexity: number): string {
    if (complexity < 20) return 'Low';
    if (complexity < 40) return 'Moderate-Low';
    if (complexity < 60) return 'Moderate';
    if (complexity < 80) return 'Moderate-High';
    return 'High';
  }

  private getDominantColorHexes(colors: Array<{r: number, g: number, b: number, percentage: number}>): string[] {
    return colors.slice(0, 3).map(color => 
      `#${color.r.toString(16).padStart(2, '0')}${color.g.toString(16).padStart(2, '0')}${color.b.toString(16).padStart(2, '0')}`
    );
  }

  private getPsychologicalFactors(imageData: ImageData): Array<{type: string, description: string, color: string}> {
    const factors = [];

    // Circadian response
    if (imageData.colorTemperature < 4000) {
      factors.push({
        type: 'Circadian Response',
        description: 'Warm lighting may reduce alertness in late afternoon but creates cozy atmosphere.',
        color: 'blue'
      });
    } else {
      factors.push({
        type: 'Circadian Response',
        description: 'Cool lighting supports alertness and concentration during work hours.',
        color: 'blue'
      });
    }

    // Cognitive load
    if (imageData.visualComplexity > 60) {
      factors.push({
        type: 'Cognitive Load',
        description: 'High visual complexity may overwhelm cognitive resources during focused tasks.',
        color: 'purple'
      });
    } else {
      factors.push({
        type: 'Cognitive Load',
        description: 'Moderate visual complexity engages attention without overwhelming cognitive resources.',
        color: 'purple'
      });
    }

    // Mood influence
    if (imageData.colorTemperature < 4500) {
      factors.push({
        type: 'Mood Influence',
        description: 'Warm colors promote social interaction and positive emotional states.',
        color: 'green'
      });
    } else {
      factors.push({
        type: 'Mood Influence',
        description: 'Cool colors promote calm focus and analytical thinking.',
        color: 'green'
      });
    }

    return factors;
  }

  private getRecommendations(energy: number, focus: number, creativity: number, relaxation: number, imageData: ImageData): Array<{title: string, description: string, type: 'success' | 'warning' | 'info' | 'improvement'}> {
    const recommendations = [];

    // Energy-based recommendations
    if (energy >= 75) {
      recommendations.push({
        title: 'Perfect for Active Work',
        description: 'High energy levels make this ideal for collaborative tasks and brainstorming sessions.',
        type: 'success' as const
      });
    } else if (energy < 40) {
      recommendations.push({
        title: 'Add Energizing Elements',
        description: 'Consider brighter task lighting or warmer color accents to boost energy levels.',
        type: 'improvement' as const
      });
    }

    // Focus-based recommendations
    if (focus >= 70) {
      recommendations.push({
        title: 'Excellent for Detail Work',
        description: 'Optimal conditions for tasks requiring sustained concentration and precision.',
        type: 'success' as const
      });
    } else if (focus < 50) {
      recommendations.push({
        title: 'Reduce Visual Distractions',
        description: 'Clear some visual elements from view to minimize cognitive load during focused tasks.',
        type: 'improvement' as const
      });
    }

    // Creativity-based recommendations
    if (creativity >= 75) {
      recommendations.push({
        title: 'Ideal for Creative Work',
        description: 'Rich visual environment stimulates innovative thinking and artistic inspiration.',
        type: 'success' as const
      });
    }

    // Brightness recommendations
    if (imageData.brightness < 100) {
      recommendations.push({
        title: 'Add Task Lighting',
        description: 'Supplement ambient lighting with focused desk lighting for detailed work.',
        type: 'info' as const
      });
    } else if (imageData.brightness > 220) {
      recommendations.push({
        title: 'Consider Softer Lighting',
        description: 'Very bright lighting may cause eye strain during extended work sessions.',
        type: 'warning' as const
      });
    }

    return recommendations;
  }

  private getBestUseCases(energy: number, focus: number, creativity: number, relaxation: number): string[] {
    const useCases = [];

    if (energy >= 70) {
      useCases.push('Team collaboration', 'Active meetings');
    }
    if (focus >= 70) {
      useCases.push('Detail work', 'Studying');
    }
    if (creativity >= 70) {
      useCases.push('Creative brainstorming', 'Artistic work');
    }
    if (relaxation >= 70) {
      useCases.push('Meditation', 'Rest breaks');
    }
    if (energy >= 60 && creativity >= 60) {
      useCases.push('Social activities');
    }

    return useCases.length > 0 ? useCases : ['General workspace'];
  }
}

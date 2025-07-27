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

    // Research-based brightness contribution (0-35 points)
    // Optimal energy at 500+ lux (brightness ~125-255 range)
    const brightnessRatio = imageData.brightness / 255;
    if (brightnessRatio >= 0.5) { // Above 500 lux equivalent
      score += 35;
    } else {
      score += brightnessRatio * 70; // Linear scaling below optimal
    }

    // Color temperature effects based on circadian research (0-35 points)
    if (imageData.colorTemperature >= 5000 && imageData.colorTemperature <= 6500) {
      // Cool white enhances alertness and energy
      score += 35;
    } else if (imageData.colorTemperature >= 3000 && imageData.colorTemperature < 5000) {
      // Neutral range provides moderate energy
      score += 25;
    } else if (imageData.colorTemperature < 3000) {
      // Warm colors reduce energy but increase comfort
      score += 15;
    } else {
      // Very cool (>6500K) may cause stress
      score += 20;
    }

    // Visual complexity impact on arousal (0-30 points)
    // Moderate complexity increases arousal, excessive complexity causes stress
    if (imageData.visualComplexity >= 30 && imageData.visualComplexity <= 60) {
      score += 30;
    } else if (imageData.visualComplexity < 30) {
      score += imageData.visualComplexity;
    } else {
      // Excessive complexity reduces energy due to cognitive overload
      score += Math.max(10, 30 - (imageData.visualComplexity - 60) * 0.5);
    }

    return Math.round(Math.min(100, score));
  }

  private calculateFocus(imageData: ImageData): number {
    let score = 0;

    // Research-based optimal illuminance for focus (0-40 points)
    // 3000K + 750 lux = lowest mental workload and highest comfort
    const brightnessRatio = imageData.brightness / 255;
    const optimalRange = brightnessRatio >= 0.6 && brightnessRatio <= 0.95; // 750 lux equivalent range
    if (optimalRange) {
      score += 40;
    } else if (brightnessRatio >= 0.4 && brightnessRatio < 1.0) {
      // Moderate brightness still supports focus
      score += 30;
    } else if (brightnessRatio < 0.4) {
      // Too dim for optimal focus
      score += brightnessRatio * 50;
    } else {
      // Too bright may cause glare
      score += 25;
    }

    // Color temperature for cognitive performance (0-35 points)
    if (imageData.colorTemperature >= 3000 && imageData.colorTemperature <= 4000) {
      // Research shows 3000K optimal for cognitive performance
      score += 35;
    } else if (imageData.colorTemperature >= 4000 && imageData.colorTemperature <= 5500) {
      // Neutral white still good for focus
      score += 30;
    } else if (imageData.colorTemperature >= 5500 && imageData.colorTemperature <= 6500) {
      // Cool white enhances alertness but may increase cognitive load
      score += 25;
    } else {
      // Outside optimal ranges
      score += 15;
    }

    // Visual complexity and cognitive load (0-25 points)
    // Research shows visual complexity increases cognitive load and reduces focus
    if (imageData.visualComplexity <= 20) {
      // Low complexity supports sustained attention
      score += 25;
    } else if (imageData.visualComplexity <= 40) {
      // Moderate complexity acceptable
      score += 20;
    } else if (imageData.visualComplexity <= 60) {
      // Higher complexity begins to interfere
      score += 10;
    } else {
      // High complexity significantly impairs focus
      score += Math.max(0, 10 - (imageData.visualComplexity - 60) * 0.2);
    }

    return Math.round(Math.min(100, score));
  }

  private calculateCreativity(imageData: ImageData): number {
    let score = 0;

    // Research-based visual complexity for creativity (0-40 points)
    // Moderate complexity stimulates creativity, excessive complexity overwhelms
    if (imageData.visualComplexity >= 40 && imageData.visualComplexity <= 70) {
      // Optimal range for creative stimulation
      score += 40;
    } else if (imageData.visualComplexity >= 25 && imageData.visualComplexity < 40) {
      // Lower complexity still supports some creativity
      score += 30;
    } else if (imageData.visualComplexity > 70 && imageData.visualComplexity <= 85) {
      // High complexity can inspire but may overwhelm
      score += 25;
    } else if (imageData.visualComplexity < 25) {
      // Too simple for creative inspiration
      score += imageData.visualComplexity * 0.8;
    } else {
      // Excessive complexity causes cognitive overload
      score += Math.max(10, 25 - (imageData.visualComplexity - 85) * 0.5);
    }

    // Color temperature effects on creativity (0-35 points)
    if (imageData.colorTemperature >= 2700 && imageData.colorTemperature <= 3500) {
      // Warm light promotes creative thinking and social interaction
      score += 35;
    } else if (imageData.colorTemperature >= 3500 && imageData.colorTemperature <= 4500) {
      // Neutral warm supports creativity
      score += 30;
    } else if (imageData.colorTemperature >= 4500 && imageData.colorTemperature <= 5500) {
      // Neutral to cool reduces creative inspiration
      score += 20;
    } else {
      // Very cool or very warm may inhibit creativity
      score += 15;
    }

    // Color diversity and visual richness (0-25 points)
    // Diverse colors enhance creative inspiration
    const colorCount = imageData.dominantColors.length;
    if (colorCount >= 4) {
      score += 25; // Rich color palette
    } else if (colorCount >= 3) {
      score += 20; // Good variety
    } else if (colorCount >= 2) {
      score += 15; // Some variety
    } else {
      score += 10; // Monochromatic may limit inspiration
    }

    return Math.round(Math.min(100, score));
  }

  private calculateRelaxation(imageData: ImageData): number {
    let score = 0;

    // Research-based lighting for relaxation (0-35 points)
    // Dim, warm lighting promotes relaxation and stress reduction
    const brightnessRatio = imageData.brightness / 255;
    if (brightnessRatio <= 0.3) {
      // Low lighting optimal for relaxation
      score += 35;
    } else if (brightnessRatio <= 0.5) {
      // Moderate lighting still promotes relaxation
      score += 25;
    } else if (brightnessRatio <= 0.7) {
      // Higher lighting reduces relaxation
      score += 15;
    } else {
      // Bright lighting inhibits relaxation
      score += Math.max(5, 15 - (brightnessRatio - 0.7) * 30);
    }

    // Color temperature for relaxation and stress reduction (0-40 points)
    if (imageData.colorTemperature >= 2000 && imageData.colorTemperature <= 3000) {
      // Very warm light optimal for relaxation and evening comfort
      score += 40;
    } else if (imageData.colorTemperature >= 3000 && imageData.colorTemperature <= 3500) {
      // Warm light still promotes relaxation
      score += 35;
    } else if (imageData.colorTemperature >= 3500 && imageData.colorTemperature <= 4500) {
      // Neutral warm acceptable for relaxation
      score += 25;
    } else if (imageData.colorTemperature >= 4500 && imageData.colorTemperature <= 6000) {
      // Cool light reduces relaxation
      score += 15;
    } else {
      // Very cool light may increase stress and alertness
      score += 5;
    }

    // Visual complexity and cognitive rest (0-25 points)
    // Lower complexity reduces cognitive load and promotes mental rest
    if (imageData.visualComplexity <= 15) {
      // Very low complexity optimal for relaxation
      score += 25;
    } else if (imageData.visualComplexity <= 30) {
      // Low complexity still supportive
      score += 20;
    } else if (imageData.visualComplexity <= 45) {
      // Moderate complexity reduces relaxation
      score += 15;
    } else if (imageData.visualComplexity <= 60) {
      // Higher complexity inhibits relaxation
      score += 10;
    } else {
      // High complexity creates cognitive stress
      score += Math.max(0, 10 - (imageData.visualComplexity - 60) * 0.2);
    }

    return Math.round(Math.min(100, score));
  }

  private getEnergyDescription(energy: number, imageData: ImageData): string {
    if (energy >= 75) {
      return `Optimal circadian stimulation and luminance levels promote alertness and physiological arousal.`;
    } else if (energy >= 50) {
      return `Moderate illuminance supports daytime cognitive performance with balanced circadian response.`;
    } else {
      return `Sub-optimal lighting conditions may reduce circadian activation and cortisol production.`;
    }
  }

  private getFocusDescription(focus: number, imageData: ImageData): string {
    if (focus >= 75) {
      return `Optimal conditions for sustained attention with minimal cognitive load and appropriate luminance.`;
    } else if (focus >= 50) {
      return `Moderate cognitive environment, though ${imageData.visualComplexity > 50 ? 'visual complexity may increase mental workload' : 'illuminance parameters could be optimized'}.`;
    } else {
      return `High cognitive load environment due to ${imageData.visualComplexity > 70 ? 'excessive visual complexity overwhelming attentional resources' : 'suboptimal photometric conditions'}.`;
    }
  }

  private getCreativityDescription(creativity: number, imageData: ImageData): string {
    if (creativity >= 75) {
      return `Optimal visual complexity and warm illumination promote divergent thinking and enhanced ideational fluency.`;
    } else if (creativity >= 50) {
      return `Moderate environmental stimulation supports creative cognition with ${imageData.visualComplexity > 40 ? 'adequate perceptual variety' : 'potential for enhanced visual richness'}.`;
    } else {
      return `Reduced creative potential due to insufficient environmental complexity and limited chromatic diversity.`;
    }
  }

  private getRelaxationDescription(relaxation: number, imageData: ImageData): string {
    if (relaxation >= 75) {
      return `Optimal restorative environment with appropriate illuminance and warm photometry for stress reduction.`;
    } else if (relaxation >= 50) {
      return `Moderately restorative space with potential for enhanced relaxation through photometric optimization.`;
    } else {
      return `${imageData.brightness > 200 ? 'Excessive luminance levels' : 'High perceptual complexity'} may increase physiological arousal and cortisol response.`;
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

    // Circadian regulation based on research
    if (imageData.colorTemperature < 3000) {
      factors.push({
        type: 'Circadian Regulation',
        description: 'Warm CCT (correlated color temperature) reduces melatonin suppression and supports evening relaxation.',
        color: 'blue'
      });
    } else if (imageData.colorTemperature >= 5000) {
      factors.push({
        type: 'Circadian Regulation',
        description: 'Cool CCT enhances circadian stimulus and cortisol production for daytime alertness.',
        color: 'blue'
      });
    } else {
      factors.push({
        type: 'Circadian Regulation',
        description: 'Neutral CCT provides balanced circadian response without excessive melatonin suppression.',
        color: 'blue'
      });
    }

    // Cognitive load theory application
    if (imageData.visualComplexity > 70) {
      factors.push({
        type: 'Attentional Demand',
        description: 'High perceptual complexity increases extraneous cognitive load and may impair working memory performance.',
        color: 'purple'
      });
    } else if (imageData.visualComplexity > 40) {
      factors.push({
        type: 'Attentional Demand',
        description: 'Moderate visual complexity provides optimal germane cognitive load for engagement without overload.',
        color: 'purple'
      });
    } else {
      factors.push({
        type: 'Attentional Demand',
        description: 'Low perceptual complexity minimizes intrinsic cognitive load and supports sustained attention.',
        color: 'purple'
      });
    }

    // Affective response and stress physiology
    const brightnessRatio = imageData.brightness / 255;
    if (brightnessRatio > 0.8) {
      factors.push({
        type: 'Stress Response',
        description: 'High illuminance may trigger physiological arousal and increase cortisol levels in stress-sensitive individuals.',
        color: 'green'
      });
    } else if (imageData.colorTemperature < 3500 && brightnessRatio < 0.4) {
      factors.push({
        type: 'Stress Response',
        description: 'Warm, dim lighting activates parasympathetic nervous system and promotes stress recovery.',
        color: 'green'
      });
    } else {
      factors.push({
        type: 'Stress Response',
        description: 'Balanced photometric conditions support homeostatic regulation and emotional stability.',
        color: 'green'
      });
    }

    return factors;
  }

  private getRecommendations(energy: number, focus: number, creativity: number, relaxation: number, imageData: ImageData): Array<{title: string, description: string, type: 'success' | 'warning' | 'info' | 'improvement'}> {
    const recommendations = [];
    const brightnessRatio = imageData.brightness / 255;

    // Research-based illuminance recommendations
    if (brightnessRatio < 0.4) {
      recommendations.push({
        title: 'Increase Illuminance to 750 Lux',
        description: 'Research shows 750 lux with 3000K CCT provides lowest mental workload and optimal cognitive performance.',
        type: 'improvement' as const
      });
    } else if (brightnessRatio > 0.9) {
      recommendations.push({
        title: 'Reduce Glare and Excessive Luminance',
        description: 'High illuminance (>1000 lux) may increase physiological stress and cortisol response.',
        type: 'warning' as const
      });
    }

    // Color temperature optimization
    if (imageData.colorTemperature < 2500) {
      recommendations.push({
        title: 'Optimize CCT for Circadian Health',
        description: 'Very warm lighting (<2500K) may suppress daytime cortisol and reduce cognitive alertness.',
        type: 'info' as const
      });
    } else if (imageData.colorTemperature > 6500) {
      recommendations.push({
        title: 'Moderate Cool Light Exposure',
        description: 'Excessive blue light (>6500K) may increase stress response and emotional arousal.',
        type: 'warning' as const
      });
    }

    // Cognitive load management
    if (imageData.visualComplexity > 70) {
      recommendations.push({
        title: 'Reduce Perceptual Complexity',
        description: 'High visual complexity increases extraneous cognitive load. Simplify visual elements to enhance working memory capacity.',
        type: 'improvement' as const
      });
    } else if (imageData.visualComplexity < 20 && creativity < 50) {
      recommendations.push({
        title: 'Add Visual Interest for Creativity',
        description: 'Low environmental complexity may limit divergent thinking. Consider adding moderate visual stimulation.',
        type: 'info' as const
      });
    }

    // Optimal condition confirmations
    if (focus >= 75) {
      recommendations.push({
        title: 'Optimal Cognitive Environment',
        description: 'Lighting conditions support sustained attention and minimal attentional fatigue.',
        type: 'success' as const
      });
    }

    if (energy >= 75 && imageData.colorTemperature >= 5000 && brightnessRatio >= 0.5) {
      recommendations.push({
        title: 'Excellent Circadian Activation',
        description: 'Cool CCT and adequate illuminance optimize daytime cortisol rhythm and alertness.',
        type: 'success' as const
      });
    }

    if (relaxation >= 75) {
      recommendations.push({
        title: 'Ideal Restorative Environment',
        description: 'Warm, dim lighting activates parasympathetic nervous system for optimal stress recovery.',
        type: 'success' as const
      });
    }

    return recommendations;
  }

  private getBestUseCases(energy: number, focus: number, creativity: number, relaxation: number): string[] {
    const useCases = [];

    // Research-based activity recommendations
    if (focus >= 75) {
      useCases.push('Analytical work', 'Reading comprehension', 'Data analysis');
    }
    if (focus >= 70 && energy >= 60) {
      useCases.push('Detailed task work', 'Technical writing', 'Computer programming');
    }
    if (creativity >= 75) {
      useCases.push('Ideation sessions', 'Design thinking', 'Artistic creation');
    }
    if (creativity >= 70 && energy >= 60) {
      useCases.push('Collaborative brainstorming', 'Innovation workshops');
    }
    if (relaxation >= 75) {
      useCases.push('Stress recovery', 'Meditation practice', 'Mindfulness exercises');
    }
    if (relaxation >= 70 && focus >= 50) {
      useCases.push('Reflective thinking', 'Planning sessions');
    }
    if (energy >= 75 && focus >= 60) {
      useCases.push('Team meetings', 'Presentations', 'Active learning');
    }
    if (energy >= 70 && creativity >= 70) {
      useCases.push('Social interaction', 'Group discussions', 'Networking');
    }

    // Default for balanced environments
    if (useCases.length === 0) {
      if (focus >= 50 && energy >= 50) {
        useCases.push('General office work', 'Administrative tasks');
      } else {
        useCases.push('Casual workspace', 'Light activities');
      }
    }

    return useCases;
  }
}

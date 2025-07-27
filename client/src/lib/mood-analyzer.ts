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
      return `Bright, cool lighting makes this space feel energizing and helps you stay alert.`;
    } else if (energy >= 50) {
      return `The lighting gives off a moderate energy vibe that's good for staying active.`;
    } else {
      return `The dim or warm lighting creates a low-energy, cozy atmosphere.`;
    }
  }

  private getFocusDescription(focus: number, imageData: ImageData): string {
    if (focus >= 75) {
      return `Great lighting and clean space make it easy to concentrate and stay focused.`;
    } else if (focus >= 50) {
      return `Decent focus vibes, though ${imageData.visualComplexity > 50 ? 'there might be a bit too much visual stuff going on' : 'the lighting could be better for focus'}.`;
    } else {
      return `Might be hard to focus here because ${imageData.visualComplexity > 70 ? 'there\'s a lot of visual distractions' : 'the lighting isn\'t great for concentration'}.`;
    }
  }

  private getCreativityDescription(creativity: number, imageData: ImageData): string {
    if (creativity >= 75) {
      return `Lots of visual interest and warm lighting create an inspiring atmosphere for creative thinking.`;
    } else if (creativity >= 50) {
      return `The space has some creative vibes with ${imageData.visualComplexity > 40 ? 'enough visual variety to spark ideas' : 'room for more inspiring elements'}.`;
    } else {
      return `This space might feel a bit bland for creative work - could use more visual interest or colors.`;
    }
  }

  private getRelaxationDescription(relaxation: number, imageData: ImageData): string {
    if (relaxation >= 75) {
      return `Perfect chill vibes with soft, warm lighting that makes you want to unwind.`;
    } else if (relaxation >= 50) {
      return `Pretty relaxing space, though the lighting could be softer for maximum coziness.`;
    } else {
      return `${imageData.brightness > 200 ? 'The bright lighting' : 'All the visual activity'} might make it hard to fully relax here.`;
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

    // Sleep and wake cycle effects
    if (imageData.colorTemperature < 3000) {
      factors.push({
        type: 'Sleep Rhythm',
        description: 'Warm, cozy lighting helps your body prepare for rest and wind down.',
        color: 'blue'
      });
    } else if (imageData.colorTemperature >= 5000) {
      factors.push({
        type: 'Wake Up Vibes',
        description: 'Cool, bright lighting helps you feel more alert and awake.',
        color: 'blue'
      });
    } else {
      factors.push({
        type: 'Balanced Energy',
        description: 'The lighting gives you a nice balance - not too sleepy, not too wired.',
        color: 'blue'
      });
    }

    // Mental effort and distractions
    if (imageData.visualComplexity > 70) {
      factors.push({
        type: 'Brain Overload',
        description: 'Lots of visual stuff competing for your attention - might be overwhelming.',
        color: 'purple'
      });
    } else if (imageData.visualComplexity > 40) {
      factors.push({
        type: 'Just Right',
        description: 'Good amount of visual interest to keep your brain engaged without overdoing it.',
        color: 'purple'
      });
    } else {
      factors.push({
        type: 'Clean & Simple',
        description: 'Minimal distractions help you stay focused on what matters.',
        color: 'purple'
      });
    }

    // Stress and comfort levels
    const brightnessRatio = imageData.brightness / 255;
    if (brightnessRatio > 0.8) {
      factors.push({
        type: 'Stress Level',
        description: 'Very bright lighting might feel a bit intense or stressful for some people.',
        color: 'green'
      });
    } else if (imageData.colorTemperature < 3500 && brightnessRatio < 0.4) {
      factors.push({
        type: 'Chill Mode',
        description: 'Soft, warm lighting creates a calm atmosphere that helps you unwind.',
        color: 'green'
      });
    } else {
      factors.push({
        type: 'Comfortable',
        description: 'The lighting feels balanced and comfortable - not too harsh, not too dim.',
        color: 'green'
      });
    }

    return factors;
  }

  private getRecommendations(energy: number, focus: number, creativity: number, relaxation: number, imageData: ImageData): Array<{title: string, description: string, type: 'success' | 'warning' | 'info' | 'improvement'}> {
    const recommendations = [];
    const brightnessRatio = imageData.brightness / 255;

    // Brightness suggestions
    if (brightnessRatio < 0.4) {
      recommendations.push({
        title: 'Add More Light',
        description: 'The space feels a bit dim. Try adding a desk lamp or brighter bulbs for better focus.',
        type: 'improvement' as const
      });
    } else if (brightnessRatio > 0.9) {
      recommendations.push({
        title: 'Tone Down the Brightness',
        description: 'Very bright lighting might be too intense and could cause eye strain.',
        type: 'warning' as const
      });
    }

    // Color temperature suggestions
    if (imageData.colorTemperature < 2500) {
      recommendations.push({
        title: 'Consider Cooler Light for Daytime',
        description: 'Very warm lighting is great for evening but might make you sleepy during work hours.',
        type: 'info' as const
      });
    } else if (imageData.colorTemperature > 6500) {
      recommendations.push({
        title: 'Soften the Cool Light',
        description: 'Very blue-white light can feel harsh and might be stressful over long periods.',
        type: 'warning' as const
      });
    }

    // Visual clutter management
    if (imageData.visualComplexity > 70) {
      recommendations.push({
        title: 'Declutter Your Space',
        description: 'Lots of visual stuff can be distracting. Try clearing some items to help your brain focus.',
        type: 'improvement' as const
      });
    } else if (imageData.visualComplexity < 20 && creativity < 50) {
      recommendations.push({
        title: 'Add Some Visual Interest',
        description: 'The space might feel a bit plain. Consider adding some art, plants, or colorful items for inspiration.',
        type: 'info' as const
      });
    }

    // Positive confirmations
    if (focus >= 75) {
      recommendations.push({
        title: 'Perfect for Getting Things Done',
        description: 'This space has great focus vibes - ideal for tackling important tasks.',
        type: 'success' as const
      });
    }

    if (energy >= 75 && imageData.colorTemperature >= 5000 && brightnessRatio >= 0.5) {
      recommendations.push({
        title: 'Great Energy Boost',
        description: 'The bright, cool lighting helps keep you alert and energized throughout the day.',
        type: 'success' as const
      });
    }

    if (relaxation >= 75) {
      recommendations.push({
        title: 'Perfect Chill Zone',
        description: 'The soft, warm lighting creates an ideal atmosphere for unwinding and relaxing.',
        type: 'success' as const
      });
    }

    return recommendations;
  }

  private getBestUseCases(energy: number, focus: number, creativity: number, relaxation: number): string[] {
    const useCases = [];

    // Simple activity recommendations
    if (focus >= 75) {
      useCases.push('Deep work', 'Reading', 'Studying');
    }
    if (focus >= 70 && energy >= 60) {
      useCases.push('Writing', 'Computer work', 'Detailed tasks');
    }
    if (creativity >= 75) {
      useCases.push('Art projects', 'Creative writing', 'Design work');
    }
    if (creativity >= 70 && energy >= 60) {
      useCases.push('Brainstorming', 'Creative meetings');
    }
    if (relaxation >= 75) {
      useCases.push('Unwinding', 'Meditation', 'Chill time');
    }
    if (relaxation >= 70 && focus >= 50) {
      useCases.push('Planning', 'Thinking time');
    }
    if (energy >= 75 && focus >= 60) {
      useCases.push('Meetings', 'Presentations', 'Active work');
    }
    if (energy >= 70 && creativity >= 70) {
      useCases.push('Social activities', 'Group chats');
    }

    // Default for balanced environments
    if (useCases.length === 0) {
      if (focus >= 50 && energy >= 50) {
        useCases.push('General work', 'Daily tasks');
      } else {
        useCases.push('Casual hanging out', 'Light activities');
      }
    }

    return useCases;
  }
}

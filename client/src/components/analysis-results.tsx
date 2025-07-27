import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Eye, Lightbulb, Heart, RotateCcw, CheckCircle, AlertTriangle, Info, Plus } from 'lucide-react';
import type { AnalysisResult } from '@shared/schema';

interface AnalysisResultsProps {
  result: AnalysisResult;
  onNewAnalysis: () => void;
}

export default function AnalysisResults({ result, onNewAnalysis }: AnalysisResultsProps) {
  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="w-4 h-4 text-white" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-white" />;
      case 'info': return <Info className="w-4 h-4 text-white" />;
      case 'improvement': return <Plus className="w-4 h-4 text-white" />;
      default: return <CheckCircle className="w-4 h-4 text-white" />;
    }
  };

  const getRecommendationColor = (type: string) => {
    switch (type) {
      case 'success': return 'from-green-50 to-emerald-50 border-green-200 bg-green-500';
      case 'warning': return 'from-yellow-50 to-amber-50 border-yellow-200 bg-yellow-500';
      case 'info': return 'from-blue-50 to-indigo-50 border-blue-200 bg-blue-500';
      case 'improvement': return 'from-purple-50 to-pink-50 border-purple-200 bg-purple-500';
      default: return 'from-green-50 to-emerald-50 border-green-200 bg-green-500';
    }
  };

  const getPsychologicalFactorColor = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-50 border-blue-400 text-blue-800';
      case 'purple': return 'bg-purple-50 border-purple-400 text-purple-800';
      case 'green': return 'bg-green-50 border-green-400 text-green-800';
      default: return 'bg-slate-50 border-slate-400 text-slate-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Mood Scores Grid */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold text-slate-900 mb-6">Mood Analysis Scores</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Energy Score */}
            <div className="energy-gradient rounded-lg p-6 border border-orange-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-900">Energy</h4>
                </div>
                <span className="text-2xl font-bold text-orange-600">{result.energy}%</span>
              </div>
              <div className="w-full bg-orange-200 rounded-full h-3 mb-3">
                <div 
                  className="bg-orange-500 h-3 rounded-full transition-all duration-500" 
                  style={{width: `${result.energy}%`}}
                ></div>
              </div>
              <p className="text-sm text-slate-700">{result.energyDescription}</p>
            </div>

            {/* Focus Score */}
            <div className="focus-gradient rounded-lg p-6 border border-blue-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-900">Focus</h4>
                </div>
                <span className="text-2xl font-bold text-blue-600">{result.focus}%</span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-3 mb-3">
                <div 
                  className="bg-blue-500 h-3 rounded-full transition-all duration-500" 
                  style={{width: `${result.focus}%`}}
                ></div>
              </div>
              <p className="text-sm text-slate-700">{result.focusDescription}</p>
            </div>

            {/* Creativity Score */}
            <div className="creativity-gradient rounded-lg p-6 border border-purple-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                    <Lightbulb className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-900">Creativity</h4>
                </div>
                <span className="text-2xl font-bold text-purple-600">{result.creativity}%</span>
              </div>
              <div className="w-full bg-purple-200 rounded-full h-3 mb-3">
                <div 
                  className="bg-purple-500 h-3 rounded-full transition-all duration-500" 
                  style={{width: `${result.creativity}%`}}
                ></div>
              </div>
              <p className="text-sm text-slate-700">{result.creativityDescription}</p>
            </div>

            {/* Relaxation Score */}
            <div className="relaxation-gradient rounded-lg p-6 border border-green-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-900">Relaxation</h4>
                </div>
                <span className="text-2xl font-bold text-green-600">{result.relaxation}%</span>
              </div>
              <div className="w-full bg-green-200 rounded-full h-3 mb-3">
                <div 
                  className="bg-green-500 h-3 rounded-full transition-all duration-500" 
                  style={{width: `${result.relaxation}%`}}
                ></div>
              </div>
              <p className="text-sm text-slate-700">{result.relaxationDescription}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Analysis */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold text-slate-900 mb-6">Environmental Analysis</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Visual Characteristics */}
            <div className="space-y-4">
              <h4 className="text-lg font-medium text-slate-900 flex items-center space-x-2">
                <Eye className="w-5 h-5 text-primary" />
                <span>Visual Characteristics</span>
              </h4>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                  <span className="text-sm font-medium text-slate-700">Color Temperature</span>
                  <span className="text-sm text-slate-900 font-semibold">{result.colorTemp}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                  <span className="text-sm font-medium text-slate-700">Brightness Level</span>
                  <span className="text-sm text-slate-900 font-semibold">{result.brightness}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                  <span className="text-sm font-medium text-slate-700">Visual Complexity</span>
                  <span className="text-sm text-slate-900 font-semibold">{result.complexity}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                  <span className="text-sm font-medium text-slate-700">Dominant Colors</span>
                  <div className="flex items-center space-x-2">
                    {result.dominantColors.map((color, index) => (
                      <div 
                        key={index}
                        className="w-4 h-4 rounded-full border border-slate-300" 
                        style={{backgroundColor: color}}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Psychological Impact */}
            <div className="space-y-4">
              <h4 className="text-lg font-medium text-slate-900 flex items-center space-x-2">
                <Lightbulb className="w-5 h-5 text-primary" />
                <span>Psychological Impact</span>
              </h4>
              
              <div className="space-y-3 text-sm text-slate-700">
                {result.psychologicalFactors.map((factor, index) => (
                  <div 
                    key={index}
                    className={`p-3 rounded-lg border-l-4 ${getPsychologicalFactorColor(factor.color)}`}
                  >
                    <strong>{factor.type}:</strong> {factor.description}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actionable Recommendations */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold text-slate-900 mb-6 flex items-center space-x-2">
            <CheckCircle className="w-6 h-6 text-accent" />
            <span>Actionable Recommendations</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.recommendations.map((rec, index) => {
              const colorClasses = getRecommendationColor(rec.type);
              const [gradientClasses, iconBgClass] = colorClasses.split(' bg-');
              
              return (
                <div key={index} className={`p-4 bg-gradient-to-r ${gradientClasses} rounded-lg border`}>
                  <div className="flex items-start space-x-3">
                    <div className={`flex-shrink-0 w-8 h-8 bg-${iconBgClass} rounded-full flex items-center justify-center mt-0.5`}>
                      {getRecommendationIcon(rec.type)}
                    </div>
                    <div>
                      <h5 className="font-medium text-slate-900 mb-1">{rec.title}</h5>
                      <p className="text-sm text-slate-700">{rec.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Best Use Cases */}
          <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
            <h5 className="font-medium text-slate-900 mb-3 flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span>Best Use Cases for This Space</span>
            </h5>
            <div className="flex flex-wrap gap-2">
              {result.bestUseCases.map((useCase, index) => (
                <Badge key={index} variant="secondary" className="text-sm">
                  {useCase}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* New Analysis Button */}
      <Card>
        <CardContent className="p-6 text-center">
          <Button onClick={onNewAnalysis} className="flex items-center space-x-2 mx-auto">
            <RotateCcw className="w-5 h-5" />
            <span>Analyze Another Space</span>
          </Button>
          <p className="text-sm text-slate-600 mt-3">Ready to analyze a different room or angle?</p>
        </CardContent>
      </Card>
    </div>
  );
}

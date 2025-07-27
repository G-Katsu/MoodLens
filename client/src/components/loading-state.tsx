import { Card, CardContent } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

export default function LoadingState() {
  return (
    <Card className="mb-6">
      <CardContent className="p-8 text-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <Lightbulb className="w-8 h-8 text-primary absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Analyzing Your Space</h3>
            <p className="text-slate-600">Examining colors, lighting, and visual complexity...</p>
          </div>
          <div className="w-full max-w-xs bg-slate-200 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full animate-pulse-analysis" style={{width: '75%'}}></div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

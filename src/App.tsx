import React, { useState } from 'react';
import { CameraCapture } from './components/CameraCapture';
import { ResultsDisplay } from './components/ResultsDisplay';
import { analyzeWeldDefects, DefectResult } from './components/DefectAnalysis';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Separator } from './components/ui/separator';
import { ArrowLeft, Zap, Shield, Search } from 'lucide-react';

export default function App() {
  const [capturedImage, setCapturedImage] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<DefectResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleImageCapture = async (imageData: string) => {
    setCapturedImage(imageData);
    setIsAnalyzing(true);
    
    // Simulate processing delay
    setTimeout(() => {
      const result = analyzeWeldDefects(imageData);
      setAnalysisResult(result);
      setIsAnalyzing(false);
    }, 2000);
  };

  const resetAnalysis = () => {
    setCapturedImage('');
    setAnalysisResult(null);
    setIsAnalyzing(false);
  };

  if (capturedImage && (analysisResult || isAnalyzing)) {
    return (
      <div className="min-h-screen gradient-blue-light">
        {/* Mobile Header */}
        <div className="sticky top-0 glass border-b border-white/20 p-4">
          <div className="flex items-center gap-3 animate-slide-up">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={resetAnalysis} 
              className="h-12 w-12 p-0 hover:bg-white/20 transition-all duration-200 hover:scale-105"
            >
              <ArrowLeft className="w-5 h-5 text-blue-700" />
            </Button>
            <div className="flex-1">
              <h1 className="text-lg text-blue-900">Analysis Results</h1>
              <p className="text-sm text-blue-600">AI defect detection complete</p>
            </div>
            <div className="flex items-center gap-1">
              <div className="p-2 bg-gradient-to-br from-blue-400 to-blue-500 rounded-lg shadow-md">
                <Shield className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 pb-safe">
          {/* Results or Loading */}
          {isAnalyzing ? (
            <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm animate-bounce-in">
              <CardContent className="flex items-center justify-center py-20">
                <div className="text-center space-y-6">
                  <div className="relative">
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center animate-glow">
                      <Search className="w-10 h-10 text-white animate-pulse" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-full animate-ping" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl text-blue-900">Analyzing Weld Quality</h3>
                    <p className="text-blue-600">AI inspection in progress...</p>
                    <div className="w-48 h-1 bg-blue-200 rounded-full mx-auto overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-400 to-cyan-400 animate-shimmer"></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : analysisResult ? (
            <div className="animate-slide-up">
              <ResultsDisplay result={analysisResult} capturedImage={capturedImage} />
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-blue-light">
      {/* Mobile Header */}
      <div className="sticky top-0 glass border-b border-white/20 p-4 text-center">
        <div className="flex items-center justify-center gap-3 mb-2 animate-bounce-in">
          <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg animate-glow">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Weld Inspector
          </h1>
        </div>
        <p className="text-sm text-blue-700">
          AI-powered welding defect detection
        </p>
      </div>

      <div className="p-4 space-y-6 pb-safe">
        {/* Quick Features */}
        <div className="grid grid-cols-1 gap-4 animate-slide-up">
          <Card className="border-0 shadow-lg hover-lift bg-white/80 backdrop-blur-sm transition-all duration-300 hover:bg-white/90">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-blue-400 to-blue-500 rounded-xl shadow-md animate-float">
                  <Search className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-base text-blue-900">Real-time Detection</h4>
                  <p className="text-sm text-blue-600">Instant AI analysis</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-lg hover-lift bg-white/80 backdrop-blur-sm transition-all duration-300 hover:bg-white/90">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-xl shadow-md animate-float" style={{animationDelay: '0.5s'}}>
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-base text-blue-900">Multiple Defect Types</h4>
                  <p className="text-sm text-blue-600">Porosity, cracks, fusion issues</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-lg hover-lift bg-white/80 backdrop-blur-sm transition-all duration-300 hover:bg-white/90">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-indigo-400 to-indigo-500 rounded-xl shadow-md animate-float" style={{animationDelay: '1s'}}>
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-base text-blue-900">Expert Recommendations</h4>
                  <p className="text-sm text-blue-600">Actionable improvement tips</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Camera Interface */}
        <div className="space-y-4 animate-slide-up" style={{animationDelay: '0.3s'}}>
          <div className="text-center space-y-2">
            <h2 className="text-blue-900">Capture Weld Image</h2>
            <p className="text-sm text-blue-700">
              Point your camera at the weld joint for analysis
            </p>
          </div>
          
          <CameraCapture onCapture={handleImageCapture} />
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-4 text-center shadow-sm">
            <p className="text-sm text-blue-800">
              💡 <strong>Pro Tip:</strong> Hold steady and ensure good lighting for best results
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Progress } from './ui/progress';
import { CheckCircle, XCircle, AlertTriangle, Lightbulb } from 'lucide-react';
import { DefectResult } from './DefectAnalysis';

interface ResultsDisplayProps {
  result: DefectResult;
  capturedImage: string;
}

export function ResultsDisplay({ result, capturedImage }: ResultsDisplayProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Low': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Medium': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'High': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Captured Image */}
      <Card className="border-0 shadow-xl overflow-hidden bg-white/90 backdrop-blur-sm hover-lift animate-bounce-in">
        <div className="aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden relative">
          <img 
            src={capturedImage} 
            alt="Captured weld" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        </div>
      </Card>

      {/* Status Card */}
      <Card className={`border-0 shadow-xl hover-lift animate-bounce-in backdrop-blur-sm ${
        result.isGoodWeld 
          ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200' 
          : 'bg-gradient-to-br from-red-50 to-pink-50 border-red-200'
      }`} style={{animationDelay: '0.1s'}}>
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-full shadow-lg ${
                result.isGoodWeld 
                  ? 'bg-gradient-to-br from-green-400 to-green-500 animate-glow' 
                  : 'bg-gradient-to-br from-red-400 to-red-500 animate-pulse'
              }`}>
                {result.isGoodWeld ? (
                  <CheckCircle className="w-7 h-7 text-white" />
                ) : (
                  <XCircle className="w-7 h-7 text-white" />
                )}
              </div>
              <div>
                <h3 className={`text-xl ${result.isGoodWeld ? 'text-green-800' : 'text-red-800'}`}>
                  {result.isGoodWeld ? 'Excellent Weld Quality' : 'Defect Detected'}
                </h3>
                <p className="text-sm font-medium text-muted-foreground">
                  {Math.round(result.confidence * 100)}% confidence level
                </p>
              </div>
            </div>
            <Badge 
              variant={result.isGoodWeld ? 'default' : 'destructive'}
              className={`text-base px-4 py-2 shadow-md transition-all duration-300 hover:scale-105 ${
                result.isGoodWeld 
                  ? 'bg-gradient-to-r from-green-500 to-green-600' 
                  : 'bg-gradient-to-r from-red-500 to-red-600'
              }`}
            >
              {result.isGoodWeld ? 'PASS' : 'FAIL'}
            </Badge>
          </div>

          {/* Confidence Progress */}
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Confidence Level</span>
              <span className="font-medium">{Math.round(result.confidence * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
              <div 
                className={`h-3 rounded-full transition-all duration-1000 ease-out ${
                  result.isGoodWeld 
                    ? 'bg-gradient-to-r from-green-400 to-green-500' 
                    : 'bg-gradient-to-r from-red-400 to-red-500'
                }`}
                style={{ width: `${result.confidence * 100}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Defect Details (if any) */}
      {!result.isGoodWeld && result.defectType && (
        <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm hover-lift animate-bounce-in" style={{animationDelay: '0.2s'}}>
          <CardHeader className="pb-3 bg-gradient-to-r from-orange-50 to-amber-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-3 text-lg">
              <div className="p-2 bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg shadow-md">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <span className="text-orange-800">Defect Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5 p-5">
            <div className="grid gap-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium">Defect Type:</span>
                <Badge variant="outline" className="text-sm px-3 py-1 bg-white border-orange-200 text-orange-700">
                  {result.defectType}
                </Badge>
              </div>
              
              {result.severity && (
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Severity Level:</span>
                  <Badge className={`${getSeverityColor(result.severity)} text-sm px-3 py-1 shadow-sm`}>
                    {result.severity}
                  </Badge>
                </div>
              )}
            </div>
            
            {result.defectDescription && (
              <div className="space-y-3">
                <span className="text-sm font-medium text-gray-700">Description:</span>
                <p className="text-sm text-gray-600 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100 leading-relaxed">
                  {result.defectDescription}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Recommendations */}
      {result.recommendations && result.recommendations.length > 0 && (
        <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm hover-lift animate-bounce-in" style={{animationDelay: '0.3s'}}>
          <CardHeader className="pb-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-3 text-lg">
              <div className="p-2 bg-gradient-to-br from-blue-400 to-blue-500 rounded-lg shadow-md animate-pulse">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              <span className="text-blue-800">Expert Recommendations</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5">
            <div className="space-y-4">
              {result.recommendations.map((recommendation, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100 hover:shadow-md transition-all duration-300 hover:scale-102 animate-slide-up"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center mt-0.5 shadow-sm">
                    <span className="text-white text-xs font-bold">{index + 1}</span>
                  </div>
                  <span className="text-sm text-blue-800 leading-relaxed">
                    {recommendation}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
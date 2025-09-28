import React, { useRef, useState, useCallback } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Camera, RotateCcw, Upload, AlertCircle, Info } from 'lucide-react';

interface CameraCaptureProps {
  onCapture: (imageData: string) => void;
}

export function CameraCapture({ onCapture }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isStreamActive, setIsStreamActive] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [cameraError, setCameraError] = useState<string>('');
  const [showPermissionHelp, setShowPermissionHelp] = useState(false);

  const startCamera = useCallback(async () => {
    setCameraError('');
    setShowPermissionHelp(false);
    
    try {
      // Check if getUserMedia is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera not supported in this browser');
      }

      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'environment' // Use back camera if available
        } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsStreamActive(true);
      }
    } catch (err: any) {
      console.error('Error accessing camera:', err);
      
      let errorMessage = '';
      if (err.name === 'NotAllowedError') {
        errorMessage = 'Camera access denied. Please allow camera permissions and try again.';
        setShowPermissionHelp(true);
      } else if (err.name === 'NotFoundError') {
        errorMessage = 'No camera found on this device.';
      } else if (err.name === 'NotSupportedError') {
        errorMessage = 'Camera not supported in this browser.';
      } else if (err.name === 'OverconstrainedError') {
        errorMessage = 'Camera constraints not supported.';
      } else {
        errorMessage = 'Unable to access camera. Please try uploading an image instead.';
      }
      
      setCameraError(errorMessage);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsStreamActive(false);
    }
  }, []);

  const captureImage = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;

    setIsCapturing(true);
    
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext('2d');
    
    if (context) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0);
      
      const imageData = canvas.toDataURL('image/jpeg', 0.8);
      onCapture(imageData);
      
      // Add a brief delay to show the capture effect
      setTimeout(() => setIsCapturing(false), 200);
    }
  }, [onCapture]);

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target?.result as string;
        onCapture(imageData);
      };
      reader.readAsDataURL(file);
    }
  }, [onCapture]);

  const triggerFileUpload = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  React.useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  return (
    <div className="space-y-4">
      <Card className="border-0 shadow-xl overflow-hidden bg-white/90 backdrop-blur-sm hover-lift">
        <div className="relative aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
          {isStreamActive ? (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`w-full h-full object-cover transition-all duration-300 ${
                  isCapturing ? 'opacity-50 scale-105' : 'opacity-100'
                }`}
              />
              <canvas ref={canvasRef} className="hidden" />
              
              {/* Camera overlay UI */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Grid lines for composition */}
                <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-40">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div key={i} className="border border-white/60 transition-opacity duration-300" />
                  ))}
                </div>
                
                {/* Center focus indicator */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-20 h-20 border-2 border-white rounded-xl opacity-90 shadow-lg animate-pulse" />
                  <div className="absolute inset-2 border border-white/50 rounded-lg" />
                </div>
                
                {/* Corner indicators */}
                <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-white/80 rounded-tl-lg" />
                <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-white/80 rounded-tr-lg" />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-white/80 rounded-bl-lg" />
                <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-white/80 rounded-br-lg" />
              </div>
              
              {/* Capture flash effect */}
              {isCapturing && (
                <div className="absolute inset-0 bg-white animate-pulse" />
              )}
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center space-y-4 animate-bounce-in">
                <div className="p-4 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full shadow-lg animate-float">
                  <Camera className="w-12 h-12 text-white" />
                </div>
                <div>
                  <p className="text-blue-800">Camera not active</p>
                  <p className="text-sm text-blue-600 mt-1">Use camera or upload image</p>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-5 bg-gradient-to-r from-white/90 to-blue-50/50 space-y-4">
          {!isStreamActive ? (
            <>
              <Button 
                onClick={startCamera} 
                size="lg" 
                className="w-full h-16 text-base bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Camera className="w-6 h-6 mr-3" />
                Start Camera
              </Button>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-blue-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-3 bg-gradient-to-r from-white/90 to-blue-50/50 text-blue-600">or</span>
                </div>
              </div>
              
              <Button 
                onClick={triggerFileUpload}
                variant="outline"
                size="lg" 
                className="w-full h-14 text-base border-2 border-blue-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 hover:scale-105"
              >
                <Upload className="w-5 h-5 mr-3" />
                Upload Image
              </Button>
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </>
          ) : (
            <div className="space-y-3">
              <Button 
                onClick={captureImage} 
                size="lg" 
                disabled={isCapturing}
                className={`w-full h-16 text-base transition-all duration-300 ${
                  isCapturing
                    ? 'bg-gradient-to-r from-orange-400 to-orange-500 animate-pulse'
                    : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 hover:scale-105 shadow-lg hover:shadow-xl'
                }`}
              >
                <Camera className="w-6 h-6 mr-3" />
                {isCapturing ? 'Capturing...' : 'Capture Weld'}
              </Button>
              <Button 
                onClick={stopCamera} 
                variant="outline" 
                size="lg"
                className="w-full h-12 border-2 border-blue-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 hover:scale-105"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Stop Camera
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* Error Messages */}
      {cameraError && (
        <Alert className="border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 animate-slide-up">
          <AlertCircle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            {cameraError}
          </AlertDescription>
        </Alert>
      )}

      {/* Permission Help */}
      {showPermissionHelp && (
        <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-cyan-50 animate-slide-up">
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-600" />
              <h4 className="text-blue-900">Camera Permission Help</h4>
            </div>
            <div className="text-sm text-blue-800 space-y-2">
              <p><strong>To enable camera access:</strong></p>
              <ul className="space-y-1 ml-4">
                <li>• Look for a camera icon in your browser's address bar</li>
                <li>• Click "Allow" when prompted for camera permission</li>
                <li>• On mobile: Go to site settings and enable camera</li>
                <li>• Refresh the page and try again</li>
              </ul>
              <p className="pt-2">
                <strong>Alternative:</strong> Use the "Upload Image" button to select a photo from your device.
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
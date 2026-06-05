import { useState } from "react";
import { useNavigate } from "react-router";
import { Camera, Image as ImageIcon, ArrowLeft, Check, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

export function Scan() {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const handleCapture = () => {
    // Simulate camera capture
    setCapturedImage('https://images.unsplash.com/photo-1595265616296-b16725dbb72d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080');
  };

  const handleProcess = () => {
    setIsProcessing(true);
    // Simulate processing delay
    setTimeout(() => {
      navigate('/document/1');
    }, 3000);
  };

  const handleRetake = () => {
    setCapturedImage(null);
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 p-6 flex items-center justify-between">
        <button 
          onClick={() => navigate('/home')}
          className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-white text-lg">Scan Document</h1>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {!capturedImage && !isProcessing ? (
        <>
          {/* Camera View */}
          <div className="h-screen flex flex-col items-center justify-center p-6">
            {/* Camera Viewfinder */}
            <div className="w-full max-w-md aspect-[3/4] bg-gray-800 rounded-2xl mb-8 relative overflow-hidden">
              {/* Simulated camera feed */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                <Camera className="w-16 h-16 text-gray-600" />
              </div>
              
              {/* Document detection overlay */}
              <div className="absolute inset-8 border-4 border-dashed border-white/50 rounded-xl flex items-center justify-center">
                <div className="text-center text-white/70">
                  <p className="text-sm">Position document within frame</p>
                </div>
              </div>

              {/* Corner guides */}
              <div className="absolute top-8 left-8 w-8 h-8 border-l-4 border-t-4 border-green-500" />
              <div className="absolute top-8 right-8 w-8 h-8 border-r-4 border-t-4 border-green-500" />
              <div className="absolute bottom-8 left-8 w-8 h-8 border-l-4 border-b-4 border-green-500" />
              <div className="absolute bottom-8 right-8 w-8 h-8 border-r-4 border-b-4 border-green-500" />
            </div>

            <div className="w-full max-w-md space-y-3">
              {/* Capture Button */}
              <Button
                onClick={handleCapture}
                className="w-full h-16 bg-blue-600 hover:bg-blue-700 text-white text-lg"
              >
                <Camera className="w-6 h-6 mr-3" />
                Capture Photo
              </Button>

              {/* Upload from Gallery */}
              <Button
                variant="outline"
                className="w-full h-14 bg-white/90 text-gray-900 border-0"
              >
                <ImageIcon className="w-5 h-5 mr-2" />
                Upload from Gallery
              </Button>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Preview / Processing View */}
          <div className="h-screen flex flex-col items-center justify-center p-6">
            {capturedImage && (
              <div className="w-full max-w-md mb-8">
                <div className="aspect-[3/4] bg-gray-800 rounded-2xl overflow-hidden mb-6">
                  <img 
                    src={capturedImage} 
                    alt="Captured document"
                    className="w-full h-full object-cover"
                  />
                </div>

                {isProcessing ? (
                  <Card className="bg-white p-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                      </div>
                      <h3 className="text-xl mb-2">Processing Document...</h3>
                      <p className="text-gray-600 mb-4">
                        Extracting text and translating to your language
                      </p>
                      <div className="space-y-2 text-left">
                        <div className="flex items-center gap-3 text-sm">
                          <Check className="w-5 h-5 text-green-600" />
                          <span className="text-gray-700">Scanning document</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                          <span className="text-gray-700">Extracting text with OCR</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-400">
                          <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                          <span>Translating content</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-400">
                          <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                          <span>Analyzing urgency & category</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ) : (
                  <div className="space-y-3">
                    <Button
                      onClick={handleProcess}
                      className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Check className="w-5 h-5 mr-2" />
                      Process Document
                    </Button>
                    <Button
                      onClick={handleRetake}
                      variant="outline"
                      className="w-full h-14 bg-white/90 border-0"
                    >
                      <Camera className="w-5 h-5 mr-2" />
                      Retake Photo
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        </>
      )}

      {/* Tips */}
      {!capturedImage && !isProcessing && (
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <Card className="bg-white/90 backdrop-blur p-4">
            <h3 className="text-sm mb-2">Tips for best results:</h3>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>• Ensure good lighting and avoid shadows</li>
              <li>• Place document on a flat surface</li>
              <li>• Keep the document straight and within frame</li>
            </ul>
          </Card>
        </div>
      )}
    </div>
  );
}

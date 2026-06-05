import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { ArrowLeft, Volume2, Calendar, CheckCircle2, Share2, Archive, Languages } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { mockDocuments, categoryLabels, categoryColors, urgencyColors, urgencyLabels } from "../lib/mockData";

const documentImages: Record<string, string> = {
  'government-letter': 'https://images.unsplash.com/photo-1595265616296-b16725dbb72d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2lhbCUyMGdvdmVybm1lbnQlMjBsZXR0ZXIlMjBtYWlsfGVufDF8fHx8MTc3MzQ3MTI3Mnww&ixlib=rb-4.1.0&q=80&w=1080',
  'utility-bill': 'https://images.unsplash.com/photo-1714371981519-6bf0cfe33f4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1dGlsaXR5JTIwZWxlY3RyaWNpdHklMjBiaWxsJTIwcGFwZXJ8ZW58MXx8fHwxNzczNDcxMjcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
  'medical-notice': 'https://images.unsplash.com/photo-1758691461990-03b49d969495?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwYXBwb2ludG1lbnQlMjBsZXR0ZXJ8ZW58MXx8fHwxNzczNDcxMjczfDA&ixlib=rb-4.1.0&q=80&w=1080',
  'school-notice': 'https://images.unsplash.com/photo-1756080030802-3f47a4cc7069?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBwZXJtaXNzaW9uJTIwc2xpcCUyMG5vdGljZXxlbnwxfHx8fDE3NzM0NzEyNzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'bank-statement': 'https://images.unsplash.com/photo-1682287470103-0954b613055a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5rJTIwc3RhdGVtZW50JTIwZG9jdW1lbnR8ZW58MXx8fHwxNzczMzc5NDM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'spam-mail': 'https://images.unsplash.com/photo-1720288954220-bba3be2d1d6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqdW5rJTIwbWFpbCUyMHNwYW0lMjBhZHZlcnRpc2VtZW50fGVufDF8fHx8MTc3MzQ3MTI3NHww&ixlib=rb-4.1.0&q=80&w=1080',
};

export function DocumentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showOriginal, setShowOriginal] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);

  const document = mockDocuments.find(d => d.id === id);

  if (!document) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <Card className="p-8 text-center">
          <h2 className="text-xl mb-4">Document not found</h2>
          <Button onClick={() => navigate('/home')}>
            Return to Home
          </Button>
        </Card>
      </div>
    );
  }

  const toggleStep = (index: number) => {
    if (checkedSteps.includes(index)) {
      setCheckedSteps(checkedSteps.filter(i => i !== index));
    } else {
      setCheckedSteps([...checkedSteps, index]);
    }
  };

  const playAudio = () => {
    // Simulate text-to-speech
    alert('Voice playback would read the summary aloud');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate('/home')}
            className="w-10 h-10 hover:bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg">Document Details</h1>
          <button className="w-10 h-10 hover:bg-gray-100 rounded-full flex items-center justify-center">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Document Preview */}
        <Card className="overflow-hidden border-2 border-gray-200">
          <div className="aspect-[4/5] bg-gray-100">
            <img 
              src={documentImages[document.imageUrl]} 
              alt={document.title}
              className="w-full h-full object-cover"
            />
          </div>
        </Card>

        {/* Title and Metadata */}
        <div>
          <h2 className="text-2xl mb-3">{document.title}</h2>
          <div className="flex flex-wrap gap-2 mb-3">
            <Badge className={`${categoryColors[document.category]}`}>
              {categoryLabels[document.category]}
            </Badge>
            <Badge className={`border ${urgencyColors[document.urgency]}`}>
              {urgencyLabels[document.urgency]}
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span>Received {new Date(document.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            {document.deadline && (
              <span className="flex items-center gap-1 text-orange-600">
                <Calendar className="w-4 h-4" />
                Due {new Date(document.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
            )}
          </div>
        </div>

        {/* Language Toggle */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Languages className="w-5 h-5 text-blue-600" />
              <div>
                <div className="text-sm">
                  {showOriginal ? 'Viewing Original' : 'Viewing Translation'}
                </div>
                <div className="text-xs text-gray-600">
                  {showOriginal ? document.originalLanguage : 'Your Language'}
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowOriginal(!showOriginal)}
              className="bg-white"
            >
              {showOriginal ? 'Show Translation' : 'Show Original'}
            </Button>
          </div>
        </Card>

        {/* Summary */}
        <Card className="p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-lg">Summary</h3>
            <button 
              onClick={playAudio}
              className="w-10 h-10 bg-blue-100 hover:bg-blue-200 rounded-full flex items-center justify-center transition-colors"
            >
              <Volume2 className="w-5 h-5 text-blue-600" />
            </button>
          </div>
          <p className="text-gray-700 leading-relaxed">
            {document.translatedSummary}
          </p>
        </Card>

        {/* What This Means */}
        <Card className="p-6 bg-green-50 border-green-200">
          <h3 className="text-lg mb-3 flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            What This Means
          </h3>
          <p className="text-gray-700 leading-relaxed">
            {document.whatThisMeans}
          </p>
        </Card>

        {/* What You Need to Do */}
        <Card className="p-6 bg-orange-50 border-orange-200">
          <h3 className="text-lg mb-4">What You Need to Do</h3>
          <div className="space-y-3">
            {document.whatToDo.map((step, index) => (
              <div key={index} className="flex items-start gap-3">
                <button
                  onClick={() => toggleStep(index)}
                  className={`w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                    checkedSteps.includes(index)
                      ? 'bg-orange-600 border-orange-600'
                      : 'border-gray-300 hover:border-orange-400'
                  }`}
                >
                  {checkedSteps.includes(index) && (
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  )}
                </button>
                <p className={`text-gray-700 leading-relaxed ${
                  checkedSteps.includes(index) ? 'line-through text-gray-500' : ''
                }`}>
                  {step}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="space-y-3">
          <Link to="/family">
            <Button variant="outline" className="w-full h-12 border-2">
              <Share2 className="w-5 h-5 mr-2" />
              Assign to Family Member
            </Button>
          </Link>
          <Button variant="outline" className="w-full h-12 border-2">
            <Archive className="w-5 h-5 mr-2" />
            Archive Document
          </Button>
        </div>

        {/* Additional Info */}
        {document.deadline && (
          <Card className="p-4 bg-amber-50 border-amber-200">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="text-sm mb-1">Deadline Reminder Set</h4>
                <p className="text-sm text-gray-600">
                  We'll remind you 3 days before the deadline on {new Date(new Date(document.deadline).getTime() - 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

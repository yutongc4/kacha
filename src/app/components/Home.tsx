import { Link, useNavigate } from "react-router";
import { Camera, Filter, Bell, User, FileText, AlertCircle, CheckCircle, Clock, Menu } from "lucide-react";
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

export function Home() {
  const navigate = useNavigate();
  
  const recentDocuments = mockDocuments.slice(0, 4);
  const urgentCount = mockDocuments.filter(d => d.urgency === 'urgent').length;
  const importantCount = mockDocuments.filter(d => d.urgency === 'important').length;
  const dueSoonCount = mockDocuments.filter(d => d.deadline && new Date(d.deadline) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)).length;

  const categories = [
    { key: 'government', icon: AlertCircle, label: 'Government' },
    { key: 'utilities', icon: Bell, label: 'Utilities' },
    { key: 'medical', icon: CheckCircle, label: 'Medical' },
    { key: 'school', icon: FileText, label: 'School' },
    { key: 'banking', icon: Clock, label: 'Banking' },
  ];

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 pt-12 pb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl mb-1">Good afternoon</h1>
            <p className="text-blue-100">Thursday, June 4</p>
          </div>
          <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Summary Card */}
        <Card className="bg-white/95 backdrop-blur p-5 border-0 shadow-lg">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-gray-900 text-lg mb-1">Quick Summary</h3>
              <p className="text-gray-700">
                You have <span className="font-semibold text-red-600">{urgentCount} urgent notice{urgentCount !== 1 ? 's' : ''}</span>,{' '}
                <span className="font-semibold text-amber-600">{importantCount} important item{importantCount !== 1 ? 's' : ''}</span>, and{' '}
                <span className="font-semibold text-blue-600">{dueSoonCount} bill{dueSoonCount !== 1 ? 's' : ''} due soon</span>
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="px-6 -mt-4">
        {/* Scan Button */}
        <Button
          onClick={() => navigate('/scan')}
          className="w-full h-16 bg-gradient-to-r from-green-300 to-blue-500 hover:from-green-500 hover:to-blue-700 text-white shadow-lg mb-8"
        >
          <Camera className="w-6 h-6 mr-3" />
          <span className="text-lg">Scan New Document</span>
        </Button>

        {/* Quick Categories */}
        <div className="mb-8">
          <h2 className="text-lg mb-4">Categories</h2>
          <div className="grid grid-cols-3 gap-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const count = mockDocuments.filter(d => d.category === cat.key).length;
              return (
                <Link to={`/records?category=${cat.key}`} key={cat.key}>
                  <Card className="p-4 hover:shadow-md transition-shadow border-2 border-gray-100">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${categoryColors[cat.key as keyof typeof categoryColors]}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-sm text-gray-900">{cat.label}</div>
                    <div className="text-xs text-gray-500 mt-1">{count} items</div>
                  </Card>
                </Link>
              );
            })}
            <Link to={`/records?category=spam`}>
              <Card className="p-4 hover:shadow-md transition-shadow border-2 border-gray-100">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${categoryColors.spam}`}>
                  <Filter className="w-6 h-6" />
                </div>
                <div className="text-sm text-gray-900">Spam</div>
                <div className="text-xs text-gray-500 mt-1">
                  {mockDocuments.filter(d => d.category === 'spam').length} items
                </div>
              </Card>
            </Link>
          </div>
        </div>

        {/* Recent Documents */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg">Recent Documents</h2>
            <Link to="/records" className="text-blue-600 text-sm">
              View All
            </Link>
          </div>

          <div className="space-y-4">
            {recentDocuments.map((doc) => (
              <Link to={`/document/${doc.id}`} key={doc.id}>
                <Card className={`p-4 hover:shadow-md transition-shadow ${
                  doc.status === 'unread' ? 'border-2 border-blue-200 bg-blue-50/30' : 'border border-gray-200'
                }`}>
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                      <img 
                        src={documentImages[doc.imageUrl]} 
                        alt={doc.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-base line-clamp-2">{doc.title}</h3>
                        {doc.status === 'unread' && (
                          <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 mt-1" />
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <Badge className={`text-xs ${categoryColors[doc.category]}`}>
                          {categoryLabels[doc.category]}
                        </Badge>
                        <Badge className={`text-xs border ${urgencyColors[doc.urgency]}`}>
                          {urgencyLabels[doc.urgency]}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{new Date(doc.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        {doc.deadline && (
                          <span className="text-orange-600">
                            Due {new Date(doc.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3">
        <div className="flex items-center justify-around">
          <button className="flex flex-col items-center gap-1 text-blue-600">
            <FileText className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </button>
          <Link to="/records" className="flex flex-col items-center gap-1 text-gray-400">
            <Filter className="w-6 h-6" />
            <span className="text-xs">Records</span>
          </Link>
          <button 
            onClick={() => navigate('/scan')}
            className="w-14 h-14 -mt-8 bg-blue-600 rounded-full flex items-center justify-center shadow-lg"
          >
            <Camera className="w-7 h-7 text-white" />
          </button>
          <Link to="/settings" className="flex flex-col items-center gap-1 text-gray-400">
            <Bell className="w-6 h-6" />
            <span className="text-xs">Alerts</span>
          </Link>
          <Link to="/family" className="flex flex-col items-center gap-1 text-gray-400">
            <User className="w-6 h-6" />
            <span className="text-xs">Family</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

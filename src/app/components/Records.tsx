import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { ArrowLeft, Search, Filter, SlidersHorizontal, FileText, User, Bell, Camera } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { mockDocuments, categoryLabels, categoryColors, urgencyColors, urgencyLabels } from "../lib/mockData";

const documentImages: Record<string, string> = {
  'government-letter': 'https://images.unsplash.com/photo-1595265616296-b16725dbb72d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2lhbCUyMGdvdmVybm1lbnQlMjBsZXR0ZXIlMjBtYWlsfGVufDF8fHx8MTc3MzQ3MTI3Mnww&ixlib=rb-4.1.0&q=80&w=1080',
  'utility-bill': 'https://images.unsplash.com/photo-1714371981519-6bf0cfe33f4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1dGlsaXR5JTIwZWxlY3RyaWNpdHklMjBiaWxsJTIwcGFwZXJ8ZW58MXx8fHwxNzczNDcxMjcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
  'medical-notice': 'https://images.unsplash.com/photo-1758691461990-03b49d969495?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwYXBwb2ludG1lbnQlMjBsZXR0ZXJ8ZW58MXx8fHwxNzczNDcxMjczfDA&ixlib=rb-4.1.0&q=80&w=1080',
  'school-notice': 'https://images.unsplash.com/photo-1756080030802-3f47a4cc7069?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBwZXJtaXNzaW9uJTIwc2xpcCUyMG5vdGljZXxlbnwxfHx8fDE3NzM0NzEyNzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'bank-statement': 'https://images.unsplash.com/photo-1682287470103-0954b613055a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5rJTIwc3RhdGVtZW50JTIwZG9jdW1lbnR8ZW58MXx8fHwxNzczMzc5NDM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'spam-mail': 'https://images.unsplash.com/photo-1720288954220-bba3be2d1d6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqdW5rJTIwbWFpbCUyMHNwYW0lMjBhZHZlcnRpc2VtZW50fGVufDF8fHx8MTc3MzQ3MTI3NHww&ixlib=rb-4.1.0&q=80&w=1080',
};

type FilterType = 'all' | 'urgent' | 'important' | 'informational';
type CategoryType = 'all' | 'government' | 'utilities' | 'medical' | 'school' | 'banking' | 'spam';

export function Records() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') as CategoryType || 'all';
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>(initialCategory);
  const [showFilters, setShowFilters] = useState(false);

  let filteredDocuments = mockDocuments;

  // Filter by search
  if (searchQuery) {
    filteredDocuments = filteredDocuments.filter(doc => 
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.translatedSummary.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Filter by urgency
  if (selectedFilter !== 'all') {
    filteredDocuments = filteredDocuments.filter(doc => doc.urgency === selectedFilter);
  }

  // Filter by category
  if (selectedCategory !== 'all') {
    filteredDocuments = filteredDocuments.filter(doc => doc.category === selectedCategory);
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={() => navigate('/home')}
            className="w-10 h-10 hover:bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg">All Documents</h1>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="w-10 h-10 hover:bg-gray-100 rounded-full flex items-center justify-center"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11"
          />
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          {/* Urgency Filter */}
          <div className="mb-4">
            <h3 className="text-sm mb-2">Urgency</h3>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedFilter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter('all')}
                className={selectedFilter === 'all' ? 'bg-blue-600' : ''}
              >
                All
              </Button>
              <Button
                variant={selectedFilter === 'urgent' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter('urgent')}
                className={selectedFilter === 'urgent' ? 'bg-red-600' : ''}
              >
                Urgent
              </Button>
              <Button
                variant={selectedFilter === 'important' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter('important')}
                className={selectedFilter === 'important' ? 'bg-amber-600' : ''}
              >
                Important
              </Button>
              <Button
                variant={selectedFilter === 'informational' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter('informational')}
              >
                Informational
              </Button>
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <h3 className="text-sm mb-2">Category</h3>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('all')}
                className={selectedCategory === 'all' ? 'bg-blue-600' : ''}
              >
                All
              </Button>
              {Object.keys(categoryLabels).map(cat => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(cat as CategoryType)}
                  className={selectedCategory === cat ? 'bg-blue-600' : ''}
                >
                  {categoryLabels[cat as keyof typeof categoryLabels]}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results Count */}
      <div className="px-6 py-4">
        <p className="text-sm text-gray-600">
          {filteredDocuments.length} document{filteredDocuments.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Documents List */}
      <div className="px-6 space-y-4 pb-8">
        {filteredDocuments.length === 0 ? (
          <Card className="p-8 text-center">
            <Filter className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg mb-2">No documents found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your filters or search query
            </p>
            <Button onClick={() => {
              setSearchQuery('');
              setSelectedFilter('all');
              setSelectedCategory('all');
            }}>
              Clear Filters
            </Button>
          </Card>
        ) : (
          filteredDocuments.map((doc) => (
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
          ))
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3">
        <div className="flex items-center justify-around">
          <Link to="/home" className="flex flex-col items-center gap-1 text-gray-400">
            <FileText className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </Link>
          <button className="flex flex-col items-center gap-1 text-blue-600">
            <Filter className="w-6 h-6" />
            <span className="text-xs">Records</span>
          </button>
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

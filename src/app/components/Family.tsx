import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, UserPlus, Mail, FileText, User, Filter, Bell, Camera, Users } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { mockFamilyMembers, mockDocuments } from "../lib/mockData";

export function Family() {
  const navigate = useNavigate();
  const [members] = useState(mockFamilyMembers);

  const assignedDocuments = {
    '1': mockDocuments.filter(d => ['1', '2'].includes(d.id)),
    '2': mockDocuments.filter(d => ['3', '4'].includes(d.id)),
    '3': mockDocuments.filter(d => ['5'].includes(d.id)),
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const avatarColors = [
    'bg-blue-600',
    'bg-green-600',
    'bg-purple-600',
    'bg-orange-600',
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 pt-12 pb-8">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={() => navigate('/home')}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl">Family Access</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
        <p className="text-green-100">
          Share and manage documents with your household
        </p>
      </div>

      <div className="px-6 -mt-4 space-y-6">
        {/* Add Member Card */}
        <Card className="p-6 bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-200">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg mb-1">Share with Family</h3>
              <p className="text-sm text-gray-600 mb-4">
                Invite family members to view and manage shared documents together
              </p>
              <Button className="bg-green-600 hover:bg-green-700">
                <UserPlus className="w-4 h-4 mr-2" />
                Invite Family Member
              </Button>
            </div>
          </div>
        </Card>

        {/* Family Members */}
        <div>
          <h2 className="text-lg mb-4">Household Members</h2>
          <div className="space-y-4">
            {members.map((member, index) => {
              const docs = assignedDocuments[member.id as keyof typeof assignedDocuments] || [];
              const unreadCount = docs.filter(d => d.status === 'unread').length;
              
              return (
                <Card key={member.id} className="p-5">
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar className={`w-12 h-12 ${avatarColors[index % avatarColors.length]}`}>
                      <AvatarFallback className="text-white">
                        {getInitials(member.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="text-lg mb-1">{member.name}</h3>
                      <p className="text-sm text-gray-600">{member.role}</p>
                    </div>
                    {member.id !== '1' && (
                      <Button variant="outline" size="sm">
                        Manage
                      </Button>
                    )}
                  </div>

                  {/* Assigned Documents */}
                  {docs.length > 0 && (
                    <div className="pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Mail className="w-4 h-4" />
                          <span>Assigned Documents</span>
                        </div>
                        {unreadCount > 0 && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                            {unreadCount} new
                          </span>
                        )}
                      </div>
                      <div className="space-y-2">
                        {docs.slice(0, 3).map(doc => (
                          <Link to={`/document/${doc.id}`} key={doc.id}>
                            <div className="p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                              <div className="flex items-center justify-between">
                                <div className="flex-1 min-w-0">
                                  <div className="text-sm line-clamp-1">{doc.title}</div>
                                  <div className="text-xs text-gray-500 mt-1">
                                    {new Date(doc.date).toLocaleDateString('en-US', { 
                                      month: 'short', 
                                      day: 'numeric' 
                                    })}
                                  </div>
                                </div>
                                {doc.status === 'unread' && (
                                  <div className="w-2 h-2 bg-blue-600 rounded-full ml-2" />
                                )}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                      {docs.length > 3 && (
                        <button className="text-sm text-blue-600 mt-2">
                          View all {docs.length} documents
                        </button>
                      )}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>

        {/* How It Works */}
        <Card className="p-6 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg mb-1">How Family Sharing Works</h3>
              <p className="text-sm text-gray-600">
                Stay organized together
              </p>
            </div>
          </div>

          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex gap-3">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5">
                1
              </div>
              <p>Invite family members to join your household</p>
            </div>
            <div className="flex gap-3">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5">
                2
              </div>
              <p>Assign specific documents to the right person</p>
            </div>
            <div className="flex gap-3">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5">
                3
              </div>
              <p>Everyone sees what they need to handle and by when</p>
            </div>
            <div className="flex gap-3">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5">
                4
              </div>
              <p>Get notifications and work together on deadlines</p>
            </div>
          </div>
        </Card>

        {/* Privacy Notice */}
        <Card className="p-4 bg-gray-50 border-gray-200">
          <p className="text-xs text-gray-600 leading-relaxed">
            <strong>Privacy & Security:</strong> Family members can only see documents you explicitly share with them. 
            You can remove access at any time. All data is encrypted and secure.
          </p>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3">
        <div className="flex items-center justify-around">
          <Link to="/home" className="flex flex-col items-center gap-1 text-gray-400">
            <FileText className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </Link>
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
          <button className="flex flex-col items-center gap-1 text-blue-600">
            <User className="w-6 h-6" />
            <span className="text-xs">Family</span>
          </button>
        </div>
      </div>
    </div>
  );
}

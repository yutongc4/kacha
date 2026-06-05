import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, Bell, Calendar, Mail, FileText, User, Filter, Camera } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Switch } from "./ui/switch";
import { Badge } from "./ui/badge";
import { mockDocuments } from "../lib/mockData";

export function Settings() {
  const navigate = useNavigate();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [deadlineReminders, setDeadlineReminders] = useState(true);
  const [urgentAlerts, setUrgentAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  const upcomingDeadlines = mockDocuments
    .filter(d => d.deadline && new Date(d.deadline) >= new Date())
    .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 pt-12 pb-8">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={() => navigate('/home')}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl">Alerts & Reminders</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>

      <div className="px-6 -mt-4 space-y-6">
        {/* Notification Settings */}
        <Card className="p-6">
          <div className="flex items-start gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Bell className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg mb-1">Notification Settings</h2>
              <p className="text-sm text-gray-600">
                Control how and when you receive alerts
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <div className="mb-1">Push Notifications</div>
                <div className="text-sm text-gray-600">
                  Receive alerts on your device
                </div>
              </div>
              <Switch
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
              />
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <div className="mb-1">Deadline Reminders</div>
                <div className="text-sm text-gray-600">
                  Get notified 3 days before due dates
                </div>
              </div>
              <Switch
                checked={deadlineReminders}
                onCheckedChange={setDeadlineReminders}
                disabled={!notificationsEnabled}
              />
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <div className="mb-1">Urgent Document Alerts</div>
                <div className="text-sm text-gray-600">
                  Immediate notification for urgent items
                </div>
              </div>
              <Switch
                checked={urgentAlerts}
                onCheckedChange={setUrgentAlerts}
                disabled={!notificationsEnabled}
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <div className="mb-1">Weekly Summary</div>
                <div className="text-sm text-gray-600">
                  Email digest every Sunday
                </div>
              </div>
              <Switch
                checked={weeklyDigest}
                onCheckedChange={setWeeklyDigest}
              />
            </div>
          </div>
        </Card>

        {/* Upcoming Deadlines */}
        <Card className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
              <Calendar className="w-5 h-5 text-orange-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg mb-1">Upcoming Deadlines</h2>
              <p className="text-sm text-gray-600">
                Items that need attention soon
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {upcomingDeadlines.length === 0 ? (
              <p className="text-gray-500 text-center py-4">
                No upcoming deadlines
              </p>
            ) : (
              upcomingDeadlines.map((doc) => {
                const daysUntil = Math.ceil(
                  (new Date(doc.deadline!).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                );
                return (
                  <Link to={`/document/${doc.id}`} key={doc.id}>
                    <div className="p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h3 className="text-sm line-clamp-2">{doc.title}</h3>
                        <Badge className="bg-orange-100 text-orange-700 text-xs whitespace-nowrap">
                          {daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-600">
                        Due {new Date(doc.deadline!).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </Card>

        {/* Recent Notifications */}
        <Card className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <Mail className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg mb-1">Recent Alerts</h2>
              <p className="text-sm text-gray-600">
                Notification history from the past week
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-red-50 border border-red-100">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bell className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-sm mb-1">IRS Notice - Action Required</div>
                  <div className="text-xs text-gray-600">Due in 6 days • March 10, 2026</div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-amber-50 border border-amber-100">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bell className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-sm mb-1">Electric Bill Payment Due Soon</div>
                  <div className="text-xs text-gray-600">Due in 11 days • March 12, 2026</div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-green-50 border border-green-100">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bell className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-sm mb-1">Doctor's Appointment Reminder</div>
                  <div className="text-xs text-gray-600">March 18, 10:30 AM • March 8, 2026</div>
                </div>
              </div>
            </div>
          </div>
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
          <button className="flex flex-col items-center gap-1 text-blue-600">
            <Bell className="w-6 h-6" />
            <span className="text-xs">Alerts</span>
          </button>
          <Link to="/family" className="flex flex-col items-center gap-1 text-gray-400">
            <User className="w-6 h-6" />
            <span className="text-xs">Family</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

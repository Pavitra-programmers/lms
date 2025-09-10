import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ScrollArea } from "./ui/scroll-area";
import { Switch } from "./ui/switch";
import { Bell, AlertTriangle, CheckCircle, Info, X, Settings, Filter, Mark } from "lucide-react";

interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error' | 'assignment' | 'grade' | 'system';
  title: string;
  message: string;
  time: string;
  read: boolean;
  actionable?: boolean;
  priority: 'high' | 'medium' | 'low';
  category: string;
  sender?: {
    name: string;
    avatar?: string;
    role: string;
  };
}

interface NotificationCenterProps {
  userRole: 'student' | 'instructor' | 'admin';
}

export function NotificationCenter({ userRole }: NotificationCenterProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [showSettings, setShowSettings] = useState(false);

  const notifications: Notification[] = [
    {
      id: '1',
      type: 'assignment',
      title: 'Assignment Due Tomorrow',
      message: 'Deep Learning Project CNN Implementation is due tomorrow at 11:59 PM',
      time: '2 hours ago',
      read: false,
      actionable: true,
      priority: 'high',
      category: 'Academic',
      sender: {
        name: 'Dr. Priya Sharma',
        avatar: '/avatar1.jpg',
        role: 'Professor'
      }
    },
    {
      id: '2',
      type: 'grade',
      title: 'New Grade Available',
      message: 'Your grade for Advanced Algorithms Midterm has been published: A (95/100)',
      time: '4 hours ago',
      read: false,
      actionable: false,
      priority: 'medium',
      category: 'Academic',
      sender: {
        name: 'Prof. Uday Khedker',
        avatar: '/avatar2.jpg',
        role: 'Professor'
      }
    },
    {
      id: '3',
      type: 'info',
      title: 'Study Group Invitation',
      message: 'You have been invited to join the Machine Learning Masters study group',
      time: '6 hours ago',
      read: false,
      actionable: true,
      priority: 'medium',
      category: 'Social',
      sender: {
        name: 'Arjun Kumar',
        avatar: '/avatar3.jpg',
        role: 'Student'
      }
    },
    {
      id: '4',
      type: 'system',
      title: 'System Maintenance',
      message: 'The LMS will be undergoing scheduled maintenance tonight from 2:00 AM to 4:00 AM',
      time: '8 hours ago',
      read: true,
      actionable: false,
      priority: 'low',
      category: 'System',
      sender: {
        name: 'IISc IT Team',
        role: 'Administrator'
      }
    },
    {
      id: '5',
      type: 'success',
      title: 'Research Paper Accepted',
      message: 'Your paper "Novel Approaches to Computer Vision" has been accepted for publication',
      time: '1 day ago',
      read: false,
      actionable: true,
      priority: 'high',
      category: 'Research',
      sender: {
        name: 'Journal Committee',
        role: 'External'
      }
    },
    {
      id: '6',
      type: 'warning',
      title: 'Low Attendance Alert',
      message: 'Your attendance in Computer Vision (CS7510) is below the required 75%',
      time: '2 days ago',
      read: true,
      actionable: true,
      priority: 'high',
      category: 'Academic'
    }
  ];

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'success': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'assignment': return <Bell className="h-4 w-4 text-blue-500" />;
      case 'grade': return <CheckCircle className="h-4 w-4 text-purple-500" />;
      case 'system': return <Settings className="h-4 w-4 text-gray-500" />;
      default: return <Info className="h-4 w-4 text-blue-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50 dark:bg-red-900/10';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-900/10';
      case 'low': return 'border-l-green-500 bg-green-50 dark:bg-green-900/10';
      default: return 'border-l-gray-500 bg-gray-50 dark:bg-gray-900/10';
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'unread') return !notification.read;
    if (activeFilter === 'high') return notification.priority === 'high';
    return notification.category.toLowerCase() === activeFilter;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="academic-title text-2xl">Notification Center</h1>
          <p className="text-muted-foreground">
            Stay updated with all your academic activities and important announcements
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
            {unreadCount} new
          </Badge>
          <Button variant="outline" size="sm">
            <Mark className="h-4 w-4 mr-2" />
            Mark All Read
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="prestigious-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                <Bell className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{notifications.length}</div>
                <div className="text-xs text-muted-foreground">Total</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="prestigious-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-red-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-red-600">{notifications.filter(n => n.priority === 'high').length}</div>
                <div className="text-xs text-muted-foreground">High Priority</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="prestigious-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
                <Bell className="h-4 w-4 text-yellow-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-600">{notifications.filter(n => n.actionable).length}</div>
                <div className="text-xs text-muted-foreground">Actionable</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="prestigious-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{notifications.filter(n => n.read).length}</div>
                <div className="text-xs text-muted-foreground">Read</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Notifications List */}
        <div className="lg:col-span-3">
          <Card className="prestigious-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>All Notifications</CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setShowSettings(!showSettings)}>
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs value={activeFilter} onValueChange={setActiveFilter}>
                <TabsList className="grid w-full grid-cols-6">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="unread">Unread</TabsTrigger>
                  <TabsTrigger value="high">Priority</TabsTrigger>
                  <TabsTrigger value="academic">Academic</TabsTrigger>
                  <TabsTrigger value="social">Social</TabsTrigger>
                  <TabsTrigger value="system">System</TabsTrigger>
                </TabsList>

                <TabsContent value={activeFilter} className="mt-6">
                  <ScrollArea className="h-[600px] pr-4">
                    <div className="space-y-4">
                      {filteredNotifications.map((notification) => (
                        <div 
                          key={notification.id} 
                          className={`border-l-4 rounded-lg p-4 transition-all hover:shadow-md ${getPriorityColor(notification.priority)} ${
                            !notification.read ? 'shadow-sm' : 'opacity-75'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3 flex-1">
                              {getNotificationIcon(notification.type)}
                              
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between mb-2">
                                  <h4 className="font-medium text-sm">{notification.title}</h4>
                                  <div className="flex items-center gap-2">
                                    {!notification.read && (
                                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                    )}
                                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                      <X className="h-3 w-3" />
                                    </Button>
                                  </div>
                                </div>

                                <p className="text-sm text-muted-foreground mb-3">
                                  {notification.message}
                                </p>

                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    {notification.sender && (
                                      <div className="flex items-center gap-2">
                                        <Avatar className="h-6 w-6">
                                          <AvatarImage src={notification.sender.avatar} />
                                          <AvatarFallback className="text-xs">
                                            {notification.sender.name.split(' ').map(n => n[0]).join('')}
                                          </AvatarFallback>
                                        </Avatar>
                                        <div className="text-xs">
                                          <div className="font-medium">{notification.sender.name}</div>
                                          <div className="text-muted-foreground">{notification.sender.role}</div>
                                        </div>
                                      </div>
                                    )}
                                  </div>

                                  <div className="flex items-center gap-2">
                                    <Badge variant="outline" className="text-xs">
                                      {notification.category}
                                    </Badge>
                                    <span className="text-xs text-muted-foreground">
                                      {notification.time}
                                    </span>
                                  </div>
                                </div>

                                {notification.actionable && (
                                  <div className="flex gap-2 mt-3">
                                    <Button size="sm" variant="default">
                                      Take Action
                                    </Button>
                                    <Button size="sm" variant="outline">
                                      Dismiss
                                    </Button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Settings Panel */}
        <div className="space-y-6">
          <Card className="prestigious-card">
            <CardHeader>
              <CardTitle className="text-lg">Notification Settings</CardTitle>
              <CardDescription>Customize your notification preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-sm">Assignment Reminders</div>
                    <div className="text-xs text-muted-foreground">Get notified about upcoming deadlines</div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-sm">Grade Notifications</div>
                    <div className="text-xs text-muted-foreground">Instant notifications for new grades</div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-sm">Study Group Invites</div>
                    <div className="text-xs text-muted-foreground">Get invited to study sessions</div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-sm">System Updates</div>
                    <div className="text-xs text-muted-foreground">Important system announcements</div>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-sm">Research Updates</div>
                    <div className="text-xs text-muted-foreground">Publication and research news</div>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="prestigious-card">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start">
                Mark All as Read
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                Clear Read Notifications
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                Export Notifications
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                Notification History
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
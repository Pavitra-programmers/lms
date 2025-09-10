import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ComposedChart } from 'recharts';
import { Calendar, BookOpen, GraduationCap, Users, Clock, TrendingUp, TrendingDown, Award, AlertTriangle, CheckCircle, Globe, FileText, Star, Target, Building, Bell, Brain, Zap, Trophy, Flame, Activity, Sparkles, Eye, MessageSquare, ThumbsUp, Share2, Download, Filter, Search, ChevronRight, BarChart3, PieChart as PieChartIcon, LineChart as LineChartIcon, Mail, Phone } from "lucide-react";

interface DashboardProps {
  userRole: 'student' | 'instructor' | 'admin';
}

interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  title: string;
  message: string;
  time: string;
  read: boolean;
  actionable?: boolean;
}

interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  confidence: number;
  type: 'study' | 'research' | 'career' | 'collaboration';
  priority: 'high' | 'medium' | 'low';
}

export function Dashboard({ userRole }: DashboardProps) {
  // Enhanced notifications system
  const notifications: Notification[] = [
    { 
      id: '1', 
      type: 'warning', 
      title: 'Assignment Due Soon', 
      message: 'Deep Learning Project due in 2 days', 
      time: '2 hours ago',
      read: false,
      actionable: true
    },
    { 
      id: '2', 
      type: 'success', 
      title: 'Grade Published', 
      message: 'Advanced Algorithms - Grade: A', 
      time: '4 hours ago',
      read: false
    },
    { 
      id: '3', 
      type: 'info', 
      title: 'New Resource Available', 
      message: 'Computer Vision lecture notes uploaded', 
      time: '1 day ago',
      read: true
    },
    { 
      id: '4', 
      type: 'error', 
      title: 'System Maintenance', 
      message: 'Server maintenance scheduled for tonight', 
      time: '2 days ago',
      read: true
    }
  ];

  // AI-powered recommendations
  const aiRecommendations: AIRecommendation[] = userRole === 'student' ? [
    {
      id: '1',
      title: 'Study Group Opportunity',
      description: 'Join a study group for Machine Learning with similar-performing peers',
      confidence: 85,
      type: 'study',
      priority: 'high'
    },
    {
      id: '2',
      title: 'Research Paper Suggestion',
      description: 'Based on your interests, consider reading "Attention Is All You Need"',
      confidence: 92,
      type: 'research',
      priority: 'medium'
    },
    {
      id: '3',
      title: 'Career Path Guidance',
      description: 'Your performance suggests strong potential in Computer Vision research',
      confidence: 78,
      type: 'career',
      priority: 'medium'
    }
  ] : userRole === 'instructor' ? [
    {
      id: '1',
      title: 'Teaching Enhancement',
      description: 'Consider using interactive coding exercises for better engagement',
      confidence: 88,
      type: 'study',
      priority: 'high'
    },
    {
      id: '2',
      title: 'Research Collaboration',
      description: 'Dr. Smith from Stanford shares similar research interests',
      confidence: 75,
      type: 'collaboration',
      priority: 'medium'
    }
  ] : [
    {
      id: '1',
      title: 'Resource Optimization',
      description: 'Consider redistributing teaching loads for better faculty satisfaction',
      confidence: 82,
      type: 'study',
      priority: 'high'
    }
  ];

  // Gamification data
  const achievements = userRole === 'student' ? [
    { name: 'Academic Excellence', description: 'Maintained CGPA > 8.5', earned: true, rarity: 'rare' },
    { name: 'Research Pioneer', description: 'First publication', earned: true, rarity: 'uncommon' },
    { name: 'Collaboration Master', description: 'Completed 5 group projects', earned: false, rarity: 'common' },
    { name: 'Innovation Award', description: 'Best project award', earned: false, rarity: 'legendary' }
  ] : userRole === 'instructor' ? [
    { name: 'Teaching Excellence', description: 'Student rating > 4.5', earned: true, rarity: 'rare' },
    { name: 'Research Impact', description: 'H-index > 40', earned: true, rarity: 'epic' },
    { name: 'Mentor Extraordinaire', description: 'Supervised 20+ students', earned: false, rarity: 'legendary' }
  ] : [
    { name: 'Institutional Leader', description: 'Led major policy changes', earned: true, rarity: 'legendary' },
    { name: 'Budget Master', description: 'Optimized departmental expenses', earned: true, rarity: 'rare' }
  ];

  // Enhanced study/work streaks
  const currentStreak = userRole === 'student' ? 12 : userRole === 'instructor' ? 45 : 180;
  const bestStreak = userRole === 'student' ? 28 : userRole === 'instructor' ? 89 : 365;

  // Learning/research insights
  const studyHours = [
    { day: 'Mon', hours: 4.5, focus: 85 },
    { day: 'Tue', hours: 6.2, focus: 92 },
    { day: 'Wed', hours: 3.8, focus: 78 },
    { day: 'Thu', hours: 5.5, focus: 88 },
    { day: 'Fri', hours: 4.0, focus: 82 },
    { day: 'Sat', hours: 7.2, focus: 95 },
    { day: 'Sun', hours: 5.8, focus: 90 }
  ];

  // Skill radar for students
  const skillData = [
    { skill: 'Machine Learning', level: 85, potential: 95 },
    { skill: 'Algorithms', level: 92, potential: 98 },
    { skill: 'Systems', level: 78, potential: 88 },
    { skill: 'Theory', level: 88, potential: 92 },
    { skill: 'Research', level: 82, potential: 90 },
    { skill: 'Communication', level: 75, potential: 85 }
  ];

  // Enhanced peer comparison
  const peerComparison = [
    { metric: 'CGPA', you: 8.75, peers: 8.2, top10: 9.1 },
    { metric: 'Research', you: 3, peers: 1.5, top10: 5.2 },
    { metric: 'Projects', you: 8, peers: 6, top10: 12 },
    { metric: 'Collaboration', you: 7, peers: 5, top10: 9 }
  ];

  // Real-time activity feed
  const activityFeed = [
    { action: 'completed', target: 'Machine Learning Assignment', time: '2 minutes ago', type: 'academic' },
    { action: 'joined', target: 'Computer Vision Study Group', time: '15 minutes ago', type: 'social' },
    { action: 'achieved', target: '7-day study streak', time: '1 hour ago', type: 'achievement' },
    { action: 'published', target: 'Research Note on CNNs', time: '3 hours ago', type: 'research' }
  ];

  const upcomingAssignments = [
    { id: 1, title: "Deep Learning Project - CNN Implementation", course: "CS7015", dueDate: "Sep 2", priority: "high", timeLeft: "2 days" },
    { id: 2, title: "Research Paper Review - Information Retrieval", course: "CS6370", dueDate: "Sep 5", priority: "medium", timeLeft: "5 days" },
    { id: 3, title: "Quantum Algorithm Analysis", course: "CS8803", dueDate: "Sep 8", priority: "low", timeLeft: "8 days" },
    { id: 4, title: "Database Systems Project", course: "CS6380", dueDate: "Sep 12", priority: "medium", timeLeft: "12 days" },
  ];

  const recentCourses = [
    { id: 1, name: "Advanced Machine Learning", code: "CS7641", progress: 75, instructor: "Dr. Priya Sharma", nextClass: "Wed 10:00 AM", attendance: 92 },
    { id: 2, name: "Information Retrieval", code: "CS6370", progress: 60, instructor: "Prof. Uday Khedker", nextClass: "Thu 2:00 PM", attendance: 88 },
    { id: 3, name: "Advanced Algorithms", code: "CS6363", progress: 85, instructor: "Dr. Anand Raghunathan", nextClass: "Fri 11:00 AM", attendance: 95 },
    { id: 4, name: "Computer Vision", code: "CS7510", progress: 45, instructor: "Dr. Venkatesh Babu", nextClass: "Mon 9:00 AM", attendance: 90 },
  ];

  // Analytics data for detailed dashboards
  const studentPerformanceData = [
    { subject: "Machine Learning", score: 88, average: 82 },
    { subject: "Algorithms", score: 92, average: 85 },
    { subject: "Computer Vision", score: 85, average: 78 },
    { subject: "Information Retrieval", score: 90, average: 83 },
    { subject: "Database Systems", score: 87, average: 80 }
  ];

  const weeklyProgress = [
    { week: "W1", completed: 8, assigned: 10 },
    { week: "W2", completed: 12, assigned: 15 },
    { week: "W3", completed: 18, assigned: 20 },
    { week: "W4", completed: 25, assigned: 28 },
    { week: "W5", completed: 32, assigned: 35 },
    { week: "W6", completed: 38, assigned: 42 }
  ];

  const instructorAnalytics = [
    { course: "ML Basics", students: 45, avgGrade: 85, engagement: 92 },
    { course: "Advanced ML", students: 32, avgGrade: 88, engagement: 95 },
    { course: "Deep Learning", students: 28, avgGrade: 87, engagement: 90 },
  ];

  const researchProgress = [
    { month: "Jan", papers: 2, citations: 45 },
    { month: "Feb", papers: 1, citations: 52 },
    { month: "Mar", papers: 3, citations: 48 },
    { month: "Apr", papers: 2, citations: 61 },
    { month: "May", papers: 4, citations: 55 },
    { month: "Jun", papers: 2, citations: 58 }
  ];

  const adminMetrics = [
    { department: "CSA", students: 380, satisfaction: 4.6 },
    { department: "CDS", students: 180, satisfaction: 4.5 },
    { department: "EE", students: 420, satisfaction: 4.7 },
    { department: "ME", students: 310, satisfaction: 4.4 },
    { department: "ChE", students: 220, satisfaction: 4.5 }
  ];

  const stats = userRole === 'student' 
    ? [
        { title: "Enrolled Courses", value: "4", icon: BookOpen, description: "PhD coursework", trend: "+1 this semester", color: "blue" },
        { title: "Current CGPA", value: "8.75", icon: TrendingUp, description: "Academic performance", trend: "+0.15 this sem", color: "green" },
        { title: "Research Projects", value: "2", icon: GraduationCap, description: "Active projects", trend: "1 completed", color: "purple" },
        { title: "Publications", value: "3", icon: FileText, description: "Under review", trend: "2 accepted", color: "orange" },
      ]
    : userRole === 'instructor' ? [
        { title: "Total Students", value: "156", icon: Users, description: "Across all courses", trend: "+12 this semester", color: "blue" },
        { title: "Teaching Load", value: "12h/week", icon: Clock, description: "Current workload", trend: "Optimal range", color: "green" },
        { title: "Research Projects", value: "5", icon: Target, description: "Active research", trend: "2 new grants", color: "purple" },
        { title: "H-Index", value: "42", icon: Award, description: "Research impact", trend: "+3 this year", color: "orange" },
      ]
    : [
        { title: "Faculty Members", value: "210", icon: Users, description: "Active faculty", trend: "+15% retention", color: "blue" },
        { title: "Total Students", value: "2,847", icon: GraduationCap, description: "All programs", trend: "+5.2% growth", color: "green" },
        { title: "Research Funding", value: "₹128Cr", icon: TrendingUp, description: "This year", trend: "+18% YoY", color: "purple" },
        { title: "Global Ranking", value: "#1", icon: Globe, description: "In India (QS)", trend: "Maintained", color: "orange" },
      ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-600 bg-gray-100 dark:bg-gray-800';
      case 'uncommon': return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'rare': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20';
      case 'epic': return 'text-purple-600 bg-purple-100 dark:bg-purple-900/20';
      case 'legendary': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-800';
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'success': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      default: return <Bell className="h-4 w-4 text-blue-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header with Smart Notifications */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="academic-title text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Welcome back! 🎓
          </h1>
          <p className="text-muted-foreground mt-2">
            {userRole === 'student' 
              ? "Your AI-powered academic companion with personalized insights and recommendations."
              : userRole === 'instructor'
              ? "Advanced teaching analytics with AI-driven student engagement insights."
              : "Comprehensive institutional intelligence with predictive analytics."}
          </p>
        </div>

        {/* Real-time Notifications Panel */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <Button variant="outline" size="sm" className="relative">
              <Bell className="h-4 w-4" />
              <span className="absolute -top-2 -right-2 h-5 w-5 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                {notifications.filter(n => !n.read).length}
              </span>
            </Button>
          </div>

          {/* Streak Counter */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-orange-100 to-red-100 dark:from-orange-900/20 dark:to-red-900/20 rounded-lg">
            <Flame className="h-4 w-4 text-orange-500" />
            <div className="text-sm">
              <span className="font-bold text-orange-600">{currentStreak}</span>
              <span className="text-orange-500 ml-1">day streak</span>
            </div>
          </div>

          {/* AI Status Indicator */}
          <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg">
            <Brain className="h-4 w-4 text-purple-500" />
            <div className="text-sm">
              <span className="font-bold text-purple-600">AI Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications Banner */}
      {notifications.filter(n => !n.read && n.actionable).length > 0 && (
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/10 dark:to-orange-900/10 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Zap className="h-5 w-5 text-yellow-600 animate-pulse" />
            <div className="flex-1">
              <h3 className="font-medium text-yellow-800 dark:text-yellow-200">Action Required</h3>
              <p className="text-sm text-yellow-700 dark:text-yellow-300">
                {notifications.filter(n => !n.read && n.actionable)[0]?.message}
              </p>
            </div>
            <Button size="sm" variant="outline" className="border-yellow-300 hover:bg-yellow-100">
              Take Action
            </Button>
          </div>
        </div>
      )}

      {/* Enhanced Stats Grid with Interactive Elements */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={stat.title} className="prestigious-card group hover:shadow-lg transition-all duration-300 cursor-pointer relative overflow-hidden">
            {/* Animated background gradient */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${
              stat.color === 'blue' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
              stat.color === 'green' ? 'bg-gradient-to-br from-green-500 to-green-600' :
              stat.color === 'purple' ? 'bg-gradient-to-br from-purple-500 to-purple-600' :
              'bg-gradient-to-br from-orange-500 to-orange-600'
            }`}></div>
            
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
              <CardTitle className="text-sm font-medium group-hover:text-white transition-colors">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${
                stat.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/20' :
                stat.color === 'green' ? 'bg-green-100 dark:bg-green-900/20' :
                stat.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/20' :
                'bg-orange-100 dark:bg-orange-900/20'
              }`}>
                <stat.icon className={`h-4 w-4 ${
                  stat.color === 'blue' ? 'text-blue-600' :
                  stat.color === 'green' ? 'text-green-600' :
                  stat.color === 'purple' ? 'text-purple-600' :
                  'text-orange-600'
                }`} />
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="text-3xl font-bold research-metric bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-1">
                  <TrendingUp className="h-3 w-3 text-green-600" />
                  <span className="text-xs text-green-600 font-medium">{stat.trend}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">View details</span>
                </div>
              </div>
              
              {/* Mini progress indicator */}
              <div className="mt-2">
                <Progress 
                  value={75 + (index * 5)} 
                  className="h-1" 
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* AI Recommendations Section */}
      <Card className="prestigious-card border-purple-200 dark:border-purple-800">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/10 dark:to-blue-900/10">
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-600" />
            AI-Powered Recommendations
            <Badge variant="secondary" className="ml-2 bg-purple-100 text-purple-800">
              {aiRecommendations.length} new
            </Badge>
          </CardTitle>
          <CardDescription>
            Personalized insights based on your academic patterns and performance
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {aiRecommendations.map((rec) => (
            <div key={rec.id} className="p-3 border rounded-lg hover:bg-muted/30 transition-colors group">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-medium text-sm truncate group-hover:text-purple-600 transition-colors">{rec.title}</h4>
                    <Badge variant={rec.priority === 'high' ? 'destructive' : rec.priority === 'medium' ? 'default' : 'secondary'} className="text-xs shrink-0">
                      {rec.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{rec.description}</p>
                  <div className="flex items-center gap-3 text-xs">
                    <div className="flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-purple-500" />
                      <span>{rec.confidence}%</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {rec.type}
                    </Badge>
                  </div>
                  <Progress value={rec.confidence} className="h-1 mt-2" />
                </div>
                <Button size="sm" variant="outline" className="shrink-0">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Enhanced Dashboard with Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 h-auto p-1">
          <TabsTrigger value="overview" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm p-2">
            <Activity className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">Overview</span>
            <span className="sm:hidden">Home</span>
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm p-2">
            <BarChart3 className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">Analytics</span>
            <span className="sm:hidden">Stats</span>
          </TabsTrigger>
          <TabsTrigger value="social" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm p-2">
            <Users className="h-3 w-3 sm:h-4 sm:w-4" />
            Social
          </TabsTrigger>
          <TabsTrigger value="achievements" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm p-2">
            <Trophy className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">Achievements</span>
            <span className="sm:hidden">Awards</span>
          </TabsTrigger>
          {userRole === 'student' && (
            <TabsTrigger value="skills" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm p-2">
              <Target className="h-3 w-3 sm:h-4 sm:w-4" />
              Skills
            </TabsTrigger>
          )}
          <TabsTrigger value="insights" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm p-2">
            <Brain className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="hidden lg:inline">AI Insights</span>
            <span className="lg:hidden">AI</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Main Dashboard Content */}
          <div className="grid gap-6 lg:grid-cols-7">
            {/* Courses Section */}
            <Card className="lg:col-span-4 prestigious-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {userRole === 'student' ? <BookOpen className="h-5 w-5" /> : <Users className="h-5 w-5" />}
                  {userRole === 'student' ? 'Your Courses' : userRole === 'instructor' ? 'Your Classes' : 'Department Overview'}
                </CardTitle>
                <CardDescription>
                  {userRole === 'student' 
                    ? 'Course progress and upcoming sessions'
                    : userRole === 'instructor'
                    ? 'Teaching schedule and class analytics'
                    : 'Institutional performance metrics'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {userRole !== 'admin' ? recentCourses.map((course) => (
                  <div key={course.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                          <BookOpen className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">{course.name}</p>
                          <p className="text-sm text-muted-foreground">{course.instructor}</p>
                        </div>
                      </div>
                      <Badge variant="secondary">{course.code}</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Progress</span>
                        <span className="research-metric">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Next: {course.nextClass}</span>
                        <span>Attendance: {course.attendance}%</span>
                      </div>
                    </div>
                  </div>
                )) : adminMetrics.map((dept, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                        <Building className="h-4 w-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium">{dept.department}</p>
                        <p className="text-sm text-muted-foreground">{dept.students} students</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="research-metric">{dept.satisfaction}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Right Sidebar */}
            <div className="lg:col-span-3 space-y-6">
              {/* Assignments/Tasks */}
              <Card className="prestigious-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    {userRole === 'student' ? 'Upcoming Assignments' : userRole === 'instructor' ? 'Teaching Schedule' : 'Key Metrics'}
                  </CardTitle>
                  <CardDescription>
                    {userRole === 'student' 
                      ? 'Deadlines approaching'
                      : userRole === 'instructor'
                      ? 'Your upcoming classes'
                      : 'Important indicators'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {userRole === 'student' ? upcomingAssignments.map((assignment) => (
                    <div key={assignment.id} className="flex items-start gap-3 p-3 border rounded-lg">
                      <div className={`p-1 rounded-full ${
                        assignment.priority === 'high' ? 'bg-red-100 dark:bg-red-900/20' :
                        assignment.priority === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/20' :
                        'bg-green-100 dark:bg-green-900/20'
                      }`}>
                        <AlertTriangle className={`h-3 w-3 ${
                          assignment.priority === 'high' ? 'text-red-600' :
                          assignment.priority === 'medium' ? 'text-yellow-600' :
                          'text-green-600'
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{assignment.title}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-muted-foreground">{assignment.course}</span>
                          <Badge variant={assignment.priority === 'high' ? 'destructive' : 'outline'} className="text-xs">
                            {assignment.timeLeft}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  )) : userRole === 'instructor' ? [
                    { time: "9:00 AM", course: "ML Basics", room: "CSA-101" },
                    { time: "2:00 PM", course: "Advanced ML", room: "CSA-205" },
                    { time: "4:00 PM", course: "Office Hours", room: "Faculty Room" }
                  ].map((schedule, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                      <Clock className="h-4 w-4 text-blue-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{schedule.course}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{schedule.time}</span>
                          <span>{schedule.room}</span>
                        </div>
                      </div>
                    </div>
                  )) : [
                    { label: "Placement Rate", value: "93%", icon: TrendingUp, color: "green" },
                    { label: "Research Output", value: "2.5K papers", icon: FileText, color: "blue" },
                    { label: "International Students", value: "52", icon: Globe, color: "purple" }
                  ].map((metric, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className={
                        metric.color === 'green' ? 'p-2 bg-green-100 dark:bg-green-900/20 rounded-lg' :
                        metric.color === 'blue' ? 'p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg' :
                        'p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg'
                      }>
                        <metric.icon className={
                          metric.color === 'green' ? 'h-4 w-4 text-green-600' :
                          metric.color === 'blue' ? 'h-4 w-4 text-blue-600' :
                          'h-4 w-4 text-purple-600'
                        } />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{metric.label}</p>
                        <p className="text-lg font-bold research-metric">{metric.value}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="prestigious-card">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {(userRole === 'student' ? [
                    "Submit Assignment",
                    "Join Virtual Class",
                    "View Grades",
                    "Download Materials"
                  ] : userRole === 'instructor' ? [
                    "Create Assignment",
                    "Grade Submissions", 
                    "Schedule Meeting",
                    "View Analytics"
                  ] : [
                    "Generate Report",
                    "Faculty Management",
                    "Budget Review",
                    "System Settings"
                  ]).map((action, index) => (
                    <button key={index} className="w-full text-left p-2 text-sm hover:bg-muted rounded-lg transition-colors">
                      {action}
                    </button>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Real-time Activity Feed */}
          <Card className="prestigious-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-green-600" />
                Live Activity Feed
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse ml-2"></div>
              </CardTitle>
              <CardDescription>Your recent academic activities and achievements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {activityFeed.map((activity, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/30 transition-colors">
                  <div className={`p-2 rounded-full ${
                    activity.type === 'academic' ? 'bg-blue-100 dark:bg-blue-900/20' :
                    activity.type === 'social' ? 'bg-green-100 dark:bg-green-900/20' :
                    activity.type === 'achievement' ? 'bg-yellow-100 dark:bg-yellow-900/20' :
                    'bg-purple-100 dark:bg-purple-900/20'
                  }`}>
                    {activity.type === 'academic' && <BookOpen className="h-4 w-4 text-blue-600" />}
                    {activity.type === 'social' && <Users className="h-4 w-4 text-green-600" />}
                    {activity.type === 'achievement' && <Trophy className="h-4 w-4 text-yellow-600" />}
                    {activity.type === 'research' && <FileText className="h-4 w-4 text-purple-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-medium">You {activity.action}</span> {activity.target}
                    </p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <ThumbsUp className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">3</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Enhanced Analytics Section */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Study Hours & Focus Analysis */}
            <Card className="prestigious-card lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    Weekly Study Pattern
                  </CardTitle>
                  <CardDescription>Study hours and focus levels throughout the week</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={studyHours}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip 
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-white dark:bg-gray-800 p-3 border rounded-lg shadow-lg">
                              <p className="font-medium">{label}</p>
                              <p className="text-blue-600">Hours: {payload[0]?.value}</p>
                              <p className="text-purple-600">Focus: {payload[1]?.value}%</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar yAxisId="left" dataKey="hours" fill="#3b82f6" name="Study Hours" />
                    <Line yAxisId="right" type="monotone" dataKey="focus" stroke="#8b5cf6" strokeWidth={3} name="Focus Level" />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Average Score</span>
                    <span className="text-lg font-bold text-green-600">88.6%</span>
                  </div>
                  <Progress value={88.6} className="h-2" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Improvement Rate</span>
                    <span className="text-lg font-bold text-blue-600">+12%</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Consistency</span>
                    <span className="text-lg font-bold text-purple-600">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>

                <div className="pt-4 border-t">
                  <div className="text-center space-y-2">
                    <div className="text-2xl font-bold text-orange-600">{currentStreak}</div>
                    <div className="text-xs text-muted-foreground">Current Streak</div>
                    <div className="text-xs text-muted-foreground">Best: {bestStreak} days</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Analytics Charts */}
          <div className="grid gap-6 md:grid-cols-2">
            {userRole === 'student' && (
              <>
                <Card className="prestigious-card">
                  <CardHeader>
                    <CardTitle>Performance Analytics</CardTitle>
                    <CardDescription>Your academic performance across subjects</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={studentPerformanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="subject" angle={-45} textAnchor="end" height={80} />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="score" fill="#3b82f6" name="Your Score" />
                        <Bar dataKey="average" fill="#94a3b8" name="Class Average" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="prestigious-card">
                  <CardHeader>
                    <CardTitle>Weekly Progress</CardTitle>
                    <CardDescription>Assignment completion trends</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={weeklyProgress}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="week" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={3} />
                        <Line type="monotone" dataKey="assigned" stroke="#f59e0b" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </>
            )}

            {userRole === 'instructor' && (
              <>
                <Card className="prestigious-card">
                  <CardHeader>
                    <CardTitle>Course Performance</CardTitle>
                    <CardDescription>Student engagement and grades by course</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={instructorAnalytics}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="course" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="avgGrade" fill="#3b82f6" name="Average Grade" />
                        <Bar dataKey="engagement" fill="#10b981" name="Engagement %" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="prestigious-card">
                  <CardHeader>
                    <CardTitle>Research Output</CardTitle>
                    <CardDescription>Publications and citations over time</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={researchProgress}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="papers" stroke="#8b5cf6" strokeWidth={3} />
                        <Line type="monotone" dataKey="citations" stroke="#f59e0b" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </>
            )}

            {userRole === 'admin' && (
              <>
                <Card className="prestigious-card">
                  <CardHeader>
                    <CardTitle>Department Satisfaction</CardTitle>
                    <CardDescription>Student satisfaction scores by department</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={adminMetrics}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="department" />
                        <YAxis domain={[4.0, 5.0]} />
                        <Tooltip />
                        <Bar dataKey="satisfaction" fill="#10b981" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="prestigious-card">
                  <CardHeader>
                    <CardTitle>Student Distribution</CardTitle>
                    <CardDescription>Enrollment across departments</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={adminMetrics}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ department, percent }) => `${department}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="students"
                        >
                          {adminMetrics.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][index % 5]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </TabsContent>

        <TabsContent value="social" className="space-y-6">
          {/* Social Learning Features */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-600" />
                  Study Groups & Collaborations
                </CardTitle>
                <CardDescription>Connect with peers and join study sessions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: 'Machine Learning Masters', members: 12, subject: 'CS7641', nextSession: 'Today 7:00 PM' },
                  { name: 'Algorithm Aces', members: 8, subject: 'CS6363', nextSession: 'Tomorrow 6:00 PM' },
                  { name: 'Computer Vision Club', members: 15, subject: 'CS7510', nextSession: 'Wed 8:00 PM' }
                ].map((group, index) => (
                  <div key={index} className="p-4 border rounded-lg hover:bg-muted/30 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{group.name}</h4>
                      <Badge variant="secondary">{group.subject}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{group.members} members</span>
                      <span>{group.nextSession}</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline">Join Session</Button>
                      <Button size="sm" variant="ghost">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Share2 className="h-5 w-5 text-green-600" />
                  Knowledge Sharing
                </CardTitle>
                <CardDescription>Share and discover academic resources</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { title: 'CNN Architecture Notes', author: 'Priya S.', likes: 23, subject: 'Computer Vision' },
                  { title: 'Algorithm Complexity Cheat Sheet', author: 'Arjun K.', likes: 31, subject: 'Algorithms' },
                  { title: 'Research Paper Summary: Transformers', author: 'Sneha R.', likes: 18, subject: 'NLP' }
                ].map((resource, index) => (
                  <div key={index} className="p-4 border rounded-lg hover:bg-muted/30 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{resource.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">by {resource.author}</p>
                        <Badge variant="outline" className="text-xs mt-2">{resource.subject}</Badge>
                      </div>
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium">{resource.likes}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          {/* Gamification & Achievements */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="prestigious-card lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-600" />
                  Achievement Gallery
                </CardTitle>
                <CardDescription>Your academic milestones and accomplishments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {achievements.map((achievement, index) => (
                    <div key={index} className={`p-4 border rounded-lg transition-all duration-300 ${
                      achievement.earned 
                        ? 'border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/10 dark:to-orange-900/10' 
                        : 'border-gray-200 bg-gray-50 dark:bg-gray-800/50 opacity-60'
                    }`}>
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`p-2 rounded-full ${
                          achievement.earned ? 'bg-yellow-100 dark:bg-yellow-900/20' : 'bg-gray-100 dark:bg-gray-800'
                        }`}>
                          <Trophy className={`h-4 w-4 ${
                            achievement.earned ? 'text-yellow-600' : 'text-gray-400'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{achievement.name}</h4>
                          <Badge className={`text-xs ${getRarityColor(achievement.rarity)}`}>
                            {achievement.rarity}
                          </Badge>
                        </div>
                        {achievement.earned && <CheckCircle className="h-5 w-5 text-green-600" />}
                      </div>
                      <p className="text-xs text-muted-foreground">{achievement.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-orange-600" />
                  Streak & Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center space-y-2">
                  <div className="text-4xl font-bold text-orange-600">{currentStreak}</div>
                  <div className="text-sm text-muted-foreground">Day Streak</div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(currentStreak / bestStreak) * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-muted-foreground">Best Streak: {bestStreak} days</div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">XP Points</span>
                    <span className="font-bold text-purple-600">12,450</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Level</span>
                    <span className="font-bold text-blue-600">Advanced</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Rank</span>
                    <span className="font-bold text-green-600">#12 in class</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {userRole === 'student' && (
          <TabsContent value="skills" className="space-y-6">
            {/* Skills Analysis */}
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="prestigious-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-purple-600" />
                    Skill Radar
                  </CardTitle>
                  <CardDescription>Your current abilities vs potential growth</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={skillData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="skill" />
                      <PolarRadiusAxis domain={[0, 100]} />
                      <Radar name="Current Level" dataKey="level" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                      <Radar name="Potential" dataKey="potential" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.1} />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="prestigious-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-green-600" />
                    Peer Comparison
                  </CardTitle>
                  <CardDescription>How you stack up against your peers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {peerComparison.map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{item.metric}</span>
                          <div className="flex gap-4 text-xs">
                            <span className="text-blue-600 font-medium">You: {item.you}</span>
                            <span className="text-gray-500">Avg: {item.peers}</span>
                            <span className="text-green-600">Top 10%: {item.top10}</span>
                          </div>
                        </div>
                        <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                          <div 
                            className="absolute h-2 bg-blue-500 rounded-full"
                            style={{ width: `${(item.you / item.top10) * 100}%` }}
                          ></div>
                          <div 
                            className="absolute h-2 w-1 bg-gray-400 rounded-full"
                            style={{ left: `${(item.peers / item.top10) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        )}

        <TabsContent value="insights" className="space-y-6">
          {/* AI Insights Dashboard */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="prestigious-card lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-600" />
                  Predictive Analytics
                </CardTitle>
                <CardDescription>AI-powered insights about your academic trajectory</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/10 dark:to-purple-900/10 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium">Grade Prediction</span>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">A-</div>
                    <div className="text-xs text-muted-foreground">Expected final grade</div>
                    <Progress value={88} className="h-1 mt-2" />
                  </div>

                  <div className="p-4 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/10 dark:to-blue-900/10 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium">Success Probability</span>
                    </div>
                    <div className="text-2xl font-bold text-green-600">92%</div>
                    <div className="text-xs text-muted-foreground">Course completion</div>
                    <Progress value={92} className="h-1 mt-2" />
                  </div>

                  <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/10 dark:to-pink-900/10 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="h-4 w-4 text-purple-600" />
                      <span className="text-sm font-medium">Optimal Study Time</span>
                    </div>
                    <div className="text-2xl font-bold text-purple-600">6.2h</div>
                    <div className="text-xs text-muted-foreground">Daily recommendation</div>
                    <Progress value={75} className="h-1 mt-2" />
                  </div>

                  <div className="p-4 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/10 dark:to-red-900/10 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="h-4 w-4 text-orange-600" />
                      <span className="text-sm font-medium">Research Potential</span>
                    </div>
                    <div className="text-2xl font-bold text-orange-600">High</div>
                    <div className="text-xs text-muted-foreground">Based on performance</div>
                    <Progress value={85} className="h-1 mt-2" />
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium mb-3">AI Recommendations</h4>
                  <div className="space-y-2">
                    {aiRecommendations.slice(0, 3).map((rec, index) => (
                      <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30">
                        <Sparkles className="h-4 w-4 text-purple-500" />
                        <span className="text-sm flex-1">{rec.title}</span>
                        <Badge variant="outline" className="text-xs">{rec.confidence}%</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-blue-600" />
                  Smart Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {notifications.map((notification) => (
                  <div key={notification.id} className={`p-3 rounded-lg border ${
                    !notification.read ? 'bg-blue-50 dark:bg-blue-900/10 border-blue-200' : 'bg-gray-50 dark:bg-gray-800/50'
                  }`}>
                    <div className="flex items-start gap-2">
                      {getNotificationIcon(notification.type)}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium">{notification.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      )}
                    </div>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full">
                  <Mail className="h-4 w-4 mr-2" />
                  View All Notifications
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
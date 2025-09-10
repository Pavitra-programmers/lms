import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Clock, Calendar as CalendarIcon, Users, BookOpen, MessageSquare, Video, FileText, Plus, Play, Pause, Square, Timer, Award, TrendingUp, BarChart3 } from "lucide-react";
// Date formatting utility
const formatDate = (date: Date) => {
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

interface TeachingSession {
  id: number;
  courseCode: string;
  courseName: string;
  type: 'lecture' | 'tutorial' | 'lab' | 'office_hours' | 'meeting';
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  studentsPresent: number;
  totalStudents: number;
  topic: string;
  notes?: string;
  satisfaction: number;
}

interface TeachingTrackerProps {
  userRole: 'student' | 'instructor' | 'admin';
}

export function TeachingTracker({ userRole }: TeachingTrackerProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [currentSession, setCurrentSession] = useState<Partial<TeachingSession>>({});
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [selectedWeek, setSelectedWeek] = useState("current");

  const teachingSessions: TeachingSession[] = [
    {
      id: 1,
      courseCode: "CS6370",
      courseName: "Information Retrieval",
      type: "lecture",
      date: "2025-08-28",
      startTime: "09:00",
      endTime: "10:30",
      duration: 90,
      studentsPresent: 45,
      totalStudents: 50,
      topic: "Vector Space Models and TF-IDF",
      notes: "Good engagement, students asked insightful questions about term weighting",
      satisfaction: 4.5
    },
    {
      id: 2,
      courseCode: "CS6370",
      courseName: "Information Retrieval",
      type: "tutorial",
      date: "2025-08-28",
      startTime: "14:00",
      endTime: "15:30",
      duration: 90,
      studentsPresent: 25,
      totalStudents: 30,
      topic: "Implementing TF-IDF in Python",
      satisfaction: 4.2
    },
    {
      id: 3,
      courseCode: "CS7015",
      courseName: "Deep Learning",
      type: "lecture",
      date: "2025-08-27",
      startTime: "11:00",
      endTime: "12:30",
      duration: 90,
      studentsPresent: 38,
      totalStudents: 40,
      topic: "Convolutional Neural Networks",
      satisfaction: 4.7
    },
    {
      id: 4,
      courseCode: "CS6370",
      courseName: "Information Retrieval",
      type: "office_hours",
      date: "2025-08-26",
      startTime: "15:00",
      endTime: "17:00",
      duration: 120,
      studentsPresent: 8,
      totalStudents: 8,
      topic: "Assignment consultation and research guidance",
      satisfaction: 4.8
    },
    {
      id: 5,
      courseCode: "CS7015",
      courseName: "Deep Learning",
      type: "lab",
      date: "2025-08-25",
      startTime: "09:00",
      endTime: "12:00",
      duration: 180,
      studentsPresent: 35,
      totalStudents: 40,
      topic: "Implementing CNNs with PyTorch",
      satisfaction: 4.3
    }
  ];

  const weeklyData = [
    { week: "Week 1", lectures: 8, tutorials: 4, labs: 6, officeHours: 4, total: 22 },
    { week: "Week 2", lectures: 6, tutorials: 3, labs: 6, officeHours: 5, total: 20 },
    { week: "Week 3", lectures: 9, tutorials: 4, labs: 8, officeHours: 3, total: 24 },
    { week: "Week 4", lectures: 7, tutorials: 2, labs: 6, officeHours: 6, total: 21 },
  ];

  const courseDistribution = [
    { name: "CS6370 - Information Retrieval", hours: 12, color: "#8884d8" },
    { name: "CS7015 - Deep Learning", hours: 15, color: "#82ca9d" },
    { name: "CS5800 - Algorithm Design", hours: 8, color: "#ffc658" },
    { name: "Office Hours & Meetings", hours: 6, color: "#ff7300" },
  ];

  const monthlyStats = {
    totalHours: 168,
    averageStudents: 32,
    satisfactionScore: 4.5,
    coursesTeaching: 3,
    researchMeetings: 8,
    adminMeetings: 4
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'lecture': return <BookOpen className="h-4 w-4" />;
      case 'tutorial': return <Users className="h-4 w-4" />;
      case 'lab': return <FileText className="h-4 w-4" />;
      case 'office_hours': return <MessageSquare className="h-4 w-4" />;
      case 'meeting': return <Video className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getTypeBadge = (type: string) => {
    const variants = {
      lecture: 'default',
      tutorial: 'secondary',
      lab: 'outline',
      office_hours: 'destructive',
      meeting: 'secondary'
    } as const;
    
    return <Badge variant={variants[type as keyof typeof variants] || 'secondary'}>{type.replace('_', ' ')}</Badge>;
  };

  const startTimer = () => {
    setIsTimerActive(true);
    // In a real app, this would start an actual timer
  };

  const pauseTimer = () => {
    setIsTimerActive(false);
  };

  const stopTimer = () => {
    setIsTimerActive(false);
    setTimerSeconds(0);
    // In a real app, this would save the session
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Teaching Analytics</h1>
          <p className="text-muted-foreground">
            {userRole === 'instructor' 
              ? "Track your teaching activities and performance metrics."
              : "Monitor faculty teaching hours and effectiveness."}
          </p>
        </div>
        
        {userRole === 'instructor' && (
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Log Session
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Log Teaching Session</DialogTitle>
                <DialogDescription>
                  Record details of your teaching session
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Course</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select course" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cs6370">CS6370 - Information Retrieval</SelectItem>
                      <SelectItem value="cs7015">CS7015 - Deep Learning</SelectItem>
                      <SelectItem value="cs5800">CS5800 - Algorithm Design</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Session Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lecture">Lecture</SelectItem>
                      <SelectItem value="tutorial">Tutorial</SelectItem>
                      <SelectItem value="lab">Lab</SelectItem>
                      <SelectItem value="office_hours">Office Hours</SelectItem>
                      <SelectItem value="meeting">Meeting</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? formatDate(selectedDate) : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label>Duration (minutes)</Label>
                  <Input type="number" placeholder="90" />
                </div>
                <div className="space-y-2">
                  <Label>Students Present</Label>
                  <Input type="number" placeholder="45" />
                </div>
                <div className="space-y-2">
                  <Label>Total Students</Label>
                  <Input type="number" placeholder="50" />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Topic Covered</Label>
                  <Input placeholder="e.g., Vector Space Models and TF-IDF" />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Notes (Optional)</Label>
                  <Textarea placeholder="Any additional notes about the session..." rows={3} />
                </div>
              </div>
              <DialogFooter>
                <Button>Save Session</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyStats.totalHours}h</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyStats.averageStudents}</div>
            <p className="text-xs text-muted-foreground">Per session</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Satisfaction</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyStats.satisfactionScore}/5</div>
            <p className="text-xs text-muted-foreground">Average rating</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyStats.coursesTeaching}</div>
            <p className="text-xs text-muted-foreground">Active courses</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Research Meetings</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyStats.researchMeetings}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Admin Tasks</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{monthlyStats.adminMeetings}</div>
            <p className="text-xs text-muted-foreground">Meetings/tasks</p>
          </CardContent>
        </Card>
      </div>

      {/* Live Timer */}
      {userRole === 'instructor' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Timer className="h-5 w-5" />
              Live Session Timer
            </CardTitle>
            <CardDescription>Track your current teaching session in real-time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="text-3xl font-mono font-bold">
                {formatTime(timerSeconds)}
              </div>
              <div className="flex gap-2">
                {!isTimerActive ? (
                  <Button onClick={startTimer} size="sm">
                    <Play className="h-4 w-4 mr-2" />
                    Start
                  </Button>
                ) : (
                  <Button onClick={pauseTimer} variant="outline" size="sm">
                    <Pause className="h-4 w-4 mr-2" />
                    Pause
                  </Button>
                )}
                <Button onClick={stopTimer} variant="destructive" size="sm">
                  <Square className="h-4 w-4 mr-2" />
                  Stop & Save
                </Button>
              </div>
              {isTimerActive && (
                <Badge variant="destructive" className="animate-pulse">
                  Recording
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sessions">Recent Sessions</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Teaching Hours</CardTitle>
                <CardDescription>Hours spent on different teaching activities</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="lectures" stackId="a" fill="#8884d8" />
                    <Bar dataKey="tutorials" stackId="a" fill="#82ca9d" />
                    <Bar dataKey="labs" stackId="a" fill="#ffc658" />
                    <Bar dataKey="officeHours" stackId="a" fill="#ff7300" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Course Distribution</CardTitle>
                <CardDescription>Time allocation across courses</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={courseDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="hours"
                    >
                      {courseDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sessions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Teaching Sessions</CardTitle>
              <CardDescription>Your latest teaching activities and performance</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Course</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Attendance</TableHead>
                    <TableHead>Topic</TableHead>
                    <TableHead>Rating</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teachingSessions.map((session) => (
                    <TableRow key={session.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{session.courseCode}</p>
                          <p className="text-sm text-muted-foreground">{session.courseName}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getTypeIcon(session.type)}
                          {getTypeBadge(session.type)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p>{session.date}</p>
                          <p className="text-sm text-muted-foreground">
                            {session.startTime} - {session.endTime}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>{session.duration} min</TableCell>
                      <TableCell>
                        <div>
                          <p>{session.studentsPresent}/{session.totalStudents}</p>
                          <p className="text-sm text-muted-foreground">
                            {Math.round((session.studentsPresent / session.totalStudents) * 100)}% attendance
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <p className="truncate">{session.topic}</p>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Award className="h-4 w-4 text-yellow-500" />
                          <span>{session.satisfaction}/5</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Student Satisfaction Trend</CardTitle>
                <CardDescription>Average satisfaction ratings over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={[
                    { month: "Jan", satisfaction: 4.2 },
                    { month: "Feb", satisfaction: 4.3 },
                    { month: "Mar", satisfaction: 4.5 },
                    { month: "Apr", satisfaction: 4.4 },
                    { month: "May", satisfaction: 4.6 },
                    { month: "Jun", satisfaction: 4.5 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[4.0, 5.0]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="satisfaction" stroke="#8884d8" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Teaching Load Analysis</CardTitle>
                <CardDescription>Distribution of teaching activities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Lectures</span>
                    <span>35%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '35%' }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Labs</span>
                    <span>30%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Tutorials</span>
                    <span>20%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '20%' }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Office Hours</span>
                    <span>15%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '15%' }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Teaching Reports</CardTitle>
              <CardDescription>Generate and download teaching performance reports</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <Button variant="outline" className="h-20 flex-col gap-2">
                  <FileText className="h-6 w-6" />
                  <span>Monthly Report</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2">
                  <BarChart3 className="h-6 w-6" />
                  <span>Analytics Report</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2">
                  <Award className="h-6 w-6" />
                  <span>Performance Report</span>
                </Button>
              </div>
              <div className="pt-4 border-t">
                <h4 className="font-medium mb-2">Recent Reports</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 border rounded">
                    <span>August 2025 Teaching Summary</span>
                    <Button size="sm" variant="ghost">Download</Button>
                  </div>
                  <div className="flex justify-between items-center p-2 border rounded">
                    <span>Q2 2025 Performance Analysis</span>
                    <Button size="sm" variant="ghost">Download</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Progress } from "./ui/progress";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BookOpen, Users, Clock, Star, Search, Filter, Play, TrendingUp, Award, Calendar, MessageSquare, Video, Download, Share2, Heart, Eye, Target, Zap, Globe, Brain, Sparkles, ThumbsUp, BookmarkPlus, Settings, BarChart3, Plus } from "lucide-react";
import { CourseDetail } from "./CourseDetail";

interface Course {
  id: number;
  name: string;
  code: string;
  description: string;
  instructor: string;
  instructorAvatar?: string;
  department: string;
  credits: number;
  enrolled: number;
  capacity: number;
  rating: number;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  isEnrolled: boolean;
  schedule: string;
  progress?: number;
  nextClass?: string;
  assignments?: number;
  lectures?: number;
  completedLectures?: number;
  tags?: string[];
  prerequisites?: string[];
  outcomes?: string[];
  materials?: number;
  forums?: number;
  trending?: boolean;
  featured?: boolean;
  new?: boolean;
}

interface CoursesProps {
  userRole: 'student' | 'instructor' | 'admin';
}

export function Courses({ userRole }: CoursesProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  const courses: Course[] = [
    {
      id: 1,
      name: "Advanced Machine Learning",
      code: "CS 7641",
      description: "Deep dive into machine learning algorithms, neural networks, and practical applications in computer science.",
      instructor: "Dr. Priya Sharma",
      instructorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b567?w=64&h=64&fit=crop&crop=face",
      department: "Computer Science",
      credits: 4,
      enrolled: 45,
      capacity: 50,
      rating: 4.8,
      duration: "12 weeks",
      difficulty: "Advanced",
      isEnrolled: true,
      schedule: "MWF 10:00-11:00 AM",
      progress: 75,
      nextClass: "Today 10:00 AM",
      assignments: 8,
      lectures: 24,
      completedLectures: 18,
      materials: 45,
      forums: 12,
      tags: ["AI", "Neural Networks", "Deep Learning", "Python"],
      prerequisites: ["Linear Algebra", "Probability", "Programming"],
      outcomes: ["Build ML models", "Understand deep learning", "Apply AI in real projects"],
      trending: true,
      featured: true
    },
    {
      id: 2,
      name: "Advanced Algorithms & Data Structures",
      code: "CS 6363",
      description: "Comprehensive study of advanced algorithms, complexity analysis, and optimization techniques.",
      instructor: "Prof. Anand Raghunathan",
      department: "Computer Science",
      credits: 4,
      enrolled: 38,
      capacity: 40,
      rating: 4.9,
      duration: "16 weeks",
      difficulty: "Advanced",
      isEnrolled: true,
      schedule: "TTh 2:00-3:30 PM",
      progress: 85,
      nextClass: "Tomorrow 2:00 PM",
      assignments: 6,
      lectures: 32,
      completedLectures: 27,
      materials: 38,
      forums: 8,
      tags: ["Algorithms", "Data Structures", "Optimization", "Complexity"],
      prerequisites: ["Data Structures", "Discrete Mathematics"],
      outcomes: ["Design efficient algorithms", "Analyze complexity", "Solve optimization problems"],
      featured: true
    },
    {
      id: 3,
      name: "Computer Vision & Image Processing",
      code: "CS 7510",
      description: "Advanced techniques in computer vision, image processing, and pattern recognition using modern deep learning approaches.",
      instructor: "Dr. Venkatesh Babu",
      department: "Computer Science",
      credits: 4,
      enrolled: 28,
      capacity: 35,
      rating: 4.7,
      duration: "16 weeks",
      difficulty: "Advanced",
      isEnrolled: true,
      schedule: "MW 1:00-2:30 PM",
      progress: 45,
      nextClass: "Wednesday 1:00 PM",
      assignments: 5,
      lectures: 28,
      completedLectures: 12,
      materials: 32,
      forums: 6,
      tags: ["Computer Vision", "Image Processing", "CNN", "OpenCV"],
      prerequisites: ["Linear Algebra", "Machine Learning Basics"],
      outcomes: ["Build vision systems", "Process images", "Implement CV algorithms"],
      trending: true
    },
    {
      id: 4,
      name: "Information Retrieval & Web Search",
      code: "CS 6370",
      description: "Modern techniques in information retrieval, web search, and text mining with hands-on projects.",
      instructor: "Prof. Uday Khedker",
      department: "Computer Science",
      credits: 4,
      enrolled: 32,
      capacity: 40,
      rating: 4.6,
      duration: "16 weeks",
      difficulty: "Intermediate",
      isEnrolled: true,
      schedule: "MWF 9:00-10:00 AM",
      progress: 60,
      nextClass: "Friday 9:00 AM",
      assignments: 7,
      lectures: 30,
      completedLectures: 18,
      materials: 42,
      forums: 10,
      tags: ["Information Retrieval", "Web Search", "NLP", "Text Mining"],
      prerequisites: ["Data Structures", "Statistics"],
      outcomes: ["Build search engines", "Process text data", "Implement IR systems"],
    },
    {
      id: 5,
      name: "Quantum Computing Fundamentals",
      code: "CS 8803",
      description: "Introduction to quantum computing principles, algorithms, and applications in modern computing.",
      instructor: "Dr. Rajesh Kavi",
      department: "Computer Science",
      credits: 3,
      enrolled: 22,
      capacity: 25,
      rating: 4.8,
      duration: "12 weeks",
      difficulty: "Advanced",
      isEnrolled: false,
      schedule: "TTh 11:00-12:30 PM",
      assignments: 4,
      lectures: 20,
      materials: 25,
      forums: 5,
      tags: ["Quantum Computing", "Quantum Algorithms", "Qubits", "IBM Qiskit"],
      prerequisites: ["Linear Algebra", "Complex Analysis", "Algorithms"],
      outcomes: ["Understand quantum principles", "Implement quantum algorithms", "Use quantum simulators"],
      new: true,
      trending: true
    },
    {
      id: 6,
      name: "Database Systems & Big Data",
      code: "CS 6380",
      description: "Advanced database concepts, distributed systems, and big data processing technologies.",
      instructor: "Dr. Srinath Srinivasa",
      department: "Computer Science",
      credits: 4,
      enrolled: 35,
      capacity: 40,
      rating: 4.5,
      duration: "16 weeks",
      difficulty: "Intermediate",
      isEnrolled: false,
      schedule: "MWF 2:00-3:00 PM",
      assignments: 6,
      lectures: 30,
      materials: 40,
      forums: 8,
      tags: ["Databases", "Big Data", "NoSQL", "Distributed Systems"],
      prerequisites: ["Data Structures", "SQL Basics"],
      outcomes: ["Design database systems", "Handle big data", "Implement distributed solutions"],
      featured: true
    },
    {
      id: 7,
      name: "Artificial Intelligence Ethics",
      code: "CS 8805",
      description: "Exploring ethical implications of AI, bias in algorithms, and responsible AI development.",
      instructor: "Dr. Meera Blattner",
      department: "Computer Science",
      credits: 3,
      enrolled: 18,
      capacity: 25,
      rating: 4.7,
      duration: "12 weeks",
      difficulty: "Intermediate",
      isEnrolled: false,
      schedule: "TTh 4:00-5:30 PM",
      assignments: 4,
      lectures: 20,
      materials: 30,
      forums: 12,
      tags: ["AI Ethics", "Bias", "Responsible AI", "Philosophy"],
      prerequisites: ["Introduction to AI"],
      outcomes: ["Understand AI ethics", "Identify bias", "Develop responsible AI"],
      new: true
    },
    {
      id: 8,
      name: "Robotics & Autonomous Systems",
      code: "CS 7620",
      description: "Advanced robotics, autonomous navigation, and intelligent control systems.",
      instructor: "Dr. Shishir Kolathaya",
      department: "Computer Science",
      credits: 4,
      enrolled: 24,
      capacity: 30,
      rating: 4.9,
      duration: "16 weeks",
      difficulty: "Advanced",
      isEnrolled: false,
      schedule: "MWF 11:00-12:00 PM",
      assignments: 8,
      lectures: 32,
      materials: 50,
      forums: 6,
      tags: ["Robotics", "Autonomous Systems", "Control Theory", "ROS"],
      prerequisites: ["Linear Algebra", "Control Systems", "Programming"],
      outcomes: ["Build robotic systems", "Implement autonomous navigation", "Control intelligent systems"],
      trending: true,
      featured: true
    }
  ];

  const departments = ["all", "Computer Science", "Mathematics", "Physics", "Chemistry", "Electrical Engineering"];
  const difficulties = ["all", "Beginner", "Intermediate", "Advanced"];
  
  // Analytics data
  const departmentStats = [
    { name: "Computer Science", courses: 6, students: 224, rating: 4.7 },
    { name: "Mathematics", courses: 4, students: 156, rating: 4.5 },
    { name: "Physics", courses: 3, students: 89, rating: 4.6 },
    { name: "Chemistry", courses: 2, students: 67, rating: 4.4 },
    { name: "Electrical Engineering", courses: 3, students: 112, rating: 4.8 }
  ];

  const enrollmentTrends = [
    { month: "Jan", enrollments: 45 },
    { month: "Feb", enrollments: 52 },
    { month: "Mar", enrollments: 48 },
    { month: "Apr", enrollments: 61 },
    { month: "May", enrollments: 55 },
    { month: "Jun", enrollments: 58 },
    { month: "Jul", enrollments: 65 },
    { month: "Aug", enrollments: 72 }
  ];

  const difficultyDistribution = [
    { name: "Beginner", value: 20, color: "#10b981" },
    { name: "Intermediate", value: 45, color: "#3b82f6" },
    { name: "Advanced", value: 35, color: "#ef4444" }
  ];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === "all" || course.department === selectedDepartment;
    const matchesDifficulty = selectedDifficulty === "all" || course.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesDepartment && matchesDifficulty;
  });

  const enrolledCourses = filteredCourses.filter(course => course.isEnrolled);
  const availableCourses = filteredCourses.filter(course => !course.isEnrolled);

  const handleEnroll = (courseId: number) => {
    // This would typically make an API call to enroll the student
    console.log(`Enrolling in course ${courseId}`);
  };

  const CourseCard = ({ course }: { course: Course }) => (
    <Card className={`h-full relative overflow-hidden transition-all duration-300 hover:shadow-lg group border-l-4 ${
      course.featured ? 'border-l-yellow-500 bg-gradient-to-br from-yellow-50/50 to-orange-50/50 dark:from-yellow-900/10 dark:to-orange-900/10' : 
      course.trending ? 'border-l-purple-500 bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-900/10 dark:to-pink-900/10' :
      course.new ? 'border-l-green-500 bg-gradient-to-br from-green-50/50 to-emerald-50/50 dark:from-green-900/10 dark:to-emerald-900/10' :
      'border-l-blue-500'
    }`}>
      {/* Compact status badges */}
      <div className="absolute top-3 right-3 z-10 flex gap-1">
        {course.featured && (
          <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20">
            <Star className="h-3 w-3" />
          </Badge>
        )}
        {course.new && (
          <Badge variant="secondary" className="text-xs bg-green-100 text-green-800 dark:bg-green-900/20">
            <Sparkles className="h-3 w-3" />
          </Badge>
        )}
        {course.trending && (
          <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-800 dark:bg-purple-900/20">
            <TrendingUp className="h-3 w-3" />
          </Badge>
        )}
      </div>

      <CardHeader className="pb-4">
        <div className="space-y-3">
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1 min-w-0">
              <CardTitle className="text-lg leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                {course.name}
              </CardTitle>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline" className="text-xs">{course.code}</Badge>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 text-yellow-500 fill-current" />
                  <span className="text-xs">{course.rating}</span>
                </div>
              </div>
            </div>
            <Badge variant={course.difficulty === 'Beginner' ? 'secondary' : 
                            course.difficulty === 'Intermediate' ? 'default' : 'destructive'}
                   className="text-xs shrink-0">
              {course.difficulty}
            </Badge>
          </div>
          
          <CardDescription className="line-clamp-2 text-sm">
            {course.description}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Instructor Info */}
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarImage src={course.instructorAvatar} />
            <AvatarFallback className="text-xs">{course.instructor.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{course.instructor}</p>
            <p className="text-xs text-muted-foreground">{course.department}</p>
          </div>
        </div>

        {/* Progress for enrolled courses */}
        {course.isEnrolled && course.progress !== undefined && (
          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm font-bold text-blue-600">{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="h-2 mb-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{course.completedLectures}/{course.lectures} completed</span>
              <span className="text-blue-600">Next: {course.nextClass}</span>
            </div>
          </div>
        )}

        {/* Key Info Grid */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-blue-100 dark:bg-blue-900/20 rounded">
              <BookOpen className="h-3 w-3 text-blue-600" />
            </div>
            <span>{course.credits} credits</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-1 bg-green-100 dark:bg-green-900/20 rounded">
              <Users className="h-3 w-3 text-green-600" />
            </div>
            <span>{course.enrolled}/{course.capacity}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-1 bg-purple-100 dark:bg-purple-900/20 rounded">
              <Clock className="h-3 w-3 text-purple-600" />
            </div>
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-1 bg-orange-100 dark:bg-orange-900/20 rounded">
              <Video className="h-3 w-3 text-orange-600" />
            </div>
            <span>{course.lectures} lectures</span>
          </div>
        </div>

        {/* Tags - simplified */}
        {course.tags && (
          <div className="flex flex-wrap gap-1">
            {course.tags.slice(0, 2).map((tag, index) => (
              <Badge key={index} variant="outline" className="text-xs px-2 py-0.5">
                {tag}
              </Badge>
            ))}
            {course.tags.length > 2 && (
              <Badge variant="outline" className="text-xs px-2 py-0.5">
                +{course.tags.length - 2}
              </Badge>
            )}
          </div>
        )}

        {/* Schedule */}
        <div className="text-xs">
          <span className="text-muted-foreground">Schedule: </span>
          <span className="font-medium">{course.schedule}</span>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 border-t flex gap-2">
          {course.isEnrolled && (
            <>
              <Button 
                size="sm"
                className="flex-1" 
                onClick={() => setSelectedCourse(course.id.toString())}
              >
                <Play className="h-4 w-4 mr-1" />
                Continue
              </Button>
              <Button variant="outline" size="sm">
                <MessageSquare className="h-4 w-4" />
              </Button>
            </>
          )}
          
          {userRole === 'student' && !course.isEnrolled && (
            <>
              <Button 
                size="sm"
                className="flex-1" 
                onClick={() => handleEnroll(course.id)}
                disabled={course.enrolled >= course.capacity}
              >
                {course.enrolled >= course.capacity ? 'Full' : 'Enroll'}
              </Button>
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4" />
              </Button>
            </>
          )}
          
          {userRole !== 'student' && (
            <Button 
              size="sm"
              className="flex-1" 
              variant="outline"
              onClick={() => setSelectedCourse(course.id.toString())}
            >
              <Settings className="h-4 w-4 mr-1" />
              Manage
            </Button>
          )}
        </div>

        {/* Learning outcomes for non-enrolled courses */}
        {!course.isEnrolled && course.outcomes && (
          <div className="pt-2 border-t">
            <p className="text-xs text-muted-foreground mb-2">You'll learn:</p>
            <div className="space-y-1">
              {course.outcomes.slice(0, 2).map((outcome, index) => (
                <div key={index} className="flex items-start gap-2 text-xs">
                  <Target className="h-3 w-3 text-green-600 mt-0.5 shrink-0" />
                  <span className="line-clamp-1">{outcome}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );

  // Show course detail if a course is selected
  if (selectedCourse) {
    return (
      <CourseDetail 
        courseId={selectedCourse} 
        onBack={() => setSelectedCourse(null)} 
        userRole={userRole}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="academic-title text-2xl sm:text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Course Catalog 📚
            </h1>
            <p className="text-muted-foreground mt-2 text-sm sm:text-base">
              {userRole === 'student' 
                ? "Discover cutting-edge courses designed to advance your academic journey."
                : "Comprehensive course management with advanced analytics and insights."}
            </p>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-3 sm:flex sm:items-center gap-3 sm:gap-4">
          <div className="text-center px-3 py-3 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
            <div className="text-xl sm:text-2xl font-bold text-blue-600">{courses.length}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </div>
          <div className="text-center px-3 py-3 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg">
            <div className="text-xl sm:text-2xl font-bold text-green-600">{enrolledCourses.length}</div>
            <div className="text-xs text-muted-foreground">Enrolled</div>
          </div>
          <div className="text-center px-3 py-3 bg-gradient-to-r from-orange-100 to-red-100 dark:from-orange-900/20 dark:to-red-900/20 rounded-lg">
            <div className="text-xl sm:text-2xl font-bold text-orange-600">{courses.filter(c => c.trending).length}</div>
            <div className="text-xs text-muted-foreground">Trending</div>
          </div>
        </div>
      </div>

      {/* Enhanced Analytics Dashboard for Admin/Instructor */}
      {userRole !== 'student' && (
        <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-3">
          <Card className="prestigious-card">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Enrollment Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={enrollmentTrends}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Line type="monotone" dataKey="enrollments" stroke="#3b82f6" strokeWidth={2} dot={{ fill: "#3b82f6" }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="prestigious-card">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Users className="h-5 w-5 text-green-600" />
                Department Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={departmentStats}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={50} fontSize={10} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="students" fill="#10b981" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="prestigious-card">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Target className="h-5 w-5 text-purple-600" />
                Difficulty Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={difficultyDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={50}
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    labelStyle={{ fontSize: 10 }}
                  >
                    {difficultyDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {/* AI Course Recommendations for Students */}
      {userRole === 'student' && (
        <Card className="prestigious-card border-purple-200 dark:border-purple-800">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/10 dark:to-blue-900/10">
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-600" />
              AI Course Recommendations
              <Badge variant="secondary" className="ml-2 bg-purple-100 text-purple-800">
                Personalized
              </Badge>
            </CardTitle>
            <CardDescription>
              Courses recommended based on your academic profile and interests
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-3">
              {availableCourses.filter(c => c.trending || c.featured).slice(0, 2).map((course) => (
                <div key={course.id} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/30 transition-colors group">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate group-hover:text-purple-600 transition-colors">{course.name}</h4>
                    <p className="text-sm text-muted-foreground">{course.code} • {course.instructor}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="text-xs bg-purple-50 text-purple-700 border-purple-200">
                        <Brain className="h-3 w-3 mr-1" />
                        95% match
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-yellow-500 fill-current" />
                        <span className="text-xs">{course.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                      Enroll
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Enhanced Search and Filters */}
      <Card className="prestigious-card">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search courses, instructors, or technologies..." 
                  className="pl-10 h-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="flex gap-2">
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger className="w-40 h-10">
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map(dept => (
                      <SelectItem key={dept} value={dept}>
                        {dept === "all" ? "All Departments" : dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger className="w-32 h-10">
                    <SelectValue placeholder="Level" />
                  </SelectTrigger>
                  <SelectContent>
                    {difficulties.map(diff => (
                      <SelectItem key={diff} value={diff}>
                        {diff === "all" ? "All Levels" : diff}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Quick Filter Pills */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="cursor-pointer hover:bg-yellow-100 hover:border-yellow-300 transition-colors">
                <Star className="h-3 w-3 mr-1" />
                Featured
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-purple-100 hover:border-purple-300 transition-colors">
                <TrendingUp className="h-3 w-3 mr-1" />
                Trending
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-green-100 hover:border-green-300 transition-colors">
                <Sparkles className="h-3 w-3 mr-1" />
                New
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-blue-100 hover:border-blue-300 transition-colors">
                <Globe className="h-3 w-3 mr-1" />
                Online
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {userRole === 'student' ? (
        <Tabs defaultValue="enrolled" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto p-1">
            <TabsTrigger value="enrolled" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm p-2">
              <BookOpen className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">My Courses</span>
              <span className="sm:hidden">Mine</span>
              <span className="text-xs">({enrolledCourses.length})</span>
            </TabsTrigger>
            <TabsTrigger value="available" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm p-2">
              <Globe className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Explore</span>
              <span className="sm:hidden">All</span>
              <span className="text-xs">({availableCourses.length})</span>
            </TabsTrigger>
            <TabsTrigger value="featured" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm p-2">
              <Star className="h-3 w-3 sm:h-4 sm:w-4" />
              Featured
            </TabsTrigger>
            <TabsTrigger value="trending" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm p-2">
              <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4" />
              Trending
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="enrolled" className="space-y-6">
            {enrolledCourses.length > 0 ? (
              <>
                {/* Progress Overview */}
                <Card className="prestigious-card">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <BarChart3 className="h-5 w-5 text-blue-600" />
                      Your Learning Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">
                          {Math.round(enrolledCourses.reduce((acc, c) => acc + (c.progress || 0), 0) / enrolledCourses.length)}%
                        </div>
                        <div className="text-sm text-muted-foreground">Average Progress</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {enrolledCourses.reduce((acc, c) => acc + (c.completedLectures || 0), 0)}
                        </div>
                        <div className="text-sm text-muted-foreground">Lectures Done</div>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">
                          {enrolledCourses.reduce((acc, c) => acc + (c.assignments || 0), 0)}
                        </div>
                        <div className="text-sm text-muted-foreground">Assignments</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                  {enrolledCourses.map(course => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No enrolled courses yet</h3>
                <p className="text-muted-foreground mb-4">Start your learning journey by exploring our course catalog</p>
                <Button>
                  <Search className="h-4 w-4 mr-2" />
                  Browse Courses
                </Button>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="available" className="space-y-6">
            {availableCourses.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                {availableCourses.map(course => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No courses found</h3>
                <p className="text-muted-foreground mb-4">Try adjusting your search criteria</p>
                <Button variant="outline">Clear Filters</Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="featured" className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
              {filteredCourses.filter(course => course.featured).map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="trending" className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
              {filteredCourses.filter(course => course.trending).map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      ) : (
        <div className="space-y-6">
          {/* Instructor/Admin Course Management */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Course Management</h2>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create New Course
            </Button>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
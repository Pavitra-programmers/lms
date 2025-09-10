import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, TrendingDown, Award, Target, BookOpen, Calendar } from "lucide-react";
import { useState } from "react";

interface Grade {
  id: number;
  assignmentName: string;
  course: string;
  courseCode: string;
  type: 'homework' | 'project' | 'quiz' | 'exam';
  score: number;
  maxScore: number;
  weight: number;
  submittedDate: string;
  gradedDate: string;
  feedback?: string;
}

interface CourseGrade {
  courseCode: string;
  courseName: string;
  currentGrade: number;
  letterGrade: string;
  credits: number;
  instructor: string;
  progress: number;
  trend: 'up' | 'down' | 'stable';
}

interface GradesProps {
  userRole: 'student' | 'instructor' | 'admin';
}

export function Grades({ userRole }: GradesProps) {
  const [selectedSemester, setSelectedSemester] = useState("fall2025");
  const [selectedCourse, setSelectedCourse] = useState("all");

  const grades: Grade[] = [
    {
      id: 1,
      assignmentName: "Programming Assignment 1",
      course: "Introduction to Computer Science",
      courseCode: "CS 101",
      type: "project",
      score: 95,
      maxScore: 100,
      weight: 15,
      submittedDate: "2025-08-20",
      gradedDate: "2025-08-22",
      feedback: "Excellent implementation! Clean code and good documentation."
    },
    {
      id: 2,
      assignmentName: "Programming Assignment 2",
      course: "Introduction to Computer Science",
      courseCode: "CS 101",
      type: "project",
      score: 88,
      maxScore: 100,
      weight: 15,
      submittedDate: "2025-08-25",
      gradedDate: "2025-08-27",
      feedback: "Good work overall. Consider optimizing your algorithms."
    },
    {
      id: 3,
      assignmentName: "Midterm Exam",
      course: "Calculus I",
      courseCode: "MATH 101",
      type: "exam",
      score: 185,
      maxScore: 200,
      weight: 25,
      submittedDate: "2025-08-20",
      gradedDate: "2025-08-22",
      feedback: "Strong understanding of concepts. Minor calculation error in problem 7."
    },
    {
      id: 4,
      assignmentName: "Problem Set 3",
      course: "Calculus I",
      courseCode: "MATH 101",
      type: "homework",
      score: 92,
      maxScore: 100,
      weight: 10,
      submittedDate: "2025-08-18",
      gradedDate: "2025-08-20",
    },
    {
      id: 5,
      assignmentName: "Essay on Modernism",
      course: "Modern Literature",
      courseCode: "ENG 201",
      type: "project",
      score: 142,
      maxScore: 150,
      weight: 20,
      submittedDate: "2025-08-22",
      gradedDate: "2025-08-25",
      feedback: "Insightful analysis. Excellent use of textual evidence."
    },
    {
      id: 6,
      assignmentName: "Literature Quiz 1",
      course: "Modern Literature",
      courseCode: "ENG 201",
      type: "quiz",
      score: 48,
      maxScore: 50,
      weight: 8,
      submittedDate: "2025-08-15",
      gradedDate: "2025-08-16",
    }
  ];

  const courseGrades: CourseGrade[] = [
    {
      courseCode: "CS 101",
      courseName: "Introduction to Computer Science",
      currentGrade: 91.5,
      letterGrade: "A-",
      credits: 4,
      instructor: "Dr. Sarah Smith",
      progress: 65,
      trend: "up"
    },
    {
      courseCode: "MATH 101",
      courseName: "Calculus I",
      currentGrade: 89.2,
      letterGrade: "B+",
      credits: 4,
      instructor: "Prof. Michael Johnson",
      progress: 70,
      trend: "stable"
    },
    {
      courseCode: "ENG 201",
      courseName: "Modern Literature",
      currentGrade: 94.7,
      letterGrade: "A",
      credits: 3,
      instructor: "Dr. Emily Brown",
      progress: 45,
      trend: "up"
    },
    {
      courseCode: "CHEM 150",
      courseName: "Organic Chemistry",
      currentGrade: 82.3,
      letterGrade: "B-",
      credits: 4,
      instructor: "Dr. Robert Wilson",
      progress: 40,
      trend: "down"
    }
  ];

  const gradeData = [
    { assignment: "PA1", score: 95, date: "Aug 20" },
    { assignment: "PS3", score: 92, date: "Aug 18" },
    { assignment: "PA2", score: 88, date: "Aug 25" },
    { assignment: "Midterm", score: 92.5, date: "Aug 20" },
    { assignment: "Essay", score: 94.7, date: "Aug 22" },
    { assignment: "Quiz1", score: 96, date: "Aug 15" },
  ];

  const courseDistribution = [
    { course: "CS 101", grade: 91.5 },
    { course: "MATH 101", grade: 89.2 },
    { course: "ENG 201", grade: 94.7 },
    { course: "CHEM 150", grade: 82.3 },
  ];

  const semesters = ["fall2025", "spring2025", "fall2024"];
  const courses = ["all", "CS 101", "MATH 101", "ENG 201", "CHEM 150"];

  const filteredGrades = grades.filter(grade => 
    selectedCourse === "all" || grade.courseCode === selectedCourse
  );

  const overallGPA = courseGrades.reduce((sum, course) => {
    const gradePoints = getGradePoints(course.letterGrade);
    return sum + (gradePoints * course.credits);
  }, 0) / courseGrades.reduce((sum, course) => sum + course.credits, 0);

  function getGradePoints(letterGrade: string): number {
    const gradeMap: { [key: string]: number } = {
      'A+': 4.0, 'A': 4.0, 'A-': 3.7,
      'B+': 3.3, 'B': 3.0, 'B-': 2.7,
      'C+': 2.3, 'C': 2.0, 'C-': 1.7,
      'D+': 1.3, 'D': 1.0, 'F': 0.0
    };
    return gradeMap[letterGrade] || 0.0;
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'down': return <TrendingDown className="h-4 w-4 text-red-500" />;
      default: return <Target className="h-4 w-4 text-gray-500" />;
    }
  };

  const getLetterGradeBadge = (grade: string) => {
    const variant = grade.startsWith('A') ? 'default' : 
                   grade.startsWith('B') ? 'secondary' : 
                   grade.startsWith('C') ? 'outline' : 'destructive';
    return <Badge variant={variant}>{grade}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Grades</h1>
        <p className="text-muted-foreground">
          {userRole === 'student' 
            ? "Track your academic performance and progress."
            : "View and manage student grades and performance."}
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall GPA</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overallGPA.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">+0.1 from last semester</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{courseGrades.length}</div>
            <p className="text-xs text-muted-foreground">This semester</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Credits</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {courseGrades.reduce((sum, course) => sum + course.credits, 0)}
            </div>
            <p className="text-xs text-muted-foreground">Credit hours</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Assignments Graded</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{grades.length}</div>
            <p className="text-xs text-muted-foreground">Total submissions</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Select value={selectedSemester} onValueChange={setSelectedSemester}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Select semester" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="fall2025">Fall 2025</SelectItem>
            <SelectItem value="spring2025">Spring 2025</SelectItem>
            <SelectItem value="fall2024">Fall 2024</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedCourse} onValueChange={setSelectedCourse}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Select course" />
          </SelectTrigger>
          <SelectContent>
            {courses.map(course => (
              <SelectItem key={course} value={course}>
                {course === "all" ? "All Courses" : course}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="courses">Course Grades</TabsTrigger>
          <TabsTrigger value="assignments">Individual Assignments</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Grade Trend</CardTitle>
                <CardDescription>Your performance over recent assignments</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={gradeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="assignment" />
                    <YAxis domain={[70, 100]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="score" stroke="#8884d8" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Course Performance</CardTitle>
                <CardDescription>Current grades by course</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={courseDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="course" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Bar dataKey="grade" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="courses" className="space-y-4">
          <div className="grid gap-4">
            {courseGrades.map((course) => (
              <Card key={course.courseCode}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{course.courseName}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline">{course.courseCode}</Badge>
                        <span className="text-sm text-muted-foreground">{course.instructor}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{course.currentGrade.toFixed(1)}%</div>
                      {getLetterGradeBadge(course.letterGrade)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Course Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">{course.credits} credits</span>
                      <div className="flex items-center gap-1">
                        {getTrendIcon(course.trend)}
                        <span className="capitalize">{course.trend}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="assignments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Assignment Grades</CardTitle>
              <CardDescription>Detailed breakdown of all graded assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Assignment</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Weight</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredGrades.map((grade) => (
                    <TableRow key={grade.id}>
                      <TableCell className="font-medium">{grade.assignmentName}</TableCell>
                      <TableCell>{grade.courseCode}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">{grade.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">
                          {grade.score}/{grade.maxScore}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {((grade.score / grade.maxScore) * 100).toFixed(1)}%
                        </div>
                      </TableCell>
                      <TableCell>{grade.weight}%</TableCell>
                      <TableCell>{grade.gradedDate}</TableCell>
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
                <CardTitle>Grade Distribution</CardTitle>
                <CardDescription>How your grades compare</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>A Range (90-100%)</span>
                    <span className="font-medium">3 courses</span>
                  </div>
                  <Progress value={75} className="h-2" />
                  <div className="flex justify-between">
                    <span>B Range (80-89%)</span>
                    <span className="font-medium">1 course</span>
                  </div>
                  <Progress value={25} className="h-2" />
                  <div className="flex justify-between">
                    <span>C Range (70-79%)</span>
                    <span className="font-medium">0 courses</span>
                  </div>
                  <Progress value={0} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Insights</CardTitle>
                <CardDescription>Your academic strengths</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-full">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Strong in Projects</p>
                    <p className="text-xs text-muted-foreground">92% average on project assignments</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <BookOpen className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Consistent Performance</p>
                    <p className="text-xs text-muted-foreground">Low grade variance across assignments</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-full">
                    <Award className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Improving Trend</p>
                    <p className="text-xs text-muted-foreground">Grades trending upward this semester</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
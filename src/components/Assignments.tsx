import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Calendar, Clock, FileText, Upload, CheckCircle, AlertCircle, XCircle, Filter } from "lucide-react";

interface Assignment {
  id: number;
  title: string;
  course: string;
  courseCode: string;
  description: string;
  dueDate: string;
  dueTime: string;
  points: number;
  status: 'pending' | 'submitted' | 'graded' | 'overdue';
  submittedAt?: string;
  grade?: number;
  feedback?: string;
  type: 'homework' | 'project' | 'quiz' | 'exam';
}

interface AssignmentsProps {
  userRole: 'student' | 'instructor' | 'admin';
}

export function Assignments({ userRole }: AssignmentsProps) {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [submissionText, setSubmissionText] = useState("");
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);

  const assignments: Assignment[] = [
    {
      id: 1,
      title: "Calculus Problem Set 5",
      course: "Calculus I",
      courseCode: "MATH 101",
      description: "Complete problems 1-20 from Chapter 5. Show all work and explain your reasoning for each step.",
      dueDate: "2025-09-02",
      dueTime: "11:59 PM",
      points: 100,
      status: "pending",
      type: "homework"
    },
    {
      id: 2,
      title: "Essay on Modern Literature",
      course: "Modern Literature",
      courseCode: "ENG 201",
      description: "Write a 5-page essay analyzing the themes in one of the assigned novels. Include at least 5 scholarly sources.",
      dueDate: "2025-09-05",
      dueTime: "11:59 PM",
      points: 150,
      status: "pending",
      type: "project"
    },
    {
      id: 3,
      title: "Lab Report - Chemical Reactions",
      course: "Organic Chemistry",
      courseCode: "CHEM 150",
      description: "Submit your lab report including methodology, results, and analysis from the chemical reactions experiment.",
      dueDate: "2025-09-08",
      dueTime: "5:00 PM",
      points: 75,
      status: "pending",
      type: "homework"
    },
    {
      id: 4,
      title: "Programming Assignment 3",
      course: "Introduction to Computer Science",
      courseCode: "CS 101",
      description: "Implement a binary search tree with insert, delete, and search operations. Include unit tests.",
      dueDate: "2025-08-25",
      dueTime: "11:59 PM",
      points: 120,
      status: "submitted",
      submittedAt: "2025-08-24 10:30 PM",
      type: "project"
    },
    {
      id: 5,
      title: "Midterm Exam",
      course: "Calculus I",
      courseCode: "MATH 101",
      description: "Comprehensive exam covering chapters 1-6. Bring calculator and pencil.",
      dueDate: "2025-08-20",
      dueTime: "2:00 PM",
      points: 200,
      status: "graded",
      submittedAt: "2025-08-20 2:00 PM",
      grade: 185,
      feedback: "Excellent work! Strong understanding of concepts. Minor error in problem 7.",
      type: "exam"
    },
    {
      id: 6,
      title: "History Quiz 2",
      course: "World History",
      courseCode: "HIST 101",
      description: "Quiz covering Ancient Rome and Byzantine Empire.",
      dueDate: "2025-08-15",
      dueTime: "11:59 PM",
      points: 50,
      status: "overdue",
      type: "quiz"
    }
  ];

  const courses = ["all", "CS 101", "MATH 101", "ENG 201", "CHEM 150", "HIST 101"];
  const statuses = ["all", "pending", "submitted", "graded", "overdue"];

  const filteredAssignments = assignments.filter(assignment => {
    const matchesStatus = selectedFilter === "all" || assignment.status === selectedFilter;
    const matchesCourse = selectedCourse === "all" || assignment.courseCode === selectedCourse;
    return matchesStatus && matchesCourse;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'submitted': return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case 'graded': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'overdue': return <XCircle className="h-4 w-4 text-red-500" />;
      default: return <AlertCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending': return <Badge variant="outline" className="text-yellow-600 border-yellow-600">Pending</Badge>;
      case 'submitted': return <Badge variant="outline" className="text-blue-600 border-blue-600">Submitted</Badge>;
      case 'graded': return <Badge variant="outline" className="text-green-600 border-green-600">Graded</Badge>;
      case 'overdue': return <Badge variant="destructive">Overdue</Badge>;
      default: return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    const variants = {
      homework: 'secondary',
      project: 'default',
      quiz: 'outline',
      exam: 'destructive'
    } as const;
    
    return <Badge variant={variants[type as keyof typeof variants] || 'secondary'}>{type}</Badge>;
  };

  const handleSubmission = (assignmentId: number) => {
    console.log(`Submitting assignment ${assignmentId} with text:`, submissionText);
    setSubmissionText("");
    setSelectedAssignment(null);
  };

  const AssignmentCard = ({ assignment }: { assignment: Assignment }) => (
    <Card className={`h-full transition-all duration-300 hover:shadow-lg ${
      assignment.status === 'overdue' ? 'border-l-4 border-l-red-500' :
      assignment.status === 'pending' ? 'border-l-4 border-l-yellow-500' :
      assignment.status === 'submitted' ? 'border-l-4 border-l-blue-500' :
      'border-l-4 border-l-green-500'
    }`}>
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-2 flex-1 min-w-0">
            <CardTitle className="text-lg leading-tight line-clamp-2">{assignment.title}</CardTitle>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="text-xs">{assignment.courseCode}</Badge>
              {getTypeBadge(assignment.type)}
            </div>
          </div>
          <div className="shrink-0">
            {getStatusBadge(assignment.status)}
          </div>
        </div>
        <CardDescription className="line-clamp-2 text-sm">{assignment.description}</CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-blue-100 dark:bg-blue-900/20 rounded">
              <Calendar className="h-3 w-3 text-blue-600" />
            </div>
            <span className="truncate">Due: {assignment.dueDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-1 bg-purple-100 dark:bg-purple-900/20 rounded">
              <Clock className="h-3 w-3 text-purple-600" />
            </div>
            <span>{assignment.dueTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-1 bg-green-100 dark:bg-green-900/20 rounded">
              <FileText className="h-3 w-3 text-green-600" />
            </div>
            <span>{assignment.points} points</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-1 bg-gray-100 dark:bg-gray-900/20 rounded">
              {getStatusIcon(assignment.status)}
            </div>
            <span className="capitalize text-muted-foreground">{assignment.status}</span>
          </div>
        </div>

        {assignment.submittedAt && (
          <div className="pt-3 border-t">
            <p className="text-xs text-muted-foreground">
              <span className="font-medium">Submitted:</span> {assignment.submittedAt}
            </p>
          </div>
        )}

        {assignment.grade !== undefined && (
          <div className="pt-3 border-t">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Grade:</span>
              <span className="text-lg font-bold text-green-600">{assignment.grade}/{assignment.points}</span>
            </div>
            {assignment.feedback && (
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-xs font-medium text-muted-foreground mb-1">Instructor Feedback:</p>
                <p className="text-sm">{assignment.feedback}</p>
              </div>
            )}
          </div>
        )}

        {userRole === 'student' && assignment.status === 'pending' && (
          <div className="pt-3 border-t">
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm" className="w-full" onClick={() => setSelectedAssignment(assignment)}>
                  <Upload className="h-4 w-4 mr-2" />
                  Submit Assignment
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Submit Assignment</DialogTitle>
                  <DialogDescription>
                    Submit your work for "{assignment.title}"
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="submission">Your Submission</Label>
                    <Textarea
                      id="submission"
                      placeholder="Type your submission or provide a link to your work..."
                      value={submissionText}
                      onChange={(e) => setSubmissionText(e.target.value)}
                      rows={6}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button 
                    onClick={() => handleSubmission(assignment.id)}
                    disabled={!submissionText.trim()}
                  >
                    Submit
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        )}
      </CardContent>
    </Card>
  );

  const stats = {
    pending: assignments.filter(a => a.status === 'pending').length,
    submitted: assignments.filter(a => a.status === 'submitted').length,
    graded: assignments.filter(a => a.status === 'graded').length,
    overdue: assignments.filter(a => a.status === 'overdue').length
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Assignments</h1>
        <p className="text-muted-foreground">
          {userRole === 'student' 
            ? "Track your assignments and submit your work."
            : "Manage assignments and review student submissions."}
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 grid-cols-2 sm:grid-cols-4">
        <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/10 dark:to-orange-900/10 border-l-4 border-l-yellow-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-700 dark:text-yellow-400">{stats.pending}</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Submitted</CardTitle>
            <CheckCircle className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700 dark:text-blue-400">{stats.submitted}</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Graded</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700 dark:text-green-400">{stats.graded}</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10 border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-700 dark:text-red-400">{stats.overdue}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Select value={selectedFilter} onValueChange={setSelectedFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            {statuses.map(status => (
              <SelectItem key={status} value={status}>
                {status === "all" ? "All Statuses" : status.charAt(0).toUpperCase() + status.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedCourse} onValueChange={setSelectedCourse}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by course" />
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

      {/* Assignments List */}
      <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        {filteredAssignments.map(assignment => (
          <AssignmentCard key={assignment.id} assignment={assignment} />
        ))}
      </div>

      {filteredAssignments.length === 0 && (
        <div className="text-center py-8">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No assignments found with the current filters.</p>
        </div>
      )}
    </div>
  );
}
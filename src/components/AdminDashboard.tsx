import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Progress } from "./ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { 
  Users, GraduationCap, BookOpen, TrendingUp, TrendingDown, Calendar, Clock, Award, 
  AlertTriangle, CheckCircle, DollarSign, Building, Globe, Search, Filter, Download, 
  Eye, FileText, BarChart3, Settings, Plus, Edit, Trash2, UserPlus, Building2
} from "lucide-react";

interface FacultyMember {
  id: number;
  name: string;
  department: string;
  position: string;
  email: string;
  teachingHours: number;
  researchProjects: number;
  studentRating: number;
  courseLoad: number;
  publications: number;
  yearsAtIISc: number;
  specialization: string;
  status: 'active' | 'sabbatical' | 'retired';
}

interface DepartmentStats {
  name: string;
  faculty: number;
  students: number;
  courses: number;
  researchProjects: number;
  budget: number;
  satisfaction: number;
  head: string;
  established: number;
}

interface AdminDashboardProps {
  userRole: 'student' | 'instructor' | 'admin';
}

export function AdminDashboard({ userRole }: AdminDashboardProps) {
  const [activeSubView, setActiveSubView] = useState("overview");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedMetric, setSelectedMetric] = useState("performance");
  const [searchTerm, setSearchTerm] = useState("");

  const facultyMembers: FacultyMember[] = [
    {
      id: 1,
      name: "Prof. Anand Raghunathan",
      department: "Computer Science & Automation",
      position: "Professor",
      email: "anand@iisc.ac.in",
      teachingHours: 12,
      researchProjects: 5,
      studentRating: 4.8,
      courseLoad: 3,
      publications: 45,
      yearsAtIISc: 15,
      specialization: "Computer Architecture",
      status: 'active'
    },
    {
      id: 2,
      name: "Dr. Sashikumaar Ganesan",
      department: "Computational & Data Sciences",
      position: "Associate Professor",
      email: "sashi@iisc.ac.in",
      teachingHours: 10,
      researchProjects: 3,
      studentRating: 4.6,
      courseLoad: 2,
      publications: 28,
      yearsAtIISc: 8,
      specialization: "Computational Fluid Dynamics",
      status: 'active'
    },
    {
      id: 3,
      name: "Prof. Uday Khedker",
      department: "Computer Science & Automation",
      position: "Professor",
      email: "uday@iisc.ac.in",
      teachingHours: 14,
      researchProjects: 4,
      studentRating: 4.7,
      courseLoad: 4,
      publications: 52,
      yearsAtIISc: 20,
      specialization: "Programming Languages",
      status: 'active'
    },
    {
      id: 4,
      name: "Dr. Chiranjib Bhattacharyya",
      department: "Computer Science & Automation",
      position: "Professor",
      email: "chiru@iisc.ac.in",
      teachingHours: 8,
      researchProjects: 6,
      studentRating: 4.9,
      courseLoad: 2,
      publications: 78,
      yearsAtIISc: 12,
      specialization: "Machine Learning",
      status: 'active'
    },
    {
      id: 5,
      name: "Dr. Yogesh Simmhan",
      department: "Computational & Data Sciences",
      position: "Associate Professor",
      email: "yogesh@iisc.ac.in",
      teachingHours: 11,
      researchProjects: 4,
      studentRating: 4.5,
      courseLoad: 3,
      publications: 34,
      yearsAtIISc: 9,
      specialization: "Big Data Systems",
      status: 'active'
    },
    {
      id: 6,
      name: "Prof. R. Narasimha",
      department: "Aerospace Engineering",
      position: "Distinguished Professor",
      email: "narasimha@iisc.ac.in",
      teachingHours: 6,
      researchProjects: 8,
      studentRating: 4.9,
      courseLoad: 1,
      publications: 156,
      yearsAtIISc: 35,
      specialization: "Fluid Mechanics",
      status: 'sabbatical'
    }
  ];

  const departmentStats: DepartmentStats[] = [
    {
      name: "Computer Science & Automation",
      faculty: 45,
      students: 380,
      courses: 28,
      researchProjects: 67,
      budget: 15000000,
      satisfaction: 4.6,
      head: "Prof. Y.N. Srikant",
      established: 1965
    },
    {
      name: "Computational & Data Sciences",
      faculty: 25,
      students: 180,
      courses: 18,
      researchProjects: 35,
      budget: 8500000,
      satisfaction: 4.5,
      head: "Prof. Sashikumaar Ganesan",
      established: 2012
    },
    {
      name: "Electrical Engineering",
      faculty: 52,
      students: 420,
      courses: 32,
      researchProjects: 89,
      budget: 18000000,
      satisfaction: 4.7,
      head: "Prof. Bharadwaj Amrutur",
      established: 1911
    },
    {
      name: "Mechanical Engineering",
      faculty: 38,
      students: 310,
      courses: 24,
      researchProjects: 45,
      budget: 12000000,
      satisfaction: 4.4,
      head: "Prof. G.K. Ananthasuresh",
      established: 1911
    },
    {
      name: "Chemical Engineering",
      faculty: 28,
      students: 220,
      courses: 20,
      researchProjects: 38,
      budget: 10000000,
      satisfaction: 4.5,
      head: "Prof. Raghunathan Rengaswamy",
      established: 1960
    },
    {
      name: "Aerospace Engineering",
      faculty: 22,
      students: 165,
      courses: 16,
      researchProjects: 28,
      budget: 9000000,
      satisfaction: 4.8,
      head: "Prof. Ravi Prasad",
      established: 1942
    }
  ];

  const enrollmentTrends = [
    { year: "2020", undergrad: 1200, postgrad: 800, phd: 400, international: 32 },
    { year: "2021", undergrad: 1250, postgrad: 850, phd: 420, international: 38 },
    { year: "2022", undergrad: 1300, postgrad: 900, phd: 450, international: 42 },
    { year: "2023", undergrad: 1380, postgrad: 950, phd: 480, international: 45 },
    { year: "2024", undergrad: 1420, postgrad: 1000, phd: 520, international: 48 },
    { year: "2025", undergrad: 1450, postgrad: 1050, phd: 550, international: 52 }
  ];

  const researchMetrics = [
    { month: "Jan", publications: 45, citations: 1200, grants: 8, funding: 2.5 },
    { month: "Feb", publications: 52, citations: 1350, grants: 12, funding: 3.2 },
    { month: "Mar", publications: 48, citations: 1180, grants: 9, funding: 2.8 },
    { month: "Apr", publications: 61, citations: 1420, grants: 15, funding: 4.1 },
    { month: "May", publications: 55, citations: 1380, grants: 11, funding: 3.6 },
    { month: "Jun", publications: 58, citations: 1450, grants: 13, funding: 3.8 },
    { month: "Jul", publications: 63, citations: 1520, grants: 16, funding: 4.5 },
    { month: "Aug", publications: 59, citations: 1490, grants: 14, funding: 4.2 }
  ];

  const financialData = [
    { category: "Research Grants", amount: 45000000, percentage: 35 },
    { category: "Government Funding", amount: 38000000, percentage: 30 },
    { category: "Industry Partnerships", amount: 25000000, percentage: 20 },
    { category: "International Collaborations", amount: 12000000, percentage: 9 },
    { category: "Alumni Donations", amount: 8000000, percentage: 6 }
  ];

  const placementData = [
    { department: "CSA", placed: 98, package: 25.5, offers: 156 },
    { department: "CDS", placed: 95, package: 22.3, offers: 89 },
    { department: "EE", placed: 92, package: 18.7, offers: 134 },
    { department: "ME", placed: 88, package: 16.2, offers: 102 },
    { department: "ChE", placed: 90, package: 17.5, offers: 78 },
    { department: "AE", placed: 94, package: 19.8, offers: 65 }
  ];

  const overallStats = {
    totalStudents: 2847,
    totalFaculty: 210,
    totalCourses: 156,
    researchProjects: 302,
    internationalStudents: 52,
    placementRate: 93,
    averagePackage: 20.2,
    researchGrants: 128000000,
    h_index_avg: 42,
    patent_applications: 89,
    industry_collaborations: 156,
    startup_incubated: 23
  };

  const filteredFaculty = facultyMembers.filter(faculty => {
    const matchesSearch = faculty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faculty.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === "all" || faculty.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  const getPerformanceColor = (rating: number) => {
    if (rating >= 4.5) return "text-green-600";
    if (rating >= 4.0) return "text-blue-600";
    if (rating >= 3.5) return "text-yellow-600";
    return "text-red-600";
  };

  const getWorkloadStatus = (hours: number) => {
    if (hours > 15) return { label: "High", variant: "destructive" as const };
    if (hours > 10) return { label: "Normal", variant: "default" as const };
    return { label: "Light", variant: "secondary" as const };
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="status-active">Active</Badge>;
      case 'sabbatical':
        return <Badge className="status-pending">Sabbatical</Badge>;
      case 'retired':
        return <Badge variant="secondary">Retired</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="academic-title">Administration Dashboard</h1>
          <p className="text-muted-foreground">
            Comprehensive institutional oversight and analytics for IISc Bangalore
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Reports
          </Button>
          <Button>
            <Calendar className="h-4 w-4 mr-2" />
            Academic Calendar
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="prestigious-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold research-metric">{overallStats.totalStudents.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+5.2% from last year</p>
            <div className="mt-2 flex items-center gap-2">
              <TrendingUp className="h-3 w-3 text-green-600" />
              <span className="text-xs text-green-600">Growing enrollment</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="prestigious-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faculty Members</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold research-metric">{overallStats.totalFaculty}</div>
            <p className="text-xs text-muted-foreground">Across 12 departments</p>
            <div className="mt-2 flex items-center gap-2">
              <Award className="h-3 w-3 text-blue-600" />
              <span className="text-xs text-blue-600">Avg H-Index: {overallStats.h_index_avg}</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="prestigious-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Research Projects</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold research-metric">{overallStats.researchProjects}</div>
            <p className="text-xs text-muted-foreground">Active research initiatives</p>
            <div className="mt-2 flex items-center gap-2">
              <Globe className="h-3 w-3 text-purple-600" />
              <span className="text-xs text-purple-600">{overallStats.industry_collaborations} industry ties</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="prestigious-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Placement Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold research-metric">{overallStats.placementRate}%</div>
            <p className="text-xs text-muted-foreground">Average ₹{overallStats.averagePackage}L</p>
            <div className="mt-2 flex items-center gap-2">
              <Building className="h-3 w-3 text-yellow-600" />
              <span className="text-xs text-yellow-600">{overallStats.startup_incubated} startups incubated</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeSubView} onValueChange={setActiveSubView} className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="faculty">Faculty</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="finance">Finance</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Student Enrollment Trends</CardTitle>
                <CardDescription>Growth across program levels and international students</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={enrollmentTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="international" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" />
                    <Area type="monotone" dataKey="phd" stackId="1" stroke="#3b82f6" fill="#3b82f6" />
                    <Area type="monotone" dataKey="postgrad" stackId="1" stroke="#10b981" fill="#10b981" />
                    <Area type="monotone" dataKey="undergrad" stackId="1" stroke="#f59e0b" fill="#f59e0b" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Research Output Metrics</CardTitle>
                <CardDescription>Publications, funding, and innovation indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={researchMetrics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="publications" stroke="#3b82f6" strokeWidth={3} />
                    <Line type="monotone" dataKey="grants" stroke="#10b981" strokeWidth={2} />
                    <Line type="monotone" dataKey="funding" stroke="#f59e0b" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>International Presence</CardTitle>
                <CardDescription>Global student diversity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold research-metric mb-4">{overallStats.internationalStudents}</div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>PhD Students</span>
                    <span className="font-medium">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                  <div className="flex justify-between text-sm">
                    <span>Master's</span>
                    <span className="font-medium">30%</span>
                  </div>
                  <Progress value={30} className="h-2" />
                  <div className="flex justify-between text-sm">
                    <span>Exchange</span>
                    <span className="font-medium">5%</span>
                  </div>
                  <Progress value={5} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Research Funding</CardTitle>
                <CardDescription>Total grants by source</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold research-metric mb-4">₹{(overallStats.researchGrants / 10000000).toFixed(0)}Cr</div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Government</span>
                    <span className="font-medium">60%</span>
                  </div>
                  <Progress value={60} className="h-2" />
                  <div className="flex justify-between text-sm">
                    <span>Industry</span>
                    <span className="font-medium">25%</span>
                  </div>
                  <Progress value={25} className="h-2" />
                  <div className="flex justify-between text-sm">
                    <span>International</span>
                    <span className="font-medium">15%</span>
                  </div>
                  <Progress value={15} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Innovation Metrics</CardTitle>
                <CardDescription>Patents and technology transfer</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-2xl font-bold research-metric">{overallStats.patent_applications}</div>
                  <p className="text-xs text-muted-foreground">Patent Applications</p>
                </div>
                <div>
                  <div className="text-2xl font-bold research-metric">23</div>
                  <p className="text-xs text-muted-foreground">Technology Transfers</p>
                </div>
                <div>
                  <div className="text-2xl font-bold research-metric">₹12Cr</div>
                  <p className="text-xs text-muted-foreground">Licensing Revenue</p>
                </div>
              </CardContent>
            </Card>

            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Recent Achievements</CardTitle>
                <CardDescription>Notable institutional milestones</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Award className="h-5 w-5 text-yellow-500" />
                  <div>
                    <p className="text-sm font-medium">QS World Ranking</p>
                    <p className="text-xs text-muted-foreground">Ranked #1 in India</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-sm font-medium">Global Partnerships</p>
                    <p className="text-xs text-muted-foreground">156 active collaborations</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm font-medium">Research Impact</p>
                    <p className="text-xs text-muted-foreground">H-Index avg: 42</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="faculty" className="space-y-4">
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search faculty members..." 
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
              <SelectTrigger className="w-full sm:w-64">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="Computer Science & Automation">CSA</SelectItem>
                <SelectItem value="Computational & Data Sciences">CDS</SelectItem>
                <SelectItem value="Electrical Engineering">Electrical</SelectItem>
                <SelectItem value="Mechanical Engineering">Mechanical</SelectItem>
                <SelectItem value="Chemical Engineering">Chemical</SelectItem>
                <SelectItem value="Aerospace Engineering">Aerospace</SelectItem>
              </SelectContent>
            </Select>
            <Button>
              <UserPlus className="h-4 w-4 mr-2" />
              Add Faculty
            </Button>
          </div>

          <Card className="prestigious-card">
            <CardHeader>
              <CardTitle>Faculty Management</CardTitle>
              <CardDescription>Comprehensive faculty information and performance analytics</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Faculty</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Teaching Load</TableHead>
                    <TableHead>Research</TableHead>
                    <TableHead>Performance</TableHead>
                    <TableHead>Publications</TableHead>
                    <TableHead>Experience</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredFaculty.map((faculty) => {
                    const workload = getWorkloadStatus(faculty.teachingHours);
                    return (
                      <TableRow key={faculty.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={`https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face&${faculty.id}`} />
                              <AvatarFallback>{faculty.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{faculty.name}</p>
                              <p className="text-xs text-muted-foreground">{faculty.position}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-sm">{faculty.department.split(' ')[0]}</p>
                            <p className="text-xs text-muted-foreground">{faculty.specialization}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium research-metric">{faculty.teachingHours}h/week</p>
                            <Badge variant={workload.variant} className="text-xs">
                              {workload.label}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium research-metric">{faculty.researchProjects}</p>
                            <p className="text-xs text-muted-foreground">Active projects</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className={`font-medium research-metric ${getPerformanceColor(faculty.studentRating)}`}>
                            {faculty.studentRating}/5.0
                          </div>
                          <p className="text-xs text-muted-foreground">Student rating</p>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium research-metric">{faculty.publications}</p>
                            <p className="text-xs text-muted-foreground">Total papers</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium research-metric">{faculty.yearsAtIISc} years</p>
                            <p className="text-xs text-muted-foreground">at IISc</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(faculty.status)}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button size="sm" variant="ghost">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="departments" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="academic-title">Department Overview</h3>
            <Button>
              <Building2 className="h-4 w-4 mr-2" />
              Manage Departments
            </Button>
          </div>
          
          <div className="grid gap-4">
            {departmentStats.map((dept) => (
              <Card key={dept.name} className="prestigious-card">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div>
                      <span>{dept.name}</span>
                      <p className="text-sm text-muted-foreground mt-1">
                        Head: {dept.head} • Est. {dept.established}
                      </p>
                    </div>
                    <Badge variant="outline" className="iisc-gold">
                      ₹{(dept.budget / 10000000).toFixed(1)}Cr Budget
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-7">
                    <div className="text-center">
                      <div className="text-2xl font-bold research-metric iisc-accent">{dept.faculty}</div>
                      <div className="text-xs text-muted-foreground">Faculty</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold research-metric">{dept.students}</div>
                      <div className="text-xs text-muted-foreground">Students</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold research-metric">{dept.courses}</div>
                      <div className="text-xs text-muted-foreground">Courses</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold research-metric iisc-green">{dept.researchProjects}</div>
                      <div className="text-xs text-muted-foreground">Research</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold research-metric">{dept.satisfaction}</div>
                      <div className="text-xs text-muted-foreground">Satisfaction</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold research-metric">{Math.round(dept.students / dept.faculty)}</div>
                      <div className="text-xs text-muted-foreground">S:F Ratio</div>
                    </div>
                    <div className="text-center">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Faculty Distribution</CardTitle>
                <CardDescription>Department-wise faculty allocation</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={departmentStats}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="faculty" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Research Project Distribution</CardTitle>
                <CardDescription>Active research by department</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={departmentStats}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name.split(' ')[0]}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="researchProjects"
                    >
                      {departmentStats.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'][index % 6]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card className="prestigious-card">
            <CardHeader>
              <CardTitle>Placement Analytics</CardTitle>
              <CardDescription>Department-wise placement statistics and package trends</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={placementData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="placed" fill="#10b981" name="Placement %" />
                  <Bar dataKey="package" fill="#f59e0b" name="Avg Package (L)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="finance" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Revenue Sources</CardTitle>
                <CardDescription>Institutional funding breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={financialData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percentage }) => `${name}: ${percentage}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="amount"
                    >
                      {financialData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][index % 5]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `₹${(value / 10000000).toFixed(1)}Cr`} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Budget Allocation</CardTitle>
                <CardDescription>Department-wise budget distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={departmentStats}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip formatter={(value) => `₹${(value / 10000000).toFixed(1)}Cr`} />
                    <Bar dataKey="budget" fill="#f59e0b" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Total Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold research-metric">₹128Cr</div>
                <p className="text-xs text-muted-foreground">Annual revenue</p>
              </CardContent>
            </Card>
            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Operating Costs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold research-metric">₹95Cr</div>
                <p className="text-xs text-muted-foreground">Annual expenses</p>
              </CardContent>
            </Card>
            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Research ROI</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold research-metric">4.2x</div>
                <p className="text-xs text-muted-foreground">Return on investment</p>
              </CardContent>
            </Card>
            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Endowment</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold research-metric">₹850Cr</div>
                <p className="text-xs text-muted-foreground">Total endowment</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Academic Reports</CardTitle>
                <CardDescription>Student performance and course analytics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Semester Performance Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Grade Distribution Analysis
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Academic Trends Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Student Demographics
                </Button>
              </CardContent>
            </Card>

            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Faculty Reports</CardTitle>
                <CardDescription>Teaching load and performance metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  Teaching Load Analysis
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Award className="h-4 w-4 mr-2" />
                  Faculty Performance Review
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Research Output Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Globe className="h-4 w-4 mr-2" />
                  Publication Impact Analysis
                </Button>
              </CardContent>
            </Card>

            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Financial Reports</CardTitle>
                <CardDescription>Budget allocation and financial analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Budget Utilization Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Revenue Analysis
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Building className="h-4 w-4 mr-2" />
                  Department Budget Review
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Globe className="h-4 w-4 mr-2" />
                  Grant Funding Report
                </Button>
              </CardContent>
            </Card>

            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Compliance Reports</CardTitle>
                <CardDescription>Regulatory and accreditation reports</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Accreditation Status
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Compliance Audit
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Quality Assurance Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Award className="h-4 w-4 mr-2" />
                  Ranking Analysis
                </Button>
              </CardContent>
            </Card>

            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Strategic Reports</CardTitle>
                <CardDescription>Long-term planning and analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  5-Year Strategic Plan
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Globe className="h-4 w-4 mr-2" />
                  International Partnerships
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Building className="h-4 w-4 mr-2" />
                  Infrastructure Planning
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Alumni Engagement Report
                </Button>
              </CardContent>
            </Card>

            <Card className="prestigious-card">
              <CardHeader>
                <CardTitle>Custom Reports</CardTitle>
                <CardDescription>Generate custom analytical reports</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Custom Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  Report Templates
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="h-4 w-4 mr-2" />
                  Scheduled Reports
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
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
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Progress } from "./ui/progress";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Beaker, FileText, Users, Calendar, DollarSign, Award, TrendingUp, BookOpen, Plus, ExternalLink, Search, Filter, Eye, Edit3 } from "lucide-react";

interface ResearchProject {
  id: number;
  title: string;
  description: string;
  status: 'active' | 'completed' | 'on_hold' | 'proposal';
  startDate: string;
  endDate: string;
  fundingAgency: string;
  fundingAmount: number;
  principalInvestigator: string;
  coInvestigators: string[];
  studentsInvolved: number;
  publications: number;
  domain: string;
  progress: number;
}

interface Publication {
  id: number;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  type: 'journal' | 'conference' | 'workshop' | 'book_chapter';
  citations: number;
  impactFactor: number;
  isOpenAccess: boolean;
  doi: string;
  status: 'published' | 'accepted' | 'under_review' | 'draft';
}

interface Collaboration {
  id: number;
  institution: string;
  country: string;
  collaborator: string;
  projectTitle: string;
  type: 'international' | 'national' | 'industry';
  startDate: string;
  status: 'active' | 'completed';
  exchangeStudents: number;
}

interface ResearchProps {
  userRole: 'student' | 'instructor' | 'admin';
}

export function Research({ userRole }: ResearchProps) {
  const [selectedProject, setSelectedProject] = useState<ResearchProject | null>(null);
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const researchProjects: ResearchProject[] = [
    {
      id: 1,
      title: "Federated Learning for Healthcare Data Privacy",
      description: "Developing privacy-preserving machine learning algorithms for medical data analysis using federated learning techniques.",
      status: "active",
      startDate: "2024-01-15",
      endDate: "2026-12-31",
      fundingAgency: "Department of Science and Technology (DST)",
      fundingAmount: 25000000,
      principalInvestigator: "Dr. Chiranjib Bhattacharyya",
      coInvestigators: ["Dr. Sashikumaar Ganesan", "Dr. Yogesh Simmhan"],
      studentsInvolved: 8,
      publications: 3,
      domain: "Machine Learning",
      progress: 45
    },
    {
      id: 2,
      title: "Quantum Computing for Optimization Problems",
      description: "Exploring quantum algorithms for solving complex optimization problems in logistics and supply chain management.",
      status: "active",
      startDate: "2023-08-01",
      endDate: "2025-07-31",
      fundingAgency: "Indian Space Research Organisation (ISRO)",
      fundingAmount: 18000000,
      principalInvestigator: "Prof. Uday Khedker",
      coInvestigators: ["Dr. Anand Raghunathan"],
      studentsInvolved: 5,
      publications: 7,
      domain: "Quantum Computing",
      progress: 75
    },
    {
      id: 3,
      title: "AI-Driven Climate Change Modeling",
      description: "Using artificial intelligence to improve climate change prediction models and understand environmental impacts.",
      status: "completed",
      startDate: "2022-01-01",
      endDate: "2024-06-30",
      fundingAgency: "Ministry of Earth Sciences",
      fundingAmount: 32000000,
      principalInvestigator: "Dr. Yogesh Simmhan",
      coInvestigators: ["Dr. Sashikumaar Ganesan"],
      studentsInvolved: 12,
      publications: 15,
      domain: "Computational Sciences",
      progress: 100
    },
    {
      id: 4,
      title: "Blockchain for Supply Chain Transparency",
      description: "Developing blockchain-based solutions for improving transparency and traceability in global supply chains.",
      status: "proposal",
      startDate: "2025-04-01",
      endDate: "2027-03-31",
      fundingAgency: "Technology Development Board (TDB)",
      fundingAmount: 15000000,
      principalInvestigator: "Prof. Anand Raghunathan",
      coInvestigators: ["Dr. Chiranjib Bhattacharyya"],
      studentsInvolved: 6,
      publications: 0,
      domain: "Blockchain Technology",
      progress: 10
    }
  ];

  const publications: Publication[] = [
    {
      id: 1,
      title: "Privacy-Preserving Federated Learning with Differential Privacy",
      authors: ["Dr. Chiranjib Bhattacharyya", "Ankit Sharma", "Priya Patel"],
      journal: "Nature Machine Intelligence",
      year: 2024,
      type: "journal",
      citations: 45,
      impactFactor: 15.5,
      isOpenAccess: true,
      doi: "10.1038/s42256-024-00123-4",
      status: "published"
    },
    {
      id: 2,
      title: "Quantum Algorithms for Combinatorial Optimization",
      authors: ["Prof. Uday Khedker", "Rajesh Kumar", "Dr. Anand Raghunathan"],
      journal: "Quantum Information Processing",
      year: 2024,
      type: "journal",
      citations: 23,
      impactFactor: 2.4,
      isOpenAccess: false,
      doi: "10.1007/s11128-024-00456-7",
      status: "published"
    },
    {
      id: 3,
      title: "Deep Learning for Climate Pattern Recognition",
      authors: ["Dr. Yogesh Simmhan", "Meera Singh", "Dr. Sashikumaar Ganesan"],
      journal: "IEEE Transactions on Geoscience and Remote Sensing",
      year: 2024,
      type: "journal",
      citations: 67,
      impactFactor: 5.8,
      isOpenAccess: true,
      doi: "10.1109/TGRS.2024.00789",
      status: "published"
    },
    {
      id: 4,
      title: "Scalable Blockchain Architecture for IoT Networks",
      authors: ["Prof. Anand Raghunathan", "Vikram Reddy", "Sita Devi"],
      journal: "ACM Computing Surveys",
      year: 2024,
      type: "journal",
      citations: 12,
      impactFactor: 14.3,
      isOpenAccess: false,
      doi: "10.1145/3654321.3654322",
      status: "accepted"
    }
  ];

  const collaborations: Collaboration[] = [
    {
      id: 1,
      institution: "MIT Computer Science and Artificial Intelligence Laboratory",
      country: "United States",
      collaborator: "Prof. Regina Barzilay",
      projectTitle: "Natural Language Processing for Healthcare",
      type: "international",
      startDate: "2023-09-01",
      status: "active",
      exchangeStudents: 3
    },
    {
      id: 2,
      institution: "University of Oxford",
      country: "United Kingdom",
      collaborator: "Dr. Michael Osborne",
      projectTitle: "Responsible AI Development",
      type: "international",
      startDate: "2024-01-15",
      status: "active",
      exchangeStudents: 2
    },
    {
      id: 3,
      institution: "Tata Consultancy Services",
      country: "India",
      collaborator: "Dr. K. Ananth Krishnan",
      projectTitle: "Enterprise AI Solutions",
      type: "industry",
      startDate: "2023-06-01",
      status: "active",
      exchangeStudents: 0
    }
  ];

  const researchMetrics = [
    { year: "2020", publications: 45, citations: 1200, funding: 5.2, hIndex: 32 },
    { year: "2021", publications: 52, citations: 1450, funding: 7.8, hIndex: 35 },
    { year: "2022", publications: 48, citations: 1680, funding: 9.5, hIndex: 38 },
    { year: "2023", publications: 61, citations: 1920, funding: 12.3, hIndex: 42 },
    { year: "2024", publications: 55, citations: 2150, funding: 15.7, hIndex: 45 }
  ];

  const domainDistribution = [
    { domain: "Machine Learning", projects: 8, funding: 45 },
    { domain: "Quantum Computing", projects: 4, funding: 28 },
    { domain: "Computational Sciences", projects: 6, funding: 32 },
    { domain: "Blockchain Technology", projects: 3, funding: 18 },
    { domain: "Cybersecurity", projects: 5, funding: 25 },
    { domain: "Biomedical Engineering", projects: 4, funding: 22 }
  ];

  const overallStats = {
    totalProjects: 15,
    activeProjects: 8,
    totalFunding: 150000000,
    totalPublications: 85,
    totalCitations: 2150,
    hIndex: 45,
    internationalCollabs: 12,
    industryPartners: 8
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      active: 'default',
      completed: 'secondary',
      on_hold: 'outline',
      proposal: 'destructive'
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants] || 'secondary'}>{status.replace('_', ' ')}</Badge>;
  };

  const getTypeBadge = (type: string) => {
    const variants = {
      journal: 'default',
      conference: 'secondary',
      workshop: 'outline',
      book_chapter: 'destructive'
    } as const;
    
    return <Badge variant={variants[type as keyof typeof variants] || 'secondary'}>{type.replace('_', ' ')}</Badge>;
  };

  const filteredProjects = researchProjects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.domain.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "all" || project.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Research Portfolio</h1>
          <p className="text-muted-foreground">
            Manage your research projects, publications, and collaborations at IISc
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                New Project
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Research Project</DialogTitle>
                <DialogDescription>
                  Add a new research project to your portfolio
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 space-y-2">
                  <Label>Project Title</Label>
                  <Input placeholder="Enter project title" />
                </div>
                <div className="space-y-2">
                  <Label>Domain</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select domain" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ml">Machine Learning</SelectItem>
                      <SelectItem value="quantum">Quantum Computing</SelectItem>
                      <SelectItem value="computational">Computational Sciences</SelectItem>
                      <SelectItem value="blockchain">Blockchain Technology</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Funding Agency</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select agency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dst">DST</SelectItem>
                      <SelectItem value="isro">ISRO</SelectItem>
                      <SelectItem value="mes">Ministry of Earth Sciences</SelectItem>
                      <SelectItem value="tdb">TDB</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Funding Amount (₹)</Label>
                  <Input type="number" placeholder="25000000" />
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input type="date" />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Project Description</Label>
                  <Textarea placeholder="Describe your research project..." rows={3} />
                </div>
              </div>
              <DialogFooter>
                <Button>Create Project</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Add Publication
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <Beaker className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overallStats.activeProjects}</div>
            <p className="text-xs text-muted-foreground">of {overallStats.totalProjects} total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Funding</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(overallStats.totalFunding / 10000000).toFixed(1)}Cr</div>
            <p className="text-xs text-muted-foreground">Secured funding</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Publications</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overallStats.totalPublications}</div>
            <p className="text-xs text-muted-foreground">{overallStats.totalCitations} citations</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">H-Index</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overallStats.hIndex}</div>
            <p className="text-xs text-muted-foreground">Research impact</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="projects" className="space-y-4">
        <TabsList>
          <TabsTrigger value="projects">Research Projects</TabsTrigger>
          <TabsTrigger value="publications">Publications</TabsTrigger>
          <TabsTrigger value="collaborations">Collaborations</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-4">
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search projects..." 
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="on_hold">On Hold</SelectItem>
                <SelectItem value="proposal">Proposal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <CardTitle className="text-lg line-clamp-2">{project.title}</CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{project.domain}</Badge>
                        {getStatusBadge(project.status)}
                      </div>
                    </div>
                  </div>
                  <CardDescription className="line-clamp-3">{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Funding Agency</p>
                      <p className="font-medium">{project.fundingAgency}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Amount</p>
                      <p className="font-medium">₹{(project.fundingAmount / 1000000).toFixed(1)}Cr</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Duration</p>
                      <p className="font-medium">{project.startDate} - {project.endDate}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Team Size</p>
                      <p className="font-medium">{project.coInvestigators.length + 1 + project.studentsInvolved} members</p>
                    </div>
                  </div>

                  {project.status === 'active' && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <FileText className="h-4 w-4" />
                      <span>{project.publications} publications</span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Edit3 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="publications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Publications</CardTitle>
              <CardDescription>Your latest research outputs and their impact</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Journal/Venue</TableHead>
                    <TableHead>Year</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Citations</TableHead>
                    <TableHead>Impact Factor</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {publications.map((publication) => (
                    <TableRow key={publication.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium line-clamp-1">{publication.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {publication.authors.slice(0, 2).join(", ")}
                            {publication.authors.length > 2 && ` +${publication.authors.length - 2} more`}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{publication.journal}</p>
                          {publication.isOpenAccess && (
                            <Badge variant="outline" className="text-xs mt-1">Open Access</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{publication.year}</TableCell>
                      <TableCell>{getTypeBadge(publication.type)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span>{publication.citations}</span>
                        </div>
                      </TableCell>
                      <TableCell>{publication.impactFactor}</TableCell>
                      <TableCell>
                        <Badge variant={publication.status === 'published' ? 'default' : 'secondary'}>
                          {publication.status.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button size="sm" variant="ghost">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="collaborations" className="space-y-4">
          <div className="grid gap-4">
            {collaborations.map((collab) => (
              <Card key={collab.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{collab.projectTitle}</CardTitle>
                      <CardDescription>{collab.institution}, {collab.country}</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant={collab.type === 'international' ? 'default' : 
                                    collab.type === 'national' ? 'secondary' : 'outline'}>
                        {collab.type}
                      </Badge>
                      <Badge variant={collab.status === 'active' ? 'default' : 'secondary'}>
                        {collab.status}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Collaborator</p>
                      <p className="font-medium">{collab.collaborator}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Start Date</p>
                      <p className="font-medium">{collab.startDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Exchange Students</p>
                      <p className="font-medium">{collab.exchangeStudents} students</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Research Metrics Over Time</CardTitle>
                <CardDescription>Publications, citations, and funding trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={researchMetrics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="publications" stroke="#8884d8" strokeWidth={2} />
                    <Line type="monotone" dataKey="hIndex" stroke="#82ca9d" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Research Domain Distribution</CardTitle>
                <CardDescription>Projects and funding by research area</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={domainDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="domain" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="projects" fill="#8884d8" />
                    <Bar dataKey="funding" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Publication Impact</CardTitle>
                <CardDescription>Citation metrics and impact analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>High Impact (IF 10+)</span>
                    <span>25%</span>
                  </div>
                  <Progress value={25} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Medium Impact (IF 5-10)</span>
                    <span>45%</span>
                  </div>
                  <Progress value={45} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Standard Impact (IF 0-5)</span>
                    <span>30%</span>
                  </div>
                  <Progress value={30} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Collaboration Network</CardTitle>
                <CardDescription>International and industry partnerships</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">{overallStats.internationalCollabs}</div>
                  <p className="text-sm text-muted-foreground">International Partners</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{overallStats.industryPartners}</div>
                  <p className="text-sm text-muted-foreground">Industry Collaborations</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">15</div>
                  <p className="text-sm text-muted-foreground">Exchange Students</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Funding Success</CardTitle>
                <CardDescription>Grant applications and success rate</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">85%</div>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Government Grants</span>
                    <span>60%</span>
                  </div>
                  <Progress value={60} className="h-2" />
                  <div className="flex justify-between text-sm">
                    <span>Industry Funding</span>
                    <span>25%</span>
                  </div>
                  <Progress value={25} className="h-2" />
                  <div className="flex justify-between text-sm">
                    <span>International Grants</span>
                    <span>15%</span>
                  </div>
                  <Progress value={15} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
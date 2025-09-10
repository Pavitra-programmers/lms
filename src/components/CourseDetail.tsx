import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Progress } from "./ui/progress";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Checkbox } from "./ui/checkbox";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import {
  Play,
  FileText,
  MessageCircle,
  Download,
  Award,
  Clock,
  Users,
  ChevronLeft,
  BookOpen,
  CheckCircle,
  Circle,
  Send,
  ThumbsUp,
  Reply,
  Star,
  Calendar,
  BarChart3
} from "lucide-react";

interface CourseDetailProps {
  courseId: string;
  onBack: () => void;
  userRole: "student" | "instructor" | "admin";
}

export function CourseDetail({ courseId, onBack, userRole }: CourseDetailProps) {
  const [activeTab, setActiveTab] = useState("videos");
  const [newComment, setNewComment] = useState("");
  const [currentVideo, setCurrentVideo] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  // Mock course data
  const course = {
    id: courseId,
    title: "Advanced Machine Learning",
    description: "Deep dive into machine learning algorithms, neural networks, and practical applications in computer science.",
    instructor: "Dr. Priya Sharma",
    instructorAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b567?w=40&h=40&fit=crop&crop=face",
    progress: 65,
    totalStudents: 45,
    duration: "12 weeks",
    rating: 4.8,
    videos: [
      {
        id: 1,
        title: "Introduction to Deep Learning",
        duration: "45:32",
        youtubeId: "aircAruvnKk", // 3Blue1Brown - Neural Networks
        completed: true,
        description: "Overview of neural networks and their applications"
      },
      {
        id: 2,
        title: "Backpropagation Algorithm",
        duration: "38:15",
        youtubeId: "Ilg3gGewQ5U", // 3Blue1Brown - Backpropagation
        completed: true,
        description: "Understanding how neural networks learn"
      },
      {
        id: 3,
        title: "Convolutional Neural Networks",
        duration: "52:20",
        youtubeId: "FmpDIaiMIeA", // CNN explanation
        completed: false,
        description: "CNN architecture and image processing applications"
      },
      {
        id: 4,
        title: "Recurrent Neural Networks",
        duration: "41:18",
        youtubeId: "WCUNPb-5EYI", // RNN explanation
        completed: false,
        description: "Understanding sequence modeling with RNNs"
      }
    ]
  };

  const discussions = [
    {
      id: 1,
      author: "Rahul Kumar",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
      content: "Can someone explain the difference between batch gradient descent and stochastic gradient descent?",
      timestamp: "2 hours ago",
      likes: 5,
      replies: [
        {
          id: 11,
          author: "Dr. Priya Sharma",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b567?w=32&h=32&fit=crop&crop=face",
          content: "Great question! Batch gradient descent uses the entire dataset for each update, while SGD uses one sample at a time. This affects convergence speed and computational requirements.",
          timestamp: "1 hour ago",
          isInstructor: true
        }
      ]
    },
    {
      id: 2,
      author: "Priya Patel",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face",
      content: "The CNN assignment was challenging but really helpful in understanding feature maps. Looking forward to the next topic!",
      timestamp: "5 hours ago",
      likes: 8,
      replies: []
    }
  ];

  const notes = [
    {
      id: 1,
      title: "Week 1: Neural Network Fundamentals",
      content: "Key concepts:\n• Perceptrons and multi-layer networks\n• Activation functions (ReLU, Sigmoid, Tanh)\n• Forward propagation\n• Loss functions",
      lastModified: "2 days ago"
    },
    {
      id: 2,
      title: "Week 2: Backpropagation Deep Dive",
      content: "Important formulas and concepts:\n• Chain rule application\n• Gradient computation\n• Weight updates\n• Learning rate considerations",
      lastModified: "5 days ago"
    }
  ];

  const resources = [
    {
      id: 1,
      name: "Course Syllabus",
      type: "PDF",
      size: "2.1 MB",
      downloadUrl: "#"
    },
    {
      id: 2,
      name: "Neural Networks - Deep Learning Book (Chapter 1-3)",
      type: "PDF",
      size: "15.3 MB",
      downloadUrl: "#"
    },
    {
      id: 3,
      name: "Assignment 1 - Perceptron Implementation",
      type: "PDF",
      size: "0.8 MB",
      downloadUrl: "#"
    },
    {
      id: 4,
      name: "Dataset - MNIST Handwritten Digits",
      type: "ZIP",
      size: "50.2 MB",
      downloadUrl: "#"
    }
  ];

  const quizzes = [
    {
      id: 1,
      title: "Neural Network Basics Quiz",
      questions: 10,
      duration: 30,
      attempts: 2,
      maxAttempts: 3,
      score: 85,
      status: "completed"
    },
    {
      id: 2,
      title: "Backpropagation Understanding",
      questions: 15,
      duration: 45,
      attempts: 0,
      maxAttempts: 2,
      score: null,
      status: "available"
    },
    {
      id: 3,
      title: "CNN Architecture Quiz",
      questions: 12,
      duration: 35,
      attempts: 0,
      maxAttempts: 3,
      score: null,
      status: "locked"
    }
  ];

  const sampleQuiz = {
    title: "Neural Network Basics Quiz",
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "Which activation function is most commonly used in hidden layers of deep neural networks?",
        options: ["Sigmoid", "Tanh", "ReLU", "Linear"],
        correct: "ReLU"
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "What is the main advantage of using mini-batch gradient descent over batch gradient descent?",
        options: [
          "Faster convergence",
          "Better memory efficiency",
          "Noise helps escape local minima",
          "All of the above"
        ],
        correct: "All of the above"
      },
      {
        id: 3,
        type: "true-false",
        question: "Dropout is a regularization technique used to prevent overfitting.",
        options: ["True", "False"],
        correct: "True"
      }
    ]
  };

  const renderVideoPlayer = (videoId: string) => (
    <div className="aspect-video bg-black rounded-lg overflow-hidden">
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="Course Video"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );

  const handleSubmitComment = () => {
    if (newComment.trim()) {
      // Handle comment submission
      console.log("New comment:", newComment);
      setNewComment("");
    }
  };

  const handleQuizSubmit = () => {
    console.log("Quiz answers:", quizAnswers);
    // Handle quiz submission
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" onClick={onBack}>
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Courses
        </Button>
      </div>

      {/* Course Info Header */}
      <div className="prestigious-card rounded-xl p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary">CS 7641</Badge>
              <Badge className="bg-green-100 text-green-800">{course.duration}</Badge>
            </div>
            <h1 className="academic-title mb-2">{course.title}</h1>
            <p className="text-muted-foreground mb-4">{course.description}</p>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={course.instructorAvatar} />
                  <AvatarFallback>PS</AvatarFallback>
                </Avatar>
                <span>{course.instructor}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{course.totalStudents} students</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span>{course.rating}</span>
              </div>
            </div>
          </div>

          <div className="lg:w-80">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Course Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-2" />
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{course.videos.filter(v => v.completed).length}</div>
                  <div className="text-xs text-muted-foreground">Videos Completed</div>
                </div>
                <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">85%</div>
                  <div className="text-xs text-muted-foreground">Quiz Average</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="videos" className="flex items-center gap-2">
            <Play className="h-4 w-4" />
            Videos
          </TabsTrigger>
          <TabsTrigger value="notes" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Notes
          </TabsTrigger>
          <TabsTrigger value="discussion" className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            Discussion
          </TabsTrigger>
          <TabsTrigger value="resources" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Resources
          </TabsTrigger>
          <TabsTrigger value="quizzes" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Quizzes
          </TabsTrigger>
          <TabsTrigger value="certificate" className="flex items-center gap-2">
            <Award className="h-4 w-4" />
            Certificate
          </TabsTrigger>
        </TabsList>

        {/* Videos Tab */}
        <TabsContent value="videos" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  {renderVideoPlayer(course.videos[currentVideo]?.youtubeId || course.videos[0].youtubeId)}
                  <div className="mt-4">
                    <h3 className="font-medium mb-2">{course.videos[currentVideo]?.title || course.videos[0].title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {course.videos[currentVideo]?.description || course.videos[0].description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Course Content
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[400px]">
                    <div className="space-y-2">
                      {course.videos.map((video, index) => (
                        <div
                          key={video.id}
                          className={`p-3 rounded-lg cursor-pointer transition-colors ${
                            currentVideo === index
                              ? "bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
                              : "hover:bg-muted"
                          }`}
                          onClick={() => setCurrentVideo(index)}
                        >
                          <div className="flex items-start gap-3">
                            <div className="mt-1">
                              {video.completed ? (
                                <CheckCircle className="h-4 w-4 text-green-600" />
                              ) : (
                                <Circle className="h-4 w-4 text-muted-foreground" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">{video.title}</p>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                <Clock className="h-3 w-3" />
                                <span>{video.duration}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Notes Tab */}
        <TabsContent value="notes" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {notes.map((note) => (
              <Card key={note.id}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {note.title}
                    <Badge variant="outline">{note.lastModified}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="whitespace-pre-wrap text-sm text-muted-foreground font-mono">
                    {note.content}
                  </pre>
                </CardContent>
              </Card>
            ))}
            
            {userRole === "student" && (
              <Card className="border-dashed">
                <CardContent className="p-6 text-center">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-medium mb-2">Create New Note</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Add your personal notes for this course
                  </p>
                  <Button variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    New Note
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Discussion Tab */}
        <TabsContent value="discussion" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Course Discussion</CardTitle>
              <CardDescription>
                Ask questions, share insights, and collaborate with your peers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-6">
                <Textarea
                  placeholder="Share your thoughts or ask a question..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                />
                <div className="flex justify-end">
                  <Button onClick={handleSubmitComment}>
                    <Send className="h-4 w-4 mr-2" />
                    Post
                  </Button>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="space-y-6">
                {discussions.map((discussion) => (
                  <div key={discussion.id} className="space-y-4">
                    <div className="flex gap-4">
                      <Avatar>
                        <AvatarImage src={discussion.avatar} />
                        <AvatarFallback>{discussion.author[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-medium">{discussion.author}</span>
                          {discussion.isInstructor && (
                            <Badge variant="secondary" className="text-xs">Instructor</Badge>
                          )}
                          <span className="text-sm text-muted-foreground">{discussion.timestamp}</span>
                        </div>
                        <p className="text-sm mb-3">{discussion.content}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <button className="flex items-center gap-1 hover:text-foreground">
                            <ThumbsUp className="h-4 w-4" />
                            {discussion.likes}
                          </button>
                          <button className="flex items-center gap-1 hover:text-foreground">
                            <Reply className="h-4 w-4" />
                            Reply
                          </button>
                        </div>
                      </div>
                    </div>

                    {discussion.replies.map((reply) => (
                      <div key={reply.id} className="ml-12 flex gap-4">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={reply.avatar} />
                          <AvatarFallback>{reply.author[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium text-sm">{reply.author}</span>
                            {reply.isInstructor && (
                              <Badge variant="secondary" className="text-xs">Instructor</Badge>
                            )}
                            <span className="text-xs text-muted-foreground">{reply.timestamp}</span>
                          </div>
                          <p className="text-sm">{reply.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Resources Tab */}
        <TabsContent value="resources" className="space-y-6">
          <div className="grid gap-4">
            {resources.map((resource) => (
              <Card key={resource.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                        <FileText className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">{resource.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {resource.type} • {resource.size}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Quizzes Tab */}
        <TabsContent value="quizzes" className="space-y-6">
          <div className="grid gap-4">
            {quizzes.map((quiz) => (
              <Card key={quiz.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium mb-2">{quiz.title}</h4>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{quiz.questions} questions</span>
                        <span>{quiz.duration} minutes</span>
                        <span>
                          Attempts: {quiz.attempts}/{quiz.maxAttempts}
                        </span>
                        {quiz.score !== null && (
                          <Badge variant={quiz.score >= 80 ? "default" : "secondary"}>
                            Score: {quiz.score}%
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {quiz.status === "locked" ? (
                        <Button disabled variant="outline">
                          Locked
                        </Button>
                      ) : quiz.status === "completed" ? (
                        <div className="flex gap-2">
                          <Button variant="outline">
                            Review
                          </Button>
                          {quiz.attempts < quiz.maxAttempts && (
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button>
                                  Retake
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                                <DialogHeader>
                                  <DialogTitle>{sampleQuiz.title}</DialogTitle>
                                  <DialogDescription>
                                    Answer all questions and click submit when ready.
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-6">
                                  {sampleQuiz.questions.map((question, index) => (
                                    <div key={question.id} className="space-y-3">
                                      <h4 className="font-medium">
                                        {index + 1}. {question.question}
                                      </h4>
                                      {question.type === "multiple-choice" ? (
                                        <RadioGroup
                                          value={quizAnswers[question.id] || ""}
                                          onValueChange={(value) =>
                                            setQuizAnswers({
                                              ...quizAnswers,
                                              [question.id]: value,
                                            })
                                          }
                                        >
                                          {question.options.map((option) => (
                                            <div key={option} className="flex items-center space-x-2">
                                              <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                                              <Label htmlFor={`${question.id}-${option}`}>{option}</Label>
                                            </div>
                                          ))}
                                        </RadioGroup>
                                      ) : (
                                        <RadioGroup
                                          value={quizAnswers[question.id] || ""}
                                          onValueChange={(value) =>
                                            setQuizAnswers({
                                              ...quizAnswers,
                                              [question.id]: value,
                                            })
                                          }
                                        >
                                          {question.options.map((option) => (
                                            <div key={option} className="flex items-center space-x-2">
                                              <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                                              <Label htmlFor={`${question.id}-${option}`}>{option}</Label>
                                            </div>
                                          ))}
                                        </RadioGroup>
                                      )}
                                    </div>
                                  ))}
                                  <div className="flex justify-end pt-4">
                                    <Button onClick={handleQuizSubmit}>
                                      Submit Quiz
                                    </Button>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          )}
                        </div>
                      ) : (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button>
                              Start Quiz
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>{sampleQuiz.title}</DialogTitle>
                              <DialogDescription>
                                Answer all questions and click submit when ready.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-6">
                              {sampleQuiz.questions.map((question, index) => (
                                <div key={question.id} className="space-y-3">
                                  <h4 className="font-medium">
                                    {index + 1}. {question.question}
                                  </h4>
                                  {question.type === "multiple-choice" ? (
                                    <RadioGroup
                                      value={quizAnswers[question.id] || ""}
                                      onValueChange={(value) =>
                                        setQuizAnswers({
                                          ...quizAnswers,
                                          [question.id]: value,
                                        })
                                      }
                                    >
                                      {question.options.map((option) => (
                                        <div key={option} className="flex items-center space-x-2">
                                          <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                                          <Label htmlFor={`${question.id}-${option}`}>{option}</Label>
                                        </div>
                                      ))}
                                    </RadioGroup>
                                  ) : (
                                    <RadioGroup
                                      value={quizAnswers[question.id] || ""}
                                      onValueChange={(value) =>
                                        setQuizAnswers({
                                          ...quizAnswers,
                                          [question.id]: value,
                                        })
                                      }
                                    >
                                      {question.options.map((option) => (
                                        <div key={option} className="flex items-center space-x-2">
                                          <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                                          <Label htmlFor={`${question.id}-${option}`}>{option}</Label>
                                        </div>
                                      ))}
                                    </RadioGroup>
                                  )}
                                </div>
                              ))}
                              <div className="flex justify-end pt-4">
                                <Button onClick={handleQuizSubmit}>
                                  Submit Quiz
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Certificate Tab */}
        <TabsContent value="certificate" className="space-y-6">
          <Card>
            <CardContent className="p-8 text-center">
              <div className="max-w-md mx-auto">
                <div className="p-4 bg-gradient-to-br from-yellow-100 to-yellow-200 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                  <Award className="h-12 w-12 text-yellow-600" />
                </div>
                
                {course.progress >= 100 ? (
                  <>
                    <h3 className="academic-title mb-4">Congratulations!</h3>
                    <p className="text-muted-foreground mb-6">
                      You have successfully completed the course and earned your certificate.
                    </p>
                    <div className="space-y-3">
                      <Button className="w-full iisc-gradient-secondary">
                        <Download className="h-4 w-4 mr-2" />
                        Download Certificate
                      </Button>
                      <Button variant="outline" className="w-full">
                        View Certificate
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="academic-title mb-4">Certificate Progress</h3>
                    <p className="text-muted-foreground mb-6">
                      Complete the course to earn your certificate from IISc Bangalore.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Progress</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-3" />
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {100 - course.progress}% remaining to unlock certificate
                      </div>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
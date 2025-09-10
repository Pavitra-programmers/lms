import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "./components/ui/sidebar";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "./components/ui/avatar";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import { AuthLogin } from "./components/AuthLogin";
import { Dashboard } from "./components/Dashboard";
import { Courses } from "./components/Courses";
import { Assignments } from "./components/Assignments";
import { Grades } from "./components/Grades";
import { Profile } from "./components/Profile";
import { TeachingTracker } from "./components/TeachingTracker";
import { AdminDashboard } from "./components/AdminDashboard";
import { Research } from "./components/Research";
import {
  Home,
  BookOpen,
  FileText,
  BarChart3,
  User,
  Settings,
  LogOut,
  GraduationCap,
  Moon,
  Sun,
  Clock,
  Users,
  Beaker,
} from "lucide-react";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [activeView, setActiveView] = useState("dashboard");
  const [userRole, setUserRole] = useState<
    "student" | "instructor" | "admin"
  >("student");
  const [darkMode, setDarkMode] = useState(false);

  const getNavigationItems = () => {
    const baseItems = [
      { id: "dashboard", label: "Dashboard", icon: Home },
      { id: "courses", label: "Courses", icon: BookOpen },
      {
        id: "assignments",
        label: "Assignments",
        icon: FileText,
      },
      { id: "grades", label: "Grades", icon: BarChart3 },
    ];

    if (userRole === "instructor") {
      baseItems.push(
        {
          id: "teaching",
          label: "Teaching Analytics",
          icon: Clock,
        },
        { id: "research", label: "Research", icon: Beaker },
      );
    }

    if (userRole === "admin") {
      baseItems.push(
        { id: "admin", label: "Admin Panel", icon: Users },
        {
          id: "teaching",
          label: "Faculty Analytics",
          icon: Clock,
        },
      );
    }

    baseItems.push({
      id: "profile",
      label: "Profile",
      icon: User,
    });
    return baseItems;
  };

  const renderContent = () => {
    switch (activeView) {
      case "dashboard":
        return <Dashboard userRole={userRole} />;
      case "courses":
        return <Courses userRole={userRole} />;
      case "assignments":
        return <Assignments userRole={userRole} />;
      case "grades":
        return <Grades userRole={userRole} />;
      case "teaching":
        return <TeachingTracker userRole={userRole} />;
      case "admin":
        return <AdminDashboard userRole={userRole} />;
      case "research":
        return <Research userRole={userRole} />;
      case "profile":
        return <Profile userRole={userRole} />;
      default:
        return <Dashboard userRole={userRole} />;
    }
  };

  const handleLogin = (role: "student" | "instructor" | "admin", userData: any) => {
    setIsAuthenticated(true);
    setUserRole(role);
    setUserData(userData);
    setActiveView("dashboard");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserData(null);
    setUserRole("student");
    setActiveView("dashboard");
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  // Show login screen if not authenticated
  if (!isAuthenticated) {
    return <AuthLogin onLogin={handleLogin} />;
  }

  return (
    <div className={`size-full ${darkMode ? "dark" : ""}`}>
      <SidebarProvider>
        <div className="flex size-full">
          <Sidebar className="border-r">
            <SidebarHeader className="border-b p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-700 rounded-lg">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-lg">
                    IISc Portal
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    Indian Institute of Science
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Bangalore
                  </p>
                </div>
              </div>
            </SidebarHeader>

            <SidebarContent className="p-4">
              {/* User Info */}
              <div className="mb-6">
                <label className="text-xs font-medium text-muted-foreground mb-2 block">
                  ROLE
                </label>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium capitalize">{userRole}</span>
                    <Badge variant="outline" className="text-xs">
                      {userData?.id || 'ID'}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {userData?.department || 'Department'}
                  </div>
                </div>
              </div>

              {/* Navigation Menu */}
              <SidebarMenu>
                <div className="mb-2">
                  <p className="text-xs font-medium text-muted-foreground mb-2 px-2">
                    NAVIGATION
                  </p>
                </div>
                {getNavigationItems().map((item) => (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      onClick={() => setActiveView(item.id)}
                      isActive={activeView === item.id}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>

              {/* Quick Stats */}
              <div className="mt-8">
                <p className="text-xs font-medium text-muted-foreground mb-3 px-2">
                  QUICK STATS
                </p>
                <div className="space-y-2">
                  {userRole === "student" ? (
                    <>
                      <div className="flex justify-between items-center p-2 text-sm">
                        <span className="text-muted-foreground">
                          CGPA
                        </span>
                        <Badge variant="secondary">8.75</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 text-sm">
                        <span className="text-muted-foreground">
                          Credits
                        </span>
                        <Badge variant="outline">24</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 text-sm">
                        <span className="text-muted-foreground">
                          Due Soon
                        </span>
                        <Badge variant="destructive">3</Badge>
                      </div>
                    </>
                  ) : userRole === "instructor" ? (
                    <>
                      <div className="flex justify-between items-center p-2 text-sm">
                        <span className="text-muted-foreground">
                          Students
                        </span>
                        <Badge variant="secondary">156</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 text-sm">
                        <span className="text-muted-foreground">
                          Teaching Hrs
                        </span>
                        <Badge variant="outline">
                          12h/week
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 text-sm">
                        <span className="text-muted-foreground">
                          Research
                        </span>
                        <Badge className="bg-purple-100 text-purple-800">
                          3 Projects
                        </Badge>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between items-center p-2 text-sm">
                        <span className="text-muted-foreground">
                          Faculty
                        </span>
                        <Badge variant="secondary">89</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 text-sm">
                        <span className="text-muted-foreground">
                          Students
                        </span>
                        <Badge variant="outline">2,847</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 text-sm">
                        <span className="text-muted-foreground">
                          Departments
                        </span>
                        <Badge className="bg-green-100 text-green-800">
                          12
                        </Badge>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </SidebarContent>

            <SidebarFooter className="border-t p-4">
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={userData?.avatar} />
                  <AvatarFallback>{userData?.name?.split(' ').map((n: string) => n[0]).join('') || 'U'}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {userData?.name || 'User'}
                  </p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {userRole}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleDarkMode}
                  className="flex-1"
                >
                  {darkMode ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1"
                >
                  <Settings className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </SidebarFooter>
          </Sidebar>

          <main className="flex-1 flex flex-col">
            <header className="border-b p-4 flex items-center gap-4">
              <SidebarTrigger />
              <div className="flex-1">
                <h2 className="font-semibold capitalize">
                  {activeView === "dashboard"
                    ? "Dashboard"
                    : getNavigationItems().find(
                        (item) => item.id === activeView,
                      )?.label}
                </h2>
              </div>
            </header>

            <div className="flex-1 p-6 overflow-auto">
              {renderContent()}
            </div>
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  LayoutDashboard, 
  CalendarCheck, 
  FileText, 
  Briefcase, 
  LogOut,
  Menu,
  Bell,
  Search,
  ChevronRight,
  TrendingUp,
  UserCheck,
  ClipboardList,
  Award,
  Target,
  PlayCircle,
  Zap,
  Settings,
  Monitor,
  Database
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { cn } from "../lib/utils";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { useState } from "react";

interface NavLink {
  icon: React.ComponentType<any>;
  label: string;
  href: string;
  children?: NavLink[];
}

export default function Layout({ children, role = "admin" }: { children: React.ReactNode, role?: "admin" | "student" | "trainer" | "placement" }) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const adminLinks: NavLink[] = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Users, label: "Student Information Portal", href: "/student-portal" },
    { icon: Users, label: "Students", href: "/students" },
    { icon: BookOpen, label: "Batches", href: "/batches" },
    { icon: Monitor, label: "NAPS 12th Result", href: "/naps-it-results" },
    { icon: Database, label: "Student Results", href: "/student-results" },
    { icon: CalendarCheck, label: "Attendance", href: "/attendance" },
    { icon: FileText, label: "Exams & Marks", href: "/exams" },
    { icon: TrendingUp, label: "Performance", href: "/performance" },
    { icon: ClipboardList, label: "Academic Planning", href: "/academic-planning", children: [
      { icon: Target, label: "Training", href: "/training", children: [
        { icon: PlayCircle, label: "Induction", href: "/training/induction" },
        { icon: Zap, label: "FST", href: "/training/fst" },
        { icon: Settings, label: "MOR", href: "/training/mor" },
      ]},
    ]},
    { icon: Award, label: "Result", href: "/results" },
    { icon: Briefcase, label: "Placements", href: "/placements" },
    { icon: GraduationCap, label: "Certificates", href: "/certificates" },
    { icon: CalendarCheck, label: "Re-exam Schedule", href: "/reexam-schedule" },
  ];

  const studentLinks: NavLink[] = [
    { icon: LayoutDashboard, label: "My Dashboard", href: "/student/dashboard" },
    { icon: CalendarCheck, label: "My Attendance", href: "/student/attendance" },
    { icon: BookOpen, label: "My Subjects", href: "/student/subjects" },
    { icon: FileText, label: "Exams & Results", href: "/student/results" },
    { icon: Briefcase, label: "Placements", href: "/student/placements" },
    { icon: GraduationCap, label: "Certificates", href: "/student/certificates" },
  ];

  const links = role === "student" ? studentLinks : adminLinks;

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      <div className="p-6 flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
          <GraduationCap className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="font-heading font-bold text-lg leading-tight">Tech Institute</h1>
          <p className="text-xs text-sidebar-foreground/70">Academic ERP</p>
        </div>
      </div>

      <div className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {links.map((link) => {
          const isActive = location === link.href;
          const hasChildren = link.children && link.children.length > 0;
          
          if (hasChildren) {
            return (
              <div key={link.href} className="space-y-1">
                <div 
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 group",
                    isActive 
                      ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md" 
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <link.icon className={cn("h-4 w-4", isActive ? "text-sidebar-primary-foreground" : "text-sidebar-foreground/60 group-hover:text-sidebar-accent-foreground")} />
                  {link.label}
                  {isActive && <ChevronRight className="ml-auto h-4 w-4 opacity-50" />}
                </div>
                <div className="ml-4 space-y-1">
                  {link.children?.map((child) => {
                    const isChildActive = location === child.href;
                    const hasGrandChildren = child.children && child.children.length > 0;
                    
                    if (hasGrandChildren) {
                      return (
                        <div key={child.href} className="space-y-1">
                          <div 
                            className={cn(
                              "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 group",
                              isChildActive 
                                ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                                : "text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                            )}
                          >
                            <child.icon className={cn("h-4 w-4", isChildActive ? "text-sidebar-accent-foreground" : "text-sidebar-foreground/50 group-hover:text-sidebar-accent-foreground")} />
                            {child.label}
                            {isChildActive && <ChevronRight className="ml-auto h-4 w-4 opacity-50" />}
                          </div>
                          <div className="ml-4 space-y-1">
                            {child.children?.map((grandChild) => {
                              const isGrandChildActive = location === grandChild.href;
                              return (
                                <Link key={grandChild.href} href={grandChild.href}>
                                  <a 
                                    className={cn(
                                      "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 group",
                                      isGrandChildActive 
                                        ? "bg-sidebar-accent/70 text-sidebar-accent-foreground" 
                                        : "text-sidebar-foreground/50 hover:bg-sidebar-accent/30 hover:text-sidebar-accent-foreground"
                                    )}
                                  >
                                    <grandChild.icon className={cn("h-4 w-4", isGrandChildActive ? "text-sidebar-accent-foreground" : "text-sidebar-foreground/40 group-hover:text-sidebar-accent-foreground")} />
                                    {grandChild.label}
                                    {isGrandChildActive && <ChevronRight className="ml-auto h-4 w-4 opacity-50" />}
                                  </a>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      );
                    }
                    
                    return (
                      <Link key={child.href} href={child.href}>
                        <a 
                          className={cn(
                            "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 group",
                            isChildActive 
                              ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                              : "text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                          )}
                        >
                          <child.icon className={cn("h-4 w-4", isChildActive ? "text-sidebar-accent-foreground" : "text-sidebar-foreground/50 group-hover:text-sidebar-accent-foreground")} />
                          {child.label}
                          {isChildActive && <ChevronRight className="ml-auto h-4 w-4 opacity-50" />}
                        </a>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          }
          
          return (
            <Link key={link.href} href={link.href}>
              <a 
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 group",
                  isActive 
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md" 
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <link.icon className={cn("h-4 w-4", isActive ? "text-sidebar-primary-foreground" : "text-sidebar-foreground/60 group-hover:text-sidebar-accent-foreground")} />
                {link.label}
                {isActive && <ChevronRight className="ml-auto h-4 w-4 opacity-50" />}
              </a>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-sidebar-border mt-auto">
        <Button 
          variant="ghost" 
          className="w-full gap-2 text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground justify-start"
          onClick={() => {
            localStorage.removeItem('userRole');
            localStorage.removeItem('currentUser');
            window.location.href = '/';
          }}
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 border-r fixed inset-y-0 z-50">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetContent side="left" className="p-0 w-64 border-r-0">
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <header className="h-16 border-b bg-card/80 backdrop-blur-sm sticky top-0 z-40 px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMobileOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>
            <div className="hidden md:flex relative max-w-md w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-secondary/50 border-none rounded-md pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <Bell className="h-5 w-5 text-muted-foreground" />
                  <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive border border-card"></span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="text-destructive"
                  onClick={() => {
                    localStorage.removeItem('userRole');
                    localStorage.removeItem('currentUser');
                    window.location.href = '/';
                  }}
                >
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <div className="flex-1 p-6 md:p-8 bg-muted/20">
          {children}
        </div>
      </main>
    </div>
  );
}

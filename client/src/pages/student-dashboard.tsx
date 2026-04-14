import Layout from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  Calendar, 
  BookOpen, 
  Trophy, 
  Download, 
  AlertCircle,
  CheckCircle2,
  Clock,
  Briefcase
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function StudentDashboard() {
  return (
    <Layout role="student">
      <div className="space-y-6 animate-in fade-in duration-500">
        
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <Card className="flex-1 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-none">
            <CardContent className="p-6 flex items-center gap-4">
              <Avatar className="h-20 w-20 border-4 border-white/20">
                <AvatarFallback className="bg-white/10 text-white text-xl">AP</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold font-heading">Welcome back, Aarav!</h1>
                <p className="opacity-90">Mechatronics • Sem 3 • Batch 2025-A</p>
                <div className="mt-2 flex gap-2">
                  <Badge variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-none">
                    Student ID: S1001
                  </Badge>
                  <Badge variant="secondary" className="bg-emerald-500/80 text-white border-none">
                    Eligible for Exam
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="w-full md:w-80">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Overall Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-bold">92%</span>
                <span className="text-sm text-emerald-600 mb-1">Excellent</span>
              </div>
              <Progress value={92} className="h-2" />
              <p className="text-xs text-muted-foreground mt-2">You are well above the 75% requirement.</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="academics">Academics</TabsTrigger>
            <TabsTrigger value="placements">Placements</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Upcoming Exams */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" /> Upcoming Events
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { title: "Sem 3 Mid-Term", date: "Mar 15, 2026", type: "Exam" },
                    { title: "OJT Report Submission", date: "Mar 20, 2026", type: "Submission" },
                    { title: "Guest Lecture: Robotics", date: "Mar 25, 2026", type: "Event" },
                  ].map((event, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div>
                        <p className="font-medium text-sm">{event.title}</p>
                        <p className="text-xs text-muted-foreground">{event.date}</p>
                      </div>
                      <Badge variant="outline" className="text-[10px]">{event.type}</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Performance */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-500" /> Recent Results
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { subject: "Industrial Automation", score: "88/100", grade: "A" },
                    { subject: "CAD Design", score: "92/100", grade: "A+" },
                    { subject: "Applied Mechanics", score: "76/100", grade: "B+" },
                  ].map((res, i) => (
                    <div key={i} className="flex items-center justify-between border-b last:border-0 pb-3 last:pb-0">
                      <div>
                        <p className="font-medium text-sm">{res.subject}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm">{res.score}</p>
                        <p className="text-xs text-muted-foreground">Grade: {res.grade}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" size="sm" className="w-full text-xs">View All Results</Button>
                </CardFooter>
              </Card>

              {/* Status & Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-blue-500" /> Status & Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-3 items-start">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Exam Eligibility Confirmed</p>
                      <p className="text-xs text-muted-foreground">Your attendance and internal marks meet the criteria.</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Clock className="h-5 w-5 text-amber-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Fees Due: Sem 4</p>
                      <p className="text-xs text-muted-foreground">Please clear your dues before Apr 10, 2026.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="academics">
            <Card>
              <CardHeader>
                <CardTitle>Current Semester Subjects</CardTitle>
                <CardDescription>Semester 3 • Mechatronics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {["Industrial Automation", "CAD/CAM", "Fluid Mechanics", "Thermodynamics", "Applied Mathematics III", "OJT - Phase 1"].map((sub) => (
                    <div key={sub} className="p-4 border rounded-lg flex items-center gap-3">
                      <div className="h-10 w-10 bg-primary/10 rounded flex items-center justify-center text-primary">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <span className="font-medium">{sub}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="placements">
             <Card className="text-center py-8">
               <CardContent>
                 <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                 <h3 className="text-lg font-medium">Placement Drive 2026</h3>
                 <p className="text-muted-foreground max-w-sm mx-auto mt-2">
                   Placement activities for your batch will begin in Semester 5. 
                   Keep your profile updated and maintain good attendance.
                 </p>
                 <Button className="mt-6" variant="outline">Update Resume</Button>
               </CardContent>
             </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

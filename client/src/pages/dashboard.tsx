import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, BookOpen, GraduationCap, TrendingUp, Calendar, AlertCircle, ArrowUpRight, Target, Award, FileText, Settings } from "lucide-react";
import Layout from "@/components/layout";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

// FST Attendance Data for Engine Shop and Paint Shop
const attendanceData = [
  { name: 'Engine Shop', present: 287, absent: 13 },
  { name: 'Paint Shop', present: 45, absent: 5 },
  { name: 'Mon', present: 45, absent: 5 },
  { name: 'Tue', present: 48, absent: 2 },
  { name: 'Wed', present: 42, absent: 8 },
  { name: 'Thu', present: 47, absent: 3 },
  { name: 'Fri', present: 44, absent: 6 },
  { name: 'Sat', present: 49, absent: 1 },
];

const performanceData = [
  { name: 'Engine Shop', score: 92 },
  { name: 'Paint Shop', score: 88 },
  { name: 'NAPS Trainees', score: 85 },
  { name: 'JTA Trainees', score: 78 },
];

export default function Dashboard() {
  const [, setLocation] = useLocation();

  const goToWithAction = (path: string, actionFlag?: string) => {
    if (actionFlag) localStorage.setItem('openDialog', actionFlag);
    setLocation(path);
  };

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground font-heading">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Overview of academic performance and institute metrics.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="hidden sm:flex">
              <Calendar className="mr-2 h-4 w-4" />
              Feb 2026
            </Button>
            <Button>
              <ArrowUpRight className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard 
            title="Total FST Trainees" 
            value="332" 
            change="+12% from last month" 
            icon={Users} 
            trend="up"
          />
          <StatsCard 
            title="FST Attendance Rate" 
            value="95.6%" 
            change="+2% from last week" 
            icon={Users} 
            trend="up"
          />
          <StatsCard 
            title="Active FST Programs" 
            value="2" 
            change="Engine Shop & Paint Shop" 
            icon={BookOpen} 
            trend="neutral"
          />
          <StatsCard 
            title="FST Completion Rate" 
            value="87%" 
            change="+5% vs last year" 
            icon={GraduationCap} 
            trend="up"
          />
        </div>

        {/* Quick Actions */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button className="w-full justify-start" variant="outline" onClick={() => goToWithAction('/students', 'addStudent')}>
              <Users className="mr-2 h-4 w-4" /> Add Student
            </Button>
            <Button className="w-full justify-start" variant="outline" onClick={() => goToWithAction('/batches', 'createBatch')}>
              <BookOpen className="mr-2 h-4 w-4" /> Create Batch
            </Button>
            <Button className="w-full justify-start" variant="outline" onClick={() => goToWithAction('/attendance')}>
              <Calendar className="mr-2 h-4 w-4" /> Mark Attendance
            </Button>
            <Button className="w-full justify-start" variant="outline" onClick={() => goToWithAction('/exams')}>
              <TrendingUp className="mr-2 h-4 w-4" /> Upload Marks
            </Button>
          </CardContent>
        </Card>

        {/* Academic Planning */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Academic Planning</CardTitle>
            <CardDescription>Manage training and academic programs</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button className="w-full justify-start" variant="outline" onClick={() => goToWithAction('/training')}>
              <Target className="mr-2 h-4 w-4" /> Training
            </Button>
            <Button className="w-full justify-start" variant="outline" onClick={() => goToWithAction('/certification')}>
              <Award className="mr-2 h-4 w-4" /> Certification
            </Button>
            <Button className="w-full justify-start" variant="outline" onClick={() => goToWithAction('/curriculum')}>
              <FileText className="mr-2 h-4 w-4" /> Curriculum
            </Button>
            <Button className="w-full justify-start" variant="outline" onClick={() => goToWithAction('/academic-settings')}>
              <Settings className="mr-2 h-4 w-4" /> Academic Settings
            </Button>
          </CardContent>
        </Card>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>FST Attendance Overview</CardTitle>
              <CardDescription>Attendance for Engine Shop and Paint Shop training programs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      stroke="hsl(var(--muted-foreground))" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(value) => `${value}`} 
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                      itemStyle={{ color: 'hsl(var(--foreground))' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="present" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={3} 
                      dot={{ r: 4, fill: "hsl(var(--primary))" }} 
                      activeDot={{ r: 6 }} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>FST Performance by Category</CardTitle>
              <CardDescription>Performance scores for different FST training categories</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={performanceData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      stroke="hsl(var(--muted-foreground))" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      width={60}
                    />
                    <Tooltip 
                      cursor={{fill: 'transparent'}}
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                    />
                    <Bar 
                      dataKey="score" 
                      fill="hsl(var(--primary))" 
                      radius={[0, 4, 4, 0]} 
                      barSize={32}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Alerts */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                  { title: "Attendance below 75%", desc: "5 students in Batch A are at risk.", time: "2h ago", type: "destructive" },
                  { title: "New Batch Created", desc: "Mechatronics 2026 Batch has been initialized.", time: "5h ago", type: "default" },
                  { title: "Exam Results Pending", desc: "Semester 3 results need approval.", time: "1d ago", type: "warning" }
                ].map((alert, i) => (
                  <div key={i} className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className={`mt-1 h-2 w-2 rounded-full ${alert.type === 'destructive' ? 'bg-destructive' : alert.type === 'warning' ? 'bg-orange-500' : 'bg-primary'}`} />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">{alert.title}</p>
                      <p className="text-xs text-muted-foreground">{alert.desc}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{alert.time}</span>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

      </div>
    </Layout>
  );
}

function StatsCard({ title, value, change, icon: Icon, trend }: { title: string, value: string, change: string, icon: any, trend: "up" | "down" | "neutral" }) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between space-y-0 pb-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-2xl font-bold">{value}</div>
          <p className={`text-xs ${trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-destructive' : 'text-muted-foreground'}`}>
            {change}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

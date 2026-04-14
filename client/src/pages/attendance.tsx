import { useState, useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, X, Clock, AlertTriangle, Save, Upload, Filter, LogOut } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// Types
interface Student {
  id: string;
  name: string;
  status: "Present" | "Absent" | "Late";
}

interface AttendanceSession {
  id: string;
  batch: string;
  sessionType: string;
  date: string;
  students: Student[];
}

interface AttendanceStats {
  studentId: string;
  studentName: string;
  totalSessions: number;
  presentSessions: number;
  percentage: number;
}

// Mock Data
const defaultStudents: Student[] = [
  { id: "S1001", name: "Aarav Patel", status: "Present" },
  { id: "S1002", name: "Diya Sharma", status: "Present" },
  { id: "S1003", name: "Rohan Gupta", status: "Absent" },
  { id: "S1004", name: "Ishaan Kumar", status: "Present" },
  { id: "S1005", name: "Ananya Singh", status: "Late" },
  { id: "S1006", name: "Vihaan Reddy", status: "Present" },
];

// LocalStorage helpers
const STORAGE_KEYS = {
  ATTENDANCE_SESSIONS: 'attendance_sessions',
  ATTENDANCE_STATS: 'attendance_stats'
};

const loadFromStorage = <T,>(key: string, defaultValue: T): T => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const saveToStorage = <T,>(key: string, data: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
};

export default function AttendancePage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [batch, setBatch] = useState("b1");
  const [sessionType, setSessionType] = useState("theory");
  const [attendance, setAttendance] = useState<Student[]>(defaultStudents);
  const [attendanceSessions, setAttendanceSessions] = useState<AttendanceSession[]>(() =>
    loadFromStorage(STORAGE_KEYS.ATTENDANCE_SESSIONS, [])
  );
  const [attendanceStats, setAttendanceStats] = useState<AttendanceStats[]>(() =>
    loadFromStorage(STORAGE_KEYS.ATTENDANCE_STATS, [])
  );
  const [filterPercentage, setFilterPercentage] = useState(75);
  const [showFilterDialog, setShowFilterDialog] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { toast } = useToast();

  // Save to localStorage whenever data changes
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ATTENDANCE_SESSIONS, attendanceSessions);
  }, [attendanceSessions]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ATTENDANCE_STATS, attendanceStats);
  }, [attendanceStats]);

  // Load attendance for current session
  useEffect(() => {
    loadSessionAttendance();
  }, [batch, sessionType, date]);

  const loadSessionAttendance = () => {
    const dateStr = date?.toISOString().slice(0, 10) || '';
    const batchName = batch === "b1" ? "Mechatronics 2025-A" : "Automobile 2025-A";
    const sessionTypeName = sessionType === "theory" ? "Classroom Theory" : "On-Job Training (OJT)";
    
    const session = attendanceSessions.find(
      s => s.batch === batchName && 
           s.sessionType === sessionTypeName && 
           s.date === dateStr
    );
    
    if (session) {
      setAttendance(session.students);
    } else {
      setAttendance(defaultStudents.map(s => ({ ...s })));
    }
  };

  const toggleStatus = (id: string) => {
    setAttendance(attendance.map(s => {
      if (s.id === id) {
        const nextStatus = s.status === "Present" ? "Absent" : s.status === "Absent" ? "Late" : "Present";
        return { ...s, status: nextStatus };
      }
      return s;
    }));
  };

  const handleSaveAttendance = () => {
    const dateStr = date?.toISOString().slice(0, 10) || '';
    const batchName = batch === "b1" ? "Mechatronics 2025-A" : "Automobile 2025-A";
    const sessionTypeName = sessionType === "theory" ? "Classroom Theory" : "On-Job Training (OJT)";
    
    const sessionId = `${batchName}-${sessionTypeName}-${dateStr}`;
    
    const newSession: AttendanceSession = {
      id: sessionId,
      batch: batchName,
      sessionType: sessionTypeName,
      date: dateStr,
      students: attendance
    };

    setAttendanceSessions(prev => {
      const filtered = prev.filter(s => !(s.batch === batchName && s.sessionType === sessionTypeName && s.date === dateStr));
      return [...filtered, newSession];
    });

    updateAttendanceStats();
    
    toast({ 
      title: 'Attendance Saved', 
      description: `Attendance for ${batchName} - ${sessionTypeName} on ${dateStr} has been saved.` 
    });
  };

  const updateAttendanceStats = () => {
    const stats: { [key: string]: AttendanceStats } = {};
    
    attendanceSessions.forEach(session => {
      session.students.forEach(student => {
        if (!stats[student.id]) {
          stats[student.id] = {
            studentId: student.id,
            studentName: student.name,
            totalSessions: 0,
            presentSessions: 0,
            percentage: 0
          };
        }
        stats[student.id].totalSessions++;
        if (student.status === "Present") {
          stats[student.id].presentSessions++;
        }
      });
    });

    const statsArray = Object.values(stats).map(stat => ({
      ...stat,
      percentage: stat.totalSessions > 0 ? Math.round((stat.presentSessions / stat.totalSessions) * 100) : 0
    }));

    setAttendanceStats(statsArray);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      try {
        const lines = text.split('\n').filter(line => line.trim());
        const headers = lines[0].split(',').map(h => h.trim());
        
        const importedStudents: Student[] = lines.slice(1).map((line, idx) => {
          const values = line.split(',').map(v => v.trim());
          const student: Student = {
            id: values[0] || `S${1000 + idx + 1}`,
            name: values[1] || `Student ${idx + 1}`,
            status: (values[2] as "Present" | "Absent" | "Late") || "Present"
          };
          return student;
        });

        setAttendance(importedStudents);
        toast({ 
          title: 'Import Successful', 
          description: `${importedStudents.length} attendance records imported.` 
        });
      } catch (err) {
        toast({ 
          title: 'Import Error', 
          description: 'Failed to parse CSV file.' 
        });
      }
    };
    reader.readAsText(file);
    e.currentTarget.value = '';
  };

  const getFilteredStudents = () => {
    return attendanceStats.filter(stat => stat.percentage < filterPercentage);
  };

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('currentUser');
    window.location.href = '/';
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Attendance Management</h1>
            <p className="text-muted-foreground">Mark daily attendance and track student presence.</p>
          </div>
          <div className="flex gap-2">
            <input 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              type="file" 
              accept=".csv,text/csv" 
              style={{ display: 'none' }} 
            />
            <Button variant="outline" className="gap-2" onClick={handleImportClick}>
              <Upload className="h-4 w-4" /> Import CSV
            </Button>
            <Button className="gap-2 shadow-lg shadow-primary/20" onClick={handleSaveAttendance}>
              <Save className="h-4 w-4" /> Save Attendance
            </Button>
            <Button variant="outline" className="gap-2" onClick={handleLogout}>
              <LogOut className="h-4 w-4" /> Logout
            </Button>
          </div>
        </div>

        <Tabs defaultValue="mark" className="space-y-4">
          <TabsList>
            <TabsTrigger value="mark">Mark Attendance</TabsTrigger>
            <TabsTrigger value="reports">Attendance Reports</TabsTrigger>
          </TabsList>
          
          <TabsContent value="mark" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left Panel: Controls */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Select Session</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Batch</label>
                      <Select value={batch} onValueChange={setBatch}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Batch" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="b1">Mechatronics 2025-A</SelectItem>
                          <SelectItem value="b2">Automobile 2025-A</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Session Type</label>
                      <Select value={sessionType} onValueChange={setSessionType}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="theory">Classroom Theory</SelectItem>
                          <SelectItem value="ojt">On-Job Training (OJT)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Date</label>
                      <div className="border rounded-md p-2 flex justify-center">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          className="rounded-md"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <AlertTriangle className="h-5 w-5 text-primary" />
                    </div>
                    <div className="text-sm">
                      <p className="font-medium text-primary-foreground">Attendance Policy</p>
                      <p className="text-muted-foreground">Students with &lt;75% attendance are not eligible for exams.</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Panel: Student List */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Mark Attendance</CardTitle>
                  <CardDescription>
                    {date?.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead>ID</TableHead>
                        <TableHead>Current Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {attendance.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                              {student.name}
                            </div>
                          </TableCell>
                          <TableCell className="font-mono text-xs">{student.id}</TableCell>
                          <TableCell>
                            <Badge 
                              variant="outline" 
                              className={`cursor-pointer hover:opacity-80 transition-opacity
                                ${student.status === 'Present' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : ''}
                                ${student.status === 'Absent' ? 'bg-red-50 text-red-700 border-red-200' : ''}
                                ${student.status === 'Late' ? 'bg-amber-50 text-amber-700 border-amber-200' : ''}
                              `}
                              onClick={() => toggleStatus(student.id)}
                            >
                              {student.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button 
                                size="sm" 
                                variant={student.status === 'Present' ? 'default' : 'outline'}
                                className={student.status === 'Present' ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
                                onClick={() => {
                                  setAttendance(attendance.map(s => s.id === student.id ? { ...s, status: "Present" } : s));
                                }}
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button 
                                size="sm" 
                                variant={student.status === 'Absent' ? 'destructive' : 'outline'}
                                onClick={() => {
                                  setAttendance(attendance.map(s => s.id === student.id ? { ...s, status: "Absent" } : s));
                                }}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                              <Button 
                                size="sm" 
                                variant={student.status === 'Late' ? 'secondary' : 'outline'}
                                className={student.status === 'Late' ? 'bg-amber-500 hover:bg-amber-600 text-white' : ''}
                                onClick={() => {
                                  setAttendance(attendance.map(s => s.id === student.id ? { ...s, status: "Late" } : s));
                                }}
                              >
                                <Clock className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Attendance Reports</CardTitle>
                    <CardDescription>Filter students by attendance percentage.</CardDescription>
                  </div>
                  <Dialog open={showFilterDialog} onOpenChange={setShowFilterDialog}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="gap-2">
                        <Filter className="h-4 w-4" /> Filter
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Filter by Attendance Percentage</DialogTitle>
                        <DialogDescription>
                          Show students with attendance below the specified percentage.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label>Below Percentage (%)</Label>
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            value={filterPercentage}
                            onChange={(e) => setFilterPercentage(Number(e.target.value))}
                            placeholder="Enter percentage"
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button onClick={() => setShowFilterDialog(false)}>
                          Apply Filter
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Total Sessions</TableHead>
                      <TableHead>Present</TableHead>
                      <TableHead>Attendance %</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getFilteredStudents().map((stat) => (
                      <TableRow key={stat.studentId}>
                        <TableCell className="font-mono text-xs">{stat.studentId}</TableCell>
                        <TableCell className="font-medium">{stat.studentName}</TableCell>
                        <TableCell>{stat.totalSessions}</TableCell>
                        <TableCell>{stat.presentSessions}</TableCell>
                        <TableCell className="font-bold">{stat.percentage}%</TableCell>
                        <TableCell>
                          <Badge 
                            variant={stat.percentage >= 75 ? "default" : stat.percentage >= 50 ? "secondary" : "destructive"}
                          >
                            {stat.percentage >= 75 ? "Good" : stat.percentage >= 50 ? "Warning" : "Critical"}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {getFilteredStudents().length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No students found with attendance below {filterPercentage}%
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

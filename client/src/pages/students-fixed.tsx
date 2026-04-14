import { useState, useEffect, useRef } from "react";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Filter, MoreHorizontal, FileDown, Upload, UserPlus, Download, Eye, CalendarCheck, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Generate 50 12th Pass students
const generate12thPassStudents = () => {
  const firstNames = ["Aarav", "Diya", "Rohan", "Ishaan", "Ananya", "Vihaan", "Aditi", "Kabir", "Myra", "Reyansh", "Anvi", "Dhruv", "Ira", "Laksh", "Prisha", "Shaurya", "Vanya", "Yuvraj", "Aisha", "Arnav"];
  const lastNames = ["Patel", "Sharma", "Gupta", "Kumar", "Singh", "Reddy", "Verma", "Jain", "Malhotra", "Agarwal", "Mishra", "Chopra", "Kapoor", "Nair", "Pillai", "Menon", "Iyer", "Rao", "Desai", "Shah"];
  
  const students = [];
  for (let i = 0; i < 50; i++) {
    const firstName = firstNames[i % 20];
    const lastName = lastNames[Math.floor(Math.random() * 20)];
    const batchId = Math.floor(i / 10) + 1;
    const attendance = 60 + Math.floor(Math.random() * 40);
    
    students.push({
      id: `12S${1001 + i}`,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@institute.edu`,
      phone: `98765${String(43210 + i).padStart(5, '0')}`,
      batch: `Mechatronics 202${25 - batchId}-A`,
      branch: "Mechatronics",
      entryType: "12th Pass",
      semester: `Sem ${((i % 6) + 1)}`,
      attendance: attendance,
      status: attendance >= 75 ? "Active" : attendance >= 60 ? "Warning" : "At Risk",
      dob: `200${5 + (i % 3)}-${String(1 + (i % 12)).padStart(2, '0')}-${String(1 + (i % 28)).padStart(2, '0')}`,
      enrollmentDate: `202${25 - batchId}-07-${String(1 + (i % 30)).padStart(2, '0')}`
    });
  }
  return students;
};

// Generate 50 ITI Pass students
const generateITIPassStudents = () => {
  const firstNames = ["Rahul", "Priya", "Amit", "Sneha", "Vikram", "Kavita", "Rajesh", "Neha", "Manoj", "Pooja", "Sanjay", "Anita", "Deepak", "Swati", "Vivek", "Rashmi", "Ajay", "Kiran", "Rakesh", "Meena"];
  const lastNames = ["Yadav", "Kumar", "Singh", "Sharma", "Gupta", "Verma", "Mishra", "Tiwari", "Dubey", "Pandey", "Jha", "Choudhary", "Bansal", "Goel", "Maheshwari", "Bhatia", "Khanna", "Seth", "Malik", "Chopra"];
  
  const students = [];
  for (let i = 0; i < 50; i++) {
    const firstName = firstNames[i % 20];
    const lastName = lastNames[Math.floor(Math.random() * 20)];
    const batchId = Math.floor(i / 12) + 1;
    const attendance = 65 + Math.floor(Math.random() * 35);
    
    students.push({
      id: `ITS${2001 + i}`,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@institute.edu`,
      phone: `98766${String(54321 + i).padStart(5, '0')}`,
      batch: `Automobile 202${25 - batchId}-A`,
      branch: "Automobile",
      entryType: "ITI Pass",
      semester: `Sem ${((i % 4) + 1)}`,
      attendance: attendance,
      status: attendance >= 75 ? "Active" : attendance >= 60 ? "Warning" : "At Risk",
      dob: `200${6 + (i % 2)}-${String(1 + (i % 12)).padStart(2, '0')}-${String(1 + (i % 28)).padStart(2, '0')}`,
      enrollmentDate: `202${25 - batchId}-07-${String(1 + (i % 30)).padStart(2, '0')}`
    });
  }
  return students;
};

// Sample results data
const generateStudentResults = (studentId: string, entryType: string) => {
  const semesters = entryType === "12th Pass" ? 6 : 4;
  const results = [];
  
  for (let sem = 1; sem <= semesters; sem++) {
    const subjects = sem <= 4 ? 5 : 4; // First 4 semesters have 5 subjects, last ones have 4
    const semesterResults = [];
    
    for (let sub = 1; sub <= subjects; sub++) {
      const internal = 20 + Math.floor(Math.random() * 10);
      const external = 60 + Math.floor(Math.random() * 20);
      const total = internal + external;
      const percentage = Math.floor((total / 100) * 100);
      const grade = percentage >= 90 ? "A+" : percentage >= 80 ? "A" : percentage >= 70 ? "B+" : "B";
      
      semesterResults.push({
        subjectId: `${studentId}-Sem${sem}-Sub${sub}`,
        subjectName: `Subject ${sub}`,
        internal,
        external,
        total,
        percentage,
        grade,
        credits: 3 + Math.floor(Math.random() * 2),
        status: percentage >= 40 ? "Pass" : "Fail"
      });
    }
    
    results.push({
      semester: `Sem ${sem}`,
      subjects: semesterResults,
      totalCredits: semesterResults.reduce((sum, s) => sum + s.credits, 0),
      totalMarks: semesterResults.reduce((sum, s) => sum + s.total, 0),
      maxMarks: semesterResults.reduce((sum, s) => sum + (s.credits * 25), 0),
      percentage: Math.floor((semesterResults.reduce((sum, s) => sum + s.total, 0) / semesterResults.reduce((sum, s) => sum + (s.credits * 25), 0)) * 100),
      gpa: (3.0 + Math.random() * 2).toFixed(2)
    });
  }
  
  return results;
};

const initialStudents = [...generate12thPassStudents(), ...generateITIPassStudents()];

export default function StudentsPage() {
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEntryType, setSelectedEntryType] = useState("all");
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [resultsDialogOpen, setResultsDialogOpen] = useState(false);
  const [studentResults, setStudentResults] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { toast } = useToast();

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEntryType = selectedEntryType === "all" || student.entryType === selectedEntryType;
    return matchesSearch && matchesEntryType;
  });

  const handleViewResults = (student: any) => {
    setSelectedStudent(student);
    const results = generateStudentResults(student.id, student.entryType);
    setStudentResults(results);
    setResultsDialogOpen(true);
  };

  const handleDownloadResults = (student: any, semester?: string) => {
    const results = generateStudentResults(student.id, student.entryType);
    const semesterData = semester ? results.find(r => r.semester === semester) : results;
    
    let csvContent = "Student ID,Name,Email,Entry Type,Semester,Subject,Internal,External,Total,Percentage,Grade,Status\n";
    
    if (semester && semesterData && 'subjects' in semesterData) {
      // Single semester download
      semesterData.subjects.forEach((subject: any) => {
        csvContent += `${student.id},${student.name},${student.email},${student.entryType},${semester},${subject.subjectName},${subject.internal},${subject.external},${subject.total},${subject.percentage}%,${subject.grade},${subject.status}\n`;
      });
    } else {
      // All semesters download
      results.forEach((semResult: any) => {
        semResult.subjects.forEach((subject: any) => {
          csvContent += `${student.id},${student.name},${student.email},${student.entryType},${semResult.semester},${subject.subjectName},${subject.internal},${subject.external},${subject.total},${subject.percentage}%,${subject.grade},${subject.status}\n`;
        });
      });
    }
    
    // Create and download CSV file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${student.name.replace(' ', '_')}_Results${semester ? `_${semester}` : ''}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    toast({
      title: "Download Started",
      description: `Results for ${student.name} ${semester ? `(${semester})` : '(All Semesters)'} downloaded successfully.`
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "Warning": return "bg-amber-100 text-amber-800 border-amber-200";
      case "At Risk": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A+": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "A": return "bg-blue-100 text-blue-800 border-blue-200";
      case "B+": return "bg-amber-100 text-amber-800 border-amber-200";
      case "B": return "bg-orange-100 text-orange-800 border-orange-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const stats = {
    total: students.length,
    twelfthPass: students.filter(s => s.entryType === "12th Pass").length,
    itiPass: students.filter(s => s.entryType === "ITI Pass").length,
    active: students.filter(s => s.status === "Active").length,
    warning: students.filter(s => s.status === "Warning").length,
    atRisk: students.filter(s => s.status === "At Risk").length
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Student Management</h1>
            <p className="text-muted-foreground">Manage student records, view results, and track academic progress.</p>
          </div>
          <div className="flex gap-2">
            <Button className="gap-2 shadow-lg shadow-primary/20">
              <UserPlus className="h-4 w-4" /> Add Student
            </Button>
            <Button variant="outline" className="gap-2">
              <Upload className="h-4 w-4" /> Import CSV
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
                <p className="text-sm text-muted-foreground">Total Students</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">{stats.twelfthPass}</p>
                <p className="text-sm text-muted-foreground">12th Pass</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{stats.itiPass}</p>
                <p className="text-sm text-muted-foreground">ITI Pass</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-600">{stats.active}</p>
                <p className="text-sm text-muted-foreground">Active</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-amber-600">{stats.warning}</p>
                <p className="text-sm text-muted-foreground">Warning</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-red-600">{stats.atRisk}</p>
                <p className="text-sm text-muted-foreground">At Risk</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Entry Type</label>
                <Select value={selectedEntryType} onValueChange={setSelectedEntryType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Entry Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Students</SelectItem>
                    <SelectItem value="12th Pass">12th Pass</SelectItem>
                    <SelectItem value="ITI Pass">ITI Pass</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Students Table */}
        <Card>
          <CardHeader>
            <CardTitle>Student Records</CardTitle>
            <CardDescription>
              {filteredStudents.length} students found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Entry Type</TableHead>
                    <TableHead>Batch</TableHead>
                    <TableHead>Semester</TableHead>
                    <TableHead>Attendance</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium">{student.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          {student.name}
                        </div>
                      </TableCell>
                      <TableCell>{student.email}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={student.entryType === "12th Pass" ? "bg-purple-50 text-purple-700 border-purple-200" : "bg-green-50 text-green-700 border-green-200"}>
                          {student.entryType}
                        </Badge>
                      </TableCell>
                      <TableCell>{student.batch}</TableCell>
                      <TableCell>{student.semester}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <CalendarCheck className="h-4 w-4 text-blue-500" />
                          {student.attendance}%
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(student.status)}>
                          {student.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewResults(student)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Results
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDownloadResults(student)}>
                              <Download className="h-4 w-4 mr-2" />
                              Download All Results
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Results Dialog */}
        <Dialog open={resultsDialogOpen} onOpenChange={setResultsDialogOpen}>
          <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Academic Results - {selectedStudent?.name}
              </DialogTitle>
              <DialogDescription>
                {selectedStudent?.id} • {selectedStudent?.entryType} • {selectedStudent?.batch}
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-7">
                <TabsTrigger value="all">All Semesters</TabsTrigger>
                {studentResults.map((result, index) => (
                  <TabsTrigger key={result.semester} value={result.semester}>
                    {result.semester}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              <TabsContent value="all" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Complete Academic Record</h3>
                  <Button onClick={() => selectedStudent && handleDownloadResults(selectedStudent)}>
                    <Download className="h-4 w-4 mr-2" />
                    Download Complete Results
                  </Button>
                </div>
                {studentResults.map((semesterResult) => (
                  <Card key={semesterResult.semester}>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        {semesterResult.semester}
                        <div className="flex gap-4 text-sm">
                          <span>Credits: {semesterResult.totalCredits}</span>
                          <span>GPA: {semesterResult.gpa}</span>
                          <span className="font-bold">{semesterResult.percentage}%</span>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Subject</TableHead>
                              <TableHead className="text-center">Internal</TableHead>
                              <TableHead className="text-center">External</TableHead>
                              <TableHead className="text-center">Total</TableHead>
                              <TableHead className="text-center">%</TableHead>
                              <TableHead className="text-center">Grade</TableHead>
                              <TableHead className="text-center">Status</TableHead>
                              <TableHead className="text-center">Action</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {semesterResult.subjects.map((subject: any) => (
                              <TableRow key={subject.subjectId}>
                                <TableCell>{subject.subjectName}</TableCell>
                                <TableCell className="text-center">{subject.internal}</TableCell>
                                <TableCell className="text-center">{subject.external}</TableCell>
                                <TableCell className="text-center font-bold">{subject.total}</TableCell>
                                <TableCell className="text-center font-bold">{subject.percentage}%</TableCell>
                                <TableCell className="text-center">
                                  <Badge variant="outline" className={getGradeColor(subject.grade)}>
                                    {subject.grade}
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-center">
                                  <Badge variant="outline" className={subject.status === "Pass" ? "bg-emerald-100 text-emerald-800 border-emerald-200" : "bg-red-100 text-red-800 border-red-200"}>
                                    {subject.status}
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-center">
                                  <Button size="sm" variant="outline" onClick={() => selectedStudent && handleDownloadResults(selectedStudent, semesterResult.semester)}>
                                    <Download className="h-3 w-3" />
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
              
              {studentResults.map((semesterResult) => (
                <TabsContent key={semesterResult.semester} value={semesterResult.semester} className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold">{semesterResult.semester}</h3>
                      <p className="text-sm text-muted-foreground">
                        Credits: {semesterResult.totalCredits} • GPA: {semesterResult.gpa} • {semesterResult.percentage}%
                      </p>
                    </div>
                    <Button onClick={() => selectedStudent && handleDownloadResults(selectedStudent, semesterResult.semester)}>
                      <Download className="h-4 w-4 mr-2" />
                      Download {semesterResult.semester} Results
                    </Button>
                  </div>
                  <Card>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Subject</TableHead>
                              <TableHead className="text-center">Internal</TableHead>
                              <TableHead className="text-center">External</TableHead>
                              <TableHead className="text-center">Total</TableHead>
                              <TableHead className="text-center">%</TableHead>
                              <TableHead className="text-center">Grade</TableHead>
                              <TableHead className="text-center">Status</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {semesterResult.subjects.map((subject: any) => (
                              <TableRow key={subject.subjectId}>
                                <TableCell>{subject.subjectName}</TableCell>
                                <TableCell className="text-center">{subject.internal}</TableCell>
                                <TableCell className="text-center">{subject.external}</TableCell>
                                <TableCell className="text-center font-bold">{subject.total}</TableCell>
                                <TableCell className="text-center font-bold">{subject.percentage}%</TableCell>
                                <TableCell className="text-center">
                                  <Badge variant="outline" className={getGradeColor(subject.grade)}>
                                    {subject.grade}
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-center">
                                  <Badge variant="outline" className={subject.status === "Pass" ? "bg-emerald-100 text-emerald-800 border-emerald-200" : "bg-red-100 text-red-800 border-red-200"}>
                                    {subject.status}
                                  </Badge>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setResultsDialogOpen(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}

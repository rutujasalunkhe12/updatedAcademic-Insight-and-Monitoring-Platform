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
import { Plus, Search, Filter, MoreHorizontal, FileDown, Upload, UserPlus, Download, Eye, CalendarCheck, Award, Users } from "lucide-react";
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
      enrollmentDate: `202${25 - batchId}-07-${String(1 + (i % 30)).padStart(2, '0')}`,
      backlogCount: i % 7 === 0 ? 3 : 0, // Every 7th student has 3 backlogs
      backlogSubjects: i % 7 === 0 ? ["Engineering Mathematics", "Applied Physics", "Computer Programming"] : []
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
      enrollmentDate: `202${25 - batchId}-07-${String(1 + (i % 30)).padStart(2, '0')}`,
      backlogCount: i % 5 === 0 ? 2 : 0, // Every 5th student has 2 backlogs
      backlogSubjects: i % 5 === 0 ? ["Mathematics", "Physics"] : []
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

// Save students to localStorage
const saveStudentsToStorage = (allStudents: any[]) => {
  try {
    // Only save the imported students (not the initial generated ones)
    const importedStudents = allStudents.filter(student => 
      !initialStudents.some(initial => initial.id === student.id)
    );
    
    // Also save filter preferences
    const filterPreferences = {
      selectedEntryType: localStorage.getItem('selectedEntryType') || 'all',
      selectedBacklogFilter: localStorage.getItem('selectedBacklogFilter') || 'all',
      selectedReexamFilter: localStorage.getItem('selectedReexamFilter') || 'all'
    };
    
    localStorage.setItem('students', JSON.stringify(importedStudents));
    localStorage.setItem('filterPreferences', JSON.stringify(filterPreferences));
    localStorage.setItem('lastSaved', new Date().toISOString());
    
    console.log('Saved', importedStudents.length, 'imported students to localStorage');
  } catch (error) {
    console.error('Error saving students to localStorage:', error);
    // Fallback: try to save in sessionStorage
    try {
      const importedStudents = allStudents.filter(student => 
        !initialStudents.some(initial => initial.id === student.id)
      );
      sessionStorage.setItem('students', JSON.stringify(importedStudents));
      console.log('Fallback: Saved to sessionStorage');
    } catch (sessionError) {
      console.error('Error saving to sessionStorage:', sessionError);
    }
  }
};

// Load students from localStorage on initial load
const loadStudentsFromStorage = () => {
  try {
    let storedStudents = null;
    
    // Try localStorage first
    try {
      storedStudents = localStorage.getItem('students');
    } catch (error) {
      console.warn('localStorage not available, trying sessionStorage');
    }
    
    // Fallback to sessionStorage if localStorage fails
    if (!storedStudents) {
      try {
        storedStudents = sessionStorage.getItem('students');
      } catch (error) {
        console.warn('sessionStorage not available');
      }
    }
    
    if (storedStudents) {
      const parsedStudents = JSON.parse(storedStudents);
      const lastSaved = localStorage.getItem('lastSaved');
      console.log('Loaded', parsedStudents.length, 'students from storage. Last saved:', lastSaved);
      return [...initialStudents, ...parsedStudents];
    }
  } catch (error) {
    console.error('Error loading students from storage:', error);
  }
  console.log('Using initial students only');
  return initialStudents;
};

// Load filter preferences
const loadFilterPreferences = () => {
  try {
    const preferences = localStorage.getItem('filterPreferences');
    if (preferences) {
      return JSON.parse(preferences);
    }
  } catch (error) {
    console.error('Error loading filter preferences:', error);
  }
  return {
    selectedEntryType: 'all',
    selectedBacklogFilter: 'all',
    selectedReexamFilter: 'all'
  };
};

export default function StudentsPage() {
  const [students, setStudents] = useState(loadStudentsFromStorage());
  const [searchTerm, setSearchTerm] = useState("");
  
  // Load filter preferences on mount
  const filterPrefs = loadFilterPreferences();
  const [selectedEntryType, setSelectedEntryType] = useState(filterPrefs.selectedEntryType);
  const [selectedBacklogFilter, setSelectedBacklogFilter] = useState(filterPrefs.selectedBacklogFilter);
  const [selectedReexamFilter, setSelectedReexamFilter] = useState(filterPrefs.selectedReexamFilter);
  
  const [reexamDialogOpen, setReexamDialogOpen] = useState(false);
  const [selectedReexamStudent, setSelectedReexamStudent] = useState<any>(null);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [resultsDialogOpen, setResultsDialogOpen] = useState(false);
  const [studentResults, setStudentResults] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [addStudentDialogOpen, setAddStudentDialogOpen] = useState(false);
  const [newStudent, setNewStudent] = useState({
    id: '',
    name: '',
    email: '',
    phone: '',
    batch: '',
    branch: '',
    entryType: '12th Pass',
    semester: 'Sem 1',
    attendance: 75,
    status: 'Active',
    dob: '',
    enrollmentDate: '',
    backlogCount: 0,
    backlogSubjects: []
  });
  const { toast } = useToast();

  // Auto-save students data whenever it changes
  useEffect(() => {
    saveStudentsToStorage(students);
  }, [students]);

  // Save filter preferences whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('selectedEntryType', selectedEntryType);
      localStorage.setItem('selectedBacklogFilter', selectedBacklogFilter);
      localStorage.setItem('selectedReexamFilter', selectedReexamFilter);
    } catch (error) {
      console.error('Error saving filter preferences:', error);
    }
  }, [selectedEntryType, selectedBacklogFilter, selectedReexamFilter]);

  // Function to calculate student backlogs and get backlog subjects
  const getStudentBacklogDetails = (student: any) => {
    // Use imported backlog data if available
    if (student.backlogCount !== undefined && Array.isArray(student.backlogSubjects)) {
      const backlogSubjects = student.backlogSubjects.map((subjectName: string, index: number) => ({
        subjectId: `${student.id}-Backlog-${index + 1}`,
        subjectName: subjectName.trim(),
        internal: 0,
        external: 0,
        total: 0,
        percentage: 0,
        grade: "F",
        credits: 3,
        status: "Fail",
        semester: "Various"
      }));
      
      return { 
        totalBacklogs: student.backlogCount, 
        backlogSubjects: backlogSubjects 
      };
    }
    
    // Fallback to generated results for initial students
    const results = generateStudentResults(student.id, student.entryType);
    const backlogSubjects: any[] = [];
    let totalBacklogs = 0;
    
    results.forEach(semester => {
      semester.subjects.forEach(subject => {
        if (subject.status === "Fail") {
          backlogSubjects.push({
            ...subject,
            semester: semester.semester
          });
          totalBacklogs++;
        }
      });
    });
    
    return { totalBacklogs, backlogSubjects };
  };

  const getStudentBacklogs = (student: any) => {
    return getStudentBacklogDetails(student).totalBacklogs;
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEntryType = selectedEntryType === "all" || student.entryType === selectedEntryType;
    
    // Backlog filtering
    let matchesBacklog = true;
    if (selectedBacklogFilter !== "all") {
      const backlogs = getStudentBacklogs(student);
      if (selectedBacklogFilter === "hasBacklog") {
        matchesBacklog = backlogs > 0;
      } else if (selectedBacklogFilter === "noBacklog") {
        matchesBacklog = backlogs === 0;
      }
    }
    
    // Re-exam filtering
    let matchesReexam = true;
    if (selectedReexamFilter !== "all") {
      const backlogs = getStudentBacklogs(student);
      if (selectedReexamFilter === "hasReexam") {
        matchesReexam = backlogs > 0;
      } else if (selectedReexamFilter === "noReexam") {
        matchesReexam = backlogs === 0;
      }
    }
    
    return matchesSearch && matchesEntryType && matchesBacklog && matchesReexam;
  });

  const handleViewResults = (student: any) => {
    setSelectedStudent(student);
    const results = generateStudentResults(student.id, student.entryType);
    setStudentResults(results);
    setResultsDialogOpen(true);
  };

  const handleViewReexamSchedule = (student: any) => {
    setSelectedReexamStudent(student);
    setReexamDialogOpen(true);
  };

  const handleDownloadResults = (student: any, semester?: string) => {
    const results = generateStudentResults(student.id, student.entryType);
    const currentSemester = student.semester;
    const semesterData = results.find(r => r.semester === currentSemester);
    
    if (!semesterData) {
      toast({
        title: "Error",
        description: `No results found for ${currentSemester}`,
        variant: "destructive"
      });
      return;
    }
    
    // Generate certificate content
    const certificateContent = `
╔══════════════════════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                              TECH INSTITUTE                                                   ║
║                                        ACADEMIC RESULT CERTIFICATE                                            ║
╠══════════════════════════════════════════════════════════════════════════════════════════════════════════════════╣
║                                                                                                              ║
║  Student Name: ${student.name.padEnd(60)} ║
║  Student ID:   ${student.id.padEnd(60)} ║
║  Email:        ${student.email.padEnd(60)} ║
║  Entry Type:   ${student.entryType.padEnd(60)} ║
║  Batch:        ${student.batch.padEnd(60)} ║
║  Semester:     ${currentSemester.padEnd(60)} ║
║                                                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════════════════════════════════════════╣
║                                              SUBJECT RESULTS                                                  ║
╠══════════════════════════════════════════════════════════════════════════════════════════════════════════════════╣
║  Subject Name${" ".repeat(20)} Internal  External  Total  Grade  Status  Credits  ║
╠══════════════════════════════════════════════════════════════════════════════════════════════════════════════════╣
${semesterData.subjects.map((subject: any) => 
  `║  ${subject.subjectName.padEnd(30)} ${subject.internal.toString().padEnd(9)} ${subject.external.toString().padEnd(9)} ${subject.total.toString().padEnd(6)} ${subject.grade.padEnd(6)} ${subject.status.padEnd(7)} ${subject.credits.toString().padEnd(8)} ║`
).join('\n')}
╠══════════════════════════════════════════════════════════════════════════════════════════════════════════════════╣
║                                                                                                              ║
║  Semester Summary:                                                                                           ║
║  Total Credits: ${semesterData.totalCredits.toString().padEnd(57)} ║
║  Total Marks:   ${semesterData.totalMarks.toString().padEnd(57)} ║
║  Max Marks:     ${semesterData.maxMarks.toString().padEnd(57)} ║
║  Percentage:    ${semesterData.percentage.toString().padEnd(57)} ║
║  GPA:           ${semesterData.gpa.toString().padEnd(57)} ║
║                                                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════════════════════════════════════════╣
║                                                                                                              ║
║  Date: ${new Date().toLocaleDateString()}${" ".repeat(70 - new Date().toLocaleDateString().length)} ║
║                                                                                                              ║
║  _______________________________                    _______________________________      ║
║          Student Signature                                    Official Seal            ║
║                                                                                                              ║
╚══════════════════════════════════════════════════════════════════════════════════════════════════════════════════╝
    `.trim();
    
    // Create and download certificate file
    const blob = new Blob([certificateContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${student.name.replace(' ', '_')}_${currentSemester}_Certificate.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    toast({
      title: "Certificate Generated",
      description: `Result certificate for ${student.name} (${currentSemester}) downloaded successfully.`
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

  const handleAddStudent = () => {
    if (!newStudent.name || !newStudent.email || !newStudent.id) {
      toast({
        title: "Error",
        description: "Please fill in all required fields (ID, Name, Email).",
        variant: "destructive"
      });
      return;
    }
    
    const studentToAdd = {
      ...newStudent,
      id: newStudent.id || `STU${Date.now()}`,
      status: newStudent.attendance >= 75 ? "Active" : newStudent.attendance >= 60 ? "Warning" : "At Risk"
    };
    
    setStudents([...students, studentToAdd]);
    saveStudentsToStorage([...students, studentToAdd]);
    setAddStudentDialogOpen(false);
    setNewStudent({
      id: '',
      name: '',
      email: '',
      phone: '',
      batch: '',
      branch: '',
      entryType: '12th Pass',
      semester: 'Sem 1',
      attendance: 75,
      status: 'Active',
      dob: '',
      enrollmentDate: '',
      backlogCount: 0,
      backlogSubjects: []
    });
    
    toast({
      title: "Student Added",
      description: `${studentToAdd.name} has been successfully added and saved. Data will persist after browser restart.`
    });
  };

  const handleImportCSV = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      try {
        const lines = text.split('\n').filter(line => line.trim());
        if (lines.length < 2) {
          toast({
            title: "Error",
            description: "CSV file is empty or invalid.",
            variant: "destructive"
          });
          return;
        }
        
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        const importedStudents = lines.slice(1).map((line, index) => {
          const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
          const student: any = {};
          
          headers.forEach((header, i) => {
            student[header.toLowerCase()] = values[i] || '';
          });
          
          // Parse backlog information from status column
          let backlogCount = 0;
          let backlogSubjects: string[] = [];
          
          const status = student.status || '';
          if (status && status !== 'No Backlog Pass') {
            // Extract backlog subjects from status like "Sem1: PIC Backlog" or "Sem2: Sen Re-exam"
            const backlogMatches = status.match(/Sem\d+:\s*([^:]+?)\s*(Backlog|Re-exam)/g);
            if (backlogMatches) {
              backlogCount = backlogMatches.length;
              backlogSubjects = backlogMatches.map((match: string) => {
                // Extract subject name between "SemX:" and "Backlog/Re-exam"
                const subjectMatch = match.match(/Sem\d+:\s*([^:]+?)\s*(Backlog|Re-exam)/);
                return subjectMatch ? subjectMatch[1].trim() : '';
              }).filter((subject: string) => subject);
            }
          }
          
          return {
            id: student.id || `IMP${1000 + index + 1}`,
            name: student.name || 'Unknown',
            email: student.email || '',
            phone: student.phone || '',
            batch: student.batch || 'Unknown Batch',
            branch: student.branch || 'Unknown',
            entryType: student.entrytype || '12th Pass',
            semester: student.semester || 'Sem 1',
            attendance: parseInt(student.attendance) || parseInt(student.percentage) || 75,
            status: status,
            dob: student.dob || '',
            enrollmentDate: student.enrollmentdate || new Date().toISOString().split('T')[0],
            // Handle backlog data parsed from status column
            backlogCount: backlogCount,
            backlogSubjects: backlogSubjects
          };
        }).filter(s => s.name);
        
        setStudents([...students, ...importedStudents]);
        saveStudentsToStorage([...students, ...importedStudents]);
        
        toast({
          title: "Import Successful",
          description: `${importedStudents.length} students have been imported and saved successfully. Data will persist after browser restart.`
        });
      } catch (error) {
        console.error('Import error:', error);
        toast({
          title: "Import Failed",
          description: "Failed to parse CSV file. Please check the format.",
          variant: "destructive"
        });
      }
    };
    
    reader.readAsText(file);
    if (e.target) e.target.value = '';
  };

  const stats = {
    total: students.length,
    twelfthPass: students.filter(s => s.entryType === "12th Pass").length,
    itiPass: students.filter(s => s.entryType === "ITI Pass").length,
    active: students.filter(s => s.status === "Active").length
  };

  // Check if we have imported students (data persistence)
  const hasImportedStudents = students.some(s => 
    !initialStudents.some(initial => initial.id === s.id)
  );
  const lastSaved = localStorage.getItem('lastSaved');

  return (
    <Layout>
      <div className="space-y-6">
        {/* Student Info Navigation */}
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-semibold text-blue-800 mb-2">Student Information Portal</h2>
                <p className="text-sm text-muted-foreground">Manage student records, academic performance, and administrative tasks</p>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Button variant="outline" size="sm" className="gap-2">
                  <Users className="h-4 w-4" />
                  Student Directory
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Award className="h-4 w-4" />
                  Academic Records
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <CalendarCheck className="h-4 w-4" />
                  Attendance Tracking
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <FileDown className="h-4 w-4" />
                  Reports & Analytics
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Student Management</h1>
            <p className="text-muted-foreground">Manage student records, view results, and track academic progress.</p>
            {hasImportedStudents && (
              <div className="flex items-center gap-2 mt-2">
                <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-green-600">
                  Data saved locally {lastSaved && `(${new Date(lastSaved).toLocaleDateString()})`}
                </span>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <Button className="gap-2 shadow-lg shadow-primary/20" onClick={() => setAddStudentDialogOpen(true)}>
              <UserPlus className="h-4 w-4" /> Add Student
            </Button>
            <Button variant="outline" className="gap-2" onClick={handleImportCSV}>
              <Upload className="h-4 w-4" /> Import CSV
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
                <label className="text-sm font-medium mb-2 block">Backlog Status</label>
                <Select value={selectedBacklogFilter} onValueChange={setSelectedBacklogFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Backlog Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Students</SelectItem>
                    <SelectItem value="hasBacklog">Has Backlogs</SelectItem>
                    <SelectItem value="noBacklog">No Backlogs</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Re-exam Schedule</label>
                <Select value={selectedReexamFilter} onValueChange={setSelectedReexamFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Re-exam Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Students</SelectItem>
                    <SelectItem value="hasReexam">Needs Re-exam</SelectItem>
                    <SelectItem value="noReexam">No Re-exam</SelectItem>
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
                    <TableHead>Backlogs</TableHead>
                    <TableHead className="text-right">View Results</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium">{student.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>{student.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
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
                        <Badge 
                          variant={getStudentBacklogs(student) > 0 ? "destructive" : "default"} 
                          className={getStudentBacklogs(student) > 0 ? "bg-red-100 text-red-800 border-red-200 cursor-pointer hover:bg-red-200" : "bg-emerald-100 text-emerald-800 border-emerald-200"}
                          onClick={() => getStudentBacklogs(student) > 0 && handleViewReexamSchedule(student)}
                        >
                          {getStudentBacklogs(student)} {getStudentBacklogs(student) === 1 ? 'Backlog' : 'Backlogs'}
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
                              Download Semester Certificate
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
                                  <Badge variant="outline" className={
                                    subject.status === "PASS" ? "bg-green-100 text-green-800 border-green-200" :
                                    subject.status === "Pass" ? "bg-green-100 text-green-800 border-green-200" :
                                    subject.status === "FAIL" ? "bg-red-100 text-red-800 border-red-200" :
                                    subject.status === "Fail" ? "bg-red-100 text-red-800 border-red-200" :
                                    subject.status === "ABSENT" ? "bg-yellow-100 text-yellow-800 border-yellow-200" :
                                    subject.status === "Absent" ? "bg-yellow-100 text-yellow-800 border-yellow-200" :
                                    "bg-gray-100 text-gray-800 border-gray-200"
                                  }>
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

        {/* Add Student Dialog */}
        <Dialog open={addStudentDialogOpen} onOpenChange={setAddStudentDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <UserPlus className="h-5 w-5" />
                Add New Student
              </DialogTitle>
              <DialogDescription>
                Enter student details to add a new record to the system.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="student-id">Student ID *</Label>
                  <Input
                    id="student-id"
                    value={newStudent.id}
                    onChange={(e) => setNewStudent({...newStudent, id: e.target.value})}
                    placeholder="e.g., STU1001"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="student-name">Full Name *</Label>
                  <Input
                    id="student-name"
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                    placeholder="e.g., John Doe"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="student-email">Email *</Label>
                  <Input
                    id="student-email"
                    type="email"
                    value={newStudent.email}
                    onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                    placeholder="e.g., john.doe@institute.edu"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="student-phone">Phone</Label>
                  <Input
                    id="student-phone"
                    value={newStudent.phone}
                    onChange={(e) => setNewStudent({...newStudent, phone: e.target.value})}
                    placeholder="e.g., 9876543210"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="student-batch">Batch</Label>
                  <Input
                    id="student-batch"
                    value={newStudent.batch}
                    onChange={(e) => setNewStudent({...newStudent, batch: e.target.value})}
                    placeholder="e.g., Mechatronics 2025-A"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="student-branch">Branch</Label>
                  <Input
                    id="student-branch"
                    value={newStudent.branch}
                    onChange={(e) => setNewStudent({...newStudent, branch: e.target.value})}
                    placeholder="e.g., Mechatronics"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="entry-type">Entry Type</Label>
                  <Select value={newStudent.entryType} onValueChange={(value) => setNewStudent({...newStudent, entryType: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12th Pass">12th Pass</SelectItem>
                      <SelectItem value="ITI Pass">ITI Pass</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="semester">Semester</Label>
                  <Select value={newStudent.semester} onValueChange={(value) => setNewStudent({...newStudent, semester: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sem 1">Sem 1</SelectItem>
                      <SelectItem value="Sem 2">Sem 2</SelectItem>
                      <SelectItem value="Sem 3">Sem 3</SelectItem>
                      <SelectItem value="Sem 4">Sem 4</SelectItem>
                      <SelectItem value="Sem 5">Sem 5</SelectItem>
                      <SelectItem value="Sem 6">Sem 6</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="attendance">Attendance %</Label>
                  <Input
                    id="attendance"
                    type="number"
                    min="0"
                    max="100"
                    value={newStudent.attendance}
                    onChange={(e) => setNewStudent({...newStudent, attendance: parseInt(e.target.value) || 0})}
                    placeholder="75"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input
                    id="dob"
                    type="date"
                    value={newStudent.dob}
                    onChange={(e) => setNewStudent({...newStudent, dob: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="enrollment-date">Enrollment Date</Label>
                  <Input
                    id="enrollment-date"
                    type="date"
                    value={newStudent.enrollmentDate}
                    onChange={(e) => setNewStudent({...newStudent, enrollmentDate: e.target.value})}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setAddStudentDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddStudent}>
                Add Student
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Re-exam Schedule Dialog */}
        <Dialog open={reexamDialogOpen} onOpenChange={setReexamDialogOpen}>
          <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CalendarCheck className="h-5 w-5" />
                Re-exam Schedule - {selectedReexamStudent?.name}
              </DialogTitle>
              <DialogDescription>
                {selectedReexamStudent?.id} • {selectedReexamStudent?.entryType} • Backlog Subjects Details
              </DialogDescription>
            </DialogHeader>
            
            {selectedReexamStudent && (
              <div className="space-y-4">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <h3 className="font-semibold text-amber-800 mb-2">Student Information</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Student ID:</span> {selectedReexamStudent.id}
                    </div>
                    <div>
                      <span className="font-medium">Name:</span> {selectedReexamStudent.name}
                    </div>
                    <div>
                      <span className="font-medium">Email:</span> {selectedReexamStudent.email}
                    </div>
                    <div>
                      <span className="font-medium">Batch:</span> {selectedReexamStudent.batch}
                    </div>
                    <div>
                      <span className="font-medium">Entry Type:</span> {selectedReexamStudent.entryType}
                    </div>
                    <div>
                      <span className="font-medium">Current Semester:</span> {selectedReexamStudent.semester}
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h3 className="font-semibold text-red-800 mb-2">
                    Backlog Subjects ({getStudentBacklogDetails(selectedReexamStudent).totalBacklogs})
                  </h3>
                  
                  {getStudentBacklogDetails(selectedReexamStudent).backlogSubjects.length > 0 ? (
                    <div className="space-y-3">
                      {getStudentBacklogDetails(selectedReexamStudent).backlogSubjects.map((subject: any, index: number) => (
                        <Card key={index} className="border-red-200">
                          <CardContent className="p-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <h4 className="font-medium text-red-800">{subject.subjectName}</h4>
                                <p className="text-sm text-gray-600">Subject ID: {subject.subjectId}</p>
                                <p className="text-sm text-gray-600">Semester: {subject.semester}</p>
                              </div>
                              <div className="text-right">
                                <div className="space-y-1">
                                  <div className="text-sm">
                                    <span className="font-medium">Internal:</span> {subject.internal}
                                  </div>
                                  <div className="text-sm">
                                    <span className="font-medium">External:</span> {subject.external}
                                  </div>
                                  <div className="text-sm">
                                    <span className="font-medium">Total:</span> 
                                    <span className="font-bold text-red-600 ml-1">{subject.total}</span>
                                  </div>
                                  <div className="text-sm">
                                    <span className="font-medium">Percentage:</span> 
                                    <span className="font-bold text-red-600 ml-1">{subject.percentage}%</span>
                                  </div>
                                  <div className="text-sm">
                                    <span className="font-medium">Grade:</span> 
                                    <Badge variant="destructive" className="ml-1">
                                      {subject.grade}
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="mt-3 pt-3 border-t border-red-200">
                              <div className="flex items-center justify-between">
                                <div className="text-sm">
                                  <span className="font-medium">Credits:</span> {subject.credits}
                                </div>
                                <div className="text-sm">
                                  <span className="font-medium">Status:</span> 
                                  <Badge variant="destructive" className="ml-1">
                                    {subject.status}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <CalendarCheck className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                      <p>No backlogs found for this student.</p>
                    </div>
                  )}
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-800 mb-2">Re-exam Instructions</h3>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Student must appear for re-examination within 30 days</li>
                    <li>• Re-exam fee: ₹500 per subject</li>
                    <li>• Minimum passing marks: 40% (combined internal + external)</li>
                    <li>• Contact examination department for schedule</li>
                  </ul>
                </div>
              </div>
            )}
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setReexamDialogOpen(false)}>
                Close
              </Button>
              <Button onClick={() => {
                if (selectedReexamStudent) {
                  const backlogDetails = getStudentBacklogDetails(selectedReexamStudent);
                  let csvContent = "Student ID,Name,Email,Subject ID,Subject Name,Semester,Internal,External,Total,Percentage,Grade,Status,Credits\n";
                  backlogDetails.backlogSubjects.forEach((subject: any) => {
                    csvContent += `${selectedReexamStudent.id},${selectedReexamStudent.name},${selectedReexamStudent.email},${subject.subjectId},${subject.subjectName},${subject.semester},${subject.internal},${subject.external},${subject.total},${subject.percentage}%,${subject.grade},${subject.status},${subject.credits}\n`;
                  });
                  
                  const blob = new Blob([csvContent], { type: 'text/csv' });
                  const url = window.URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `${selectedReexamStudent.name.replace(' ', '_')}_Reexam_Schedule.csv`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  window.URL.revokeObjectURL(url);
                  
                  toast({
                    title: "Re-exam Schedule Downloaded",
                    description: `Backlog details for ${selectedReexamStudent.name} downloaded successfully.`
                  });
                }
              }}>
                Download Schedule
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}

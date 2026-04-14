import { useState, useEffect, useRef } from "react";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Search, Filter, MoreHorizontal, FileDown, Upload, UserPlus, Download, Eye, CalendarCheck, Award, Users, FileText, CheckCircle, XCircle, Clock, FileSpreadsheet, Settings } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import * as Papa from 'papaparse';

// Define MOR interface
interface MORStudent {
  id: string;
  srNo: number;
  fullName: string;
  emailId: string;
  contactNumber: string;
  dateOfBirth: string;
  qualification: string;
  morProgram: string;
  morLevel: string;
  startDate: string;
  endDate: string;
  mentor: string;
  status: string;
  progress: string;
  assessmentScore: string;
  practicalScore: string;
  theoryScore: string;
  completionDate: string;
  certificateIssued: string;
  remarks: string;
}

const generateMORData = () => {
  return [];
};

export default function MORPage() {
  // Load data from localStorage on initial render
  const [students, setStudents] = useState<MORStudent[]>(() => {
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem('morData');
      if (savedData) {
        try {
          return JSON.parse(savedData);
        } catch (error) {
          console.error('Error loading saved data:', error);
          return generateMORData();
        }
      }
    }
    return generateMORData();
  });
  
  // Save data to localStorage whenever students array changes
  useEffect(() => {
    if (typeof window !== 'undefined' && students.length > 0) {
      localStorage.setItem('morData', JSON.stringify(students));
    }
  }, [students]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedProgram, setSelectedProgram] = useState("all");
  const [addStudentDialogOpen, setAddStudentDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<MORStudent | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  
  const [newStudent, setNewStudent] = useState({
    fullName: '',
    emailId: '',
    contactNumber: '',
    dateOfBirth: '',
    qualification: '',
    morProgram: '',
    morLevel: '',
    startDate: '',
    endDate: '',
    mentor: '',
    status: 'Enrolled',
    progress: '0%',
    assessmentScore: '',
    practicalScore: '',
    theoryScore: '',
    completionDate: '',
    certificateIssued: 'No',
    remarks: ''
  });
  
  const { toast } = useToast();

  const filteredStudents = students.filter(student => {
    const matchesSearch = (student.fullName && student.fullName.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (student.emailId && student.emailId.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (student.contactNumber && student.contactNumber.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = selectedStatus === "all" || student.status === selectedStatus;
    const matchesProgram = selectedProgram === "all" || student.morProgram === selectedProgram;
    
    return matchesSearch && matchesStatus && matchesProgram;
  });

  const handleAddStudent = () => {
    if (!newStudent.fullName || !newStudent.emailId || !newStudent.contactNumber) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const student: MORStudent = {
      id: `MOR-${Date.now()}`,
      srNo: students.length + 1,
      ...newStudent
    };

    setStudents([...students, student]);
    setNewStudent({
      fullName: '',
      emailId: '',
      contactNumber: '',
      dateOfBirth: '',
      qualification: '',
      morProgram: '',
      morLevel: '',
      startDate: '',
      endDate: '',
      mentor: '',
      status: 'Enrolled',
      progress: '0%',
      assessmentScore: '',
      practicalScore: '',
      theoryScore: '',
      completionDate: '',
      certificateIssued: 'No',
      remarks: ''
    });
    setAddStudentDialogOpen(false);

    toast({
      title: "Student Added",
      description: `${student.fullName} has been added to MOR program.`
    });
  };

  const handleClearData = () => {
    if (confirm("Are you sure you want to delete all MOR data? This action cannot be undone.")) {
      setStudents([]);
      localStorage.removeItem('morData');
      toast({
        title: "Data Cleared",
        description: "All MOR data has been deleted permanently."
      });
    }
  };

  const handleViewStudent = (student: MORStudent) => {
    setSelectedStudent(student);
    setViewDialogOpen(true);
  };

  const handleImportCSV = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    toast({
      title: "Import Started",
      description: "Processing CSV file for MOR data..."
    });
    
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      console.log('CSV Content:', text);
      
      try {
        const lines = text.split(/\r?\n/).filter(line => line.trim());
        console.log('Lines found:', lines.length);
        
        if (lines.length < 2) {
          toast({
            title: "Error",
            description: "CSV file is empty or invalid.",
            variant: "destructive"
          });
          return;
        }
        
        const parseCSVLine = (line: string) => {
          const result = [];
          let current = '';
          let inQuotes = false;
          
          for (let i = 0; i < line.length; i++) {
            const char = line[i];
            if (char === '"') {
              inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
              result.push(current.trim());
              current = '';
            } else {
              current += char;
            }
          }
          result.push(current.trim());
          return result;
        };
        
        const headers = parseCSVLine(lines[0]).map(h => h.trim().replace(/"/g, ''));
        console.log('CSV headers:', headers);
        
        const importedStudents = lines.slice(1).map((line, index) => {
          const values = parseCSVLine(line);
          const student: any = {};
          
          headers.forEach((header, i) => {
            student[header.toLowerCase()] = values[i] || '';
          });
          
          const processedStudent: MORStudent = {
            id: `MOR-${Date.now()}-${index}`,
            srNo: students.length + index + 1,
            fullName: String(values[0] || student['full name'] || student['name'] || ''),
            emailId: String(values[1] || student['email id'] || student['email'] || ''),
            contactNumber: String(values[2] || student['contact number'] || student['contact'] || ''),
            dateOfBirth: String(values[3] || student['date of birth'] || student['dob'] || ''),
            qualification: String(values[4] || student['qualification'] || ''),
            morProgram: String(values[5] || student['mor program'] || student['program'] || ''),
            morLevel: String(values[6] || student['mor level'] || student['level'] || ''),
            startDate: String(values[7] || student['start date'] || ''),
            endDate: String(values[8] || student['end date'] || ''),
            mentor: String(values[9] || student['mentor'] || ''),
            status: String(values[10] || student['status'] || 'Enrolled'),
            progress: String(values[11] || student['progress'] || '0%'),
            assessmentScore: String(values[12] || student['assessment score'] || ''),
            practicalScore: String(values[13] || student['practical score'] || ''),
            theoryScore: String(values[14] || student['theory score'] || ''),
            completionDate: String(values[15] || student['completion date'] || ''),
            certificateIssued: String(values[16] || student['certificate issued'] || 'No'),
            remarks: String(values[17] || student['remarks'] || '')
          };
          
          console.log(`CSV processed student ${index + 1}:`, processedStudent);
          return processedStudent;
        }).filter(s => s.fullName && s.fullName !== 'N/A' && s.fullName !== '');
        
        console.log('Final CSV imported students:', importedStudents);
        
        if (importedStudents.length === 0) {
          toast({
            title: "Warning",
            description: "No valid student data found in CSV file.",
            variant: "destructive"
          });
          return;
        }
        
        setStudents([...students, ...importedStudents]);
        
        toast({
          title: "Import Successful",
          description: `${importedStudents.length} students have been imported and saved permanently.`
        });
      } catch (error) {
        console.error('Import error:', error);
        toast({
          title: "Import Failed",
          description: "Failed to parse CSV file. Please check the format and try again.",
          variant: "destructive"
        });
      }
    };
    
    reader.onerror = () => {
      toast({
        title: "File Read Error",
        description: "Failed to read the CSV file.",
        variant: "destructive"
      });
    };
    
    reader.readAsText(file);
    if (e.target) e.target.value = '';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "bg-green-100 text-green-800 border-green-200";
      case "In Progress": return "bg-blue-100 text-blue-800 border-blue-200";
      case "Enrolled": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Dropped": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">MOR Program</h1>
            <p className="text-muted-foreground mt-1">Method of Research program management.</p>
          </div>
          <div className="flex gap-2">
            <Button className="gap-2 shadow-lg shadow-primary/20" onClick={() => setAddStudentDialogOpen(true)}>
              <UserPlus className="h-4 w-4" /> Add Student
            </Button>
            <Button variant="outline" className="gap-2" onClick={handleImportCSV}>
              <Upload className="h-4 w-4" /> Import CSV
            </Button>
            <Button variant="destructive" className="gap-2" onClick={handleClearData}>
              <FileText className="h-4 w-4" /> Clear All Data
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between space-y-0 pb-2">
                <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                <Users className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{students.length}</div>
              <p className="text-xs text-muted-foreground">In MOR program</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between space-y-0 pb-2">
                <p className="text-sm font-medium text-muted-foreground">Completed</p>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{students.filter(s => s.status === 'Completed').length}</div>
              <p className="text-xs text-muted-foreground">MOR completed</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between space-y-0 pb-2">
                <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{students.filter(s => s.status === 'In Progress').length}</div>
              <p className="text-xs text-muted-foreground">Currently training</p>
            </CardContent>
          </Card>
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between space-y-0 pb-2">
                <p className="text-sm font-medium text-muted-foreground">Certified</p>
                <Award className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{students.filter(s => s.certificateIssued === 'Yes').length}</div>
              <p className="text-xs text-muted-foreground">Certificates issued</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Student Records</CardTitle>
            <CardDescription>
              {filteredStudents.length} students found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-3 py-2 border rounded-md bg-background"
                >
                  <option value="all">All Status</option>
                  <option value="Enrolled">Enrolled</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Dropped">Dropped</option>
                </select>
                <select
                  value={selectedProgram}
                  onChange={(e) => setSelectedProgram(e.target.value)}
                  className="px-3 py-2 border rounded-md bg-background"
                >
                  <option value="all">All Programs</option>
                  <option value="Research Basics">Research Basics</option>
                  <option value="Advanced Research">Advanced Research</option>
                  <option value="Applied Research">Applied Research</option>
                </select>
              </div>
            </div>

            {/* Students Table */}
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16">SR No</TableHead>
                    <TableHead>Full Name</TableHead>
                    <TableHead>Email ID</TableHead>
                    <TableHead>Contact Number</TableHead>
                    <TableHead>MOR Program</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Mentor</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Certificate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium">{student.srNo}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src="" />
                            <AvatarFallback>{student.fullName.split(' ').map(n => n[0]).join('').toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{student.fullName}</div>
                            <div className="text-sm text-muted-foreground">{student.emailId}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{student.emailId}</TableCell>
                      <TableCell>{student.contactNumber}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">
                          {student.morProgram || 'Not Assigned'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs bg-purple-50 text-purple-700">
                          {student.morLevel || 'Not Assigned'}
                        </Badge>
                      </TableCell>
                      <TableCell>{student.mentor || 'Not Assigned'}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-12 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: student.progress || '0%' }}
                            ></div>
                          </div>
                          <span className="text-xs text-muted-foreground">{student.progress || '0%'}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`text-xs ${getStatusColor(student.status)}`}>
                          {student.status || 'Enrolled'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={student.certificateIssued === 'Yes' ? "default" : "secondary"} className="text-xs">
                          {student.certificateIssued || 'No'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                  {filteredStudents.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={10} className="text-center py-16">
                        <div className="text-muted-foreground">
                          <Users className="h-16 w-16 mx-auto mb-4 opacity-30" />
                          <p className="text-xl font-semibold mb-2">No students found</p>
                          <p className="text-sm">Import CSV data or add students manually to get started</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Add Student Dialog */}
        <Dialog open={addStudentDialogOpen} onOpenChange={setAddStudentDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Student</DialogTitle>
              <DialogDescription>
                Enter student details for MOR program
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium">Full Name *</Label>
                <Input
                  value={newStudent.fullName}
                  onChange={(e) => setNewStudent({...newStudent, fullName: e.target.value})}
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Email ID *</Label>
                <Input
                  type="email"
                  value={newStudent.emailId}
                  onChange={(e) => setNewStudent({...newStudent, emailId: e.target.value})}
                  placeholder="Enter email ID"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Contact Number *</Label>
                <Input
                  value={newStudent.contactNumber}
                  onChange={(e) => setNewStudent({...newStudent, contactNumber: e.target.value})}
                  placeholder="Enter contact number"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Date of Birth</Label>
                <Input
                  type="date"
                  value={newStudent.dateOfBirth}
                  onChange={(e) => setNewStudent({...newStudent, dateOfBirth: e.target.value})}
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Qualification</Label>
                <Input
                  value={newStudent.qualification}
                  onChange={(e) => setNewStudent({...newStudent, qualification: e.target.value})}
                  placeholder="Enter qualification"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">MOR Program</Label>
                <select
                  value={newStudent.morProgram}
                  onChange={(e) => setNewStudent({...newStudent, morProgram: e.target.value})}
                  className="w-full px-3 py-2 border rounded-md bg-background"
                >
                  <option value="">Select Program</option>
                  <option value="Research Basics">Research Basics</option>
                  <option value="Advanced Research">Advanced Research</option>
                  <option value="Applied Research">Applied Research</option>
                </select>
              </div>
              <div>
                <Label className="text-sm font-medium">MOR Level</Label>
                <select
                  value={newStudent.morLevel}
                  onChange={(e) => setNewStudent({...newStudent, morLevel: e.target.value})}
                  className="w-full px-3 py-2 border rounded-md bg-background"
                >
                  <option value="">Select Level</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
              <div>
                <Label className="text-sm font-medium">Start Date</Label>
                <Input
                  type="date"
                  value={newStudent.startDate}
                  onChange={(e) => setNewStudent({...newStudent, startDate: e.target.value})}
                />
              </div>
              <div>
                <Label className="text-sm font-medium">End Date</Label>
                <Input
                  type="date"
                  value={newStudent.endDate}
                  onChange={(e) => setNewStudent({...newStudent, endDate: e.target.value})}
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Mentor</Label>
                <Input
                  value={newStudent.mentor}
                  onChange={(e) => setNewStudent({...newStudent, mentor: e.target.value})}
                  placeholder="Enter mentor name"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Status</Label>
                <select
                  value={newStudent.status}
                  onChange={(e) => setNewStudent({...newStudent, status: e.target.value})}
                  className="w-full px-3 py-2 border rounded-md bg-background"
                >
                  <option value="Enrolled">Enrolled</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Dropped">Dropped</option>
                </select>
              </div>
              <div>
                <Label className="text-sm font-medium">Progress</Label>
                <Input
                  value={newStudent.progress}
                  onChange={(e) => setNewStudent({...newStudent, progress: e.target.value})}
                  placeholder="Enter progress (e.g., 25%)"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Assessment Score</Label>
                <Input
                  value={newStudent.assessmentScore}
                  onChange={(e) => setNewStudent({...newStudent, assessmentScore: e.target.value})}
                  placeholder="Enter assessment score"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Practical Score</Label>
                <Input
                  value={newStudent.practicalScore}
                  onChange={(e) => setNewStudent({...newStudent, practicalScore: e.target.value})}
                  placeholder="Enter practical score"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Theory Score</Label>
                <Input
                  value={newStudent.theoryScore}
                  onChange={(e) => setNewStudent({...newStudent, theoryScore: e.target.value})}
                  placeholder="Enter theory score"
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Completion Date</Label>
                <Input
                  type="date"
                  value={newStudent.completionDate}
                  onChange={(e) => setNewStudent({...newStudent, completionDate: e.target.value})}
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Certificate Issued</Label>
                <select
                  value={newStudent.certificateIssued}
                  onChange={(e) => setNewStudent({...newStudent, certificateIssued: e.target.value})}
                  className="w-full px-3 py-2 border rounded-md bg-background"
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <Label className="text-sm font-medium">Remarks</Label>
                <Input
                  value={newStudent.remarks}
                  onChange={(e) => setNewStudent({...newStudent, remarks: e.target.value})}
                  placeholder="Enter remarks"
                />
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

        {/* View Student Dialog */}
        <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Student Details</DialogTitle>
              <DialogDescription>
                Complete information about the student
              </DialogDescription>
            </DialogHeader>
            {selectedStudent && (
              <div className="space-y-6">
                {/* Personal Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium">Full Name</Label>
                        <p className="text-sm">{selectedStudent.fullName}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Email ID</Label>
                        <p className="text-sm">{selectedStudent.emailId}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Contact Number</Label>
                        <p className="text-sm">{selectedStudent.contactNumber}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Date of Birth</Label>
                        <p className="text-sm">{selectedStudent.dateOfBirth || 'N/A'}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Qualification</Label>
                        <p className="text-sm">{selectedStudent.qualification || 'N/A'}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* MOR Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">MOR Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium">MOR Program</Label>
                        <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">
                          {selectedStudent.morProgram || 'Not Assigned'}
                        </Badge>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">MOR Level</Label>
                        <Badge variant="outline" className="text-xs bg-purple-50 text-purple-700">
                          {selectedStudent.morLevel || 'Not Assigned'}
                        </Badge>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Start Date</Label>
                        <p className="text-sm">{selectedStudent.startDate || 'N/A'}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">End Date</Label>
                        <p className="text-sm">{selectedStudent.endDate || 'N/A'}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Mentor</Label>
                        <p className="text-sm">{selectedStudent.mentor || 'Not Assigned'}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Status</Label>
                        <Badge variant="outline" className={`text-xs ${getStatusColor(selectedStudent.status)}`}>
                          {selectedStudent.status || 'Enrolled'}
                        </Badge>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Progress</Label>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: selectedStudent.progress || '0%' }}
                            ></div>
                          </div>
                          <span className="text-xs text-muted-foreground">{selectedStudent.progress || '0%'}</span>
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Certificate Issued</Label>
                        <Badge variant={selectedStudent.certificateIssued === 'Yes' ? "default" : "secondary"} className="text-xs">
                          {selectedStudent.certificateIssued || 'No'}
                        </Badge>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Assessment Score</Label>
                        <p className="text-sm">{selectedStudent.assessmentScore || 'N/A'}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Practical Score</Label>
                        <p className="text-sm">{selectedStudent.practicalScore || 'N/A'}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Theory Score</Label>
                        <p className="text-sm">{selectedStudent.theoryScore || 'N/A'}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Completion Date</Label>
                        <p className="text-sm">{selectedStudent.completionDate || 'N/A'}</p>
                      </div>
                      <div className="md:col-span-2">
                        <Label className="text-sm font-medium">Remarks</Label>
                        <p className="text-sm">{selectedStudent.remarks || 'N/A'}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
            <DialogFooter>
              <Button onClick={() => setViewDialogOpen(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Search, Calendar, Clock, User, AlertCircle, CheckCircle, Plus, Upload, FileText, Download } from "lucide-react";
import Layout from "@/components/layout";
import { useToast } from "@/hooks/use-toast";
import Papa from "papaparse";

// Mock re-exam schedule data
const initialReexamSchedule = [
  {
    id: "REXAM-001",
    studentId: "12S1001",
    studentName: "Aarav Patel",
    entryType: "12th Pass",
    subject: "Engineering Mathematics",
    originalSemester: "Sem 1",
    reexamDate: "2025-03-15",
    reexamTime: "10:00 AM",
    venue: "Room A-101",
    status: "Scheduled",
    reason: "Backlog"
  },
  {
    id: "REXAM-002", 
    studentId: "12S1002",
    studentName: "Diya Sharma",
    entryType: "12th Pass",
    subject: "Applied Physics",
    originalSemester: "Sem 1",
    reexamDate: "2025-03-16",
    reexamTime: "2:00 PM",
    venue: "Room B-205",
    status: "Scheduled",
    reason: "Re-exam"
  },
  {
    id: "REXAM-003",
    studentId: "ITS2001",
    studentName: "Rahul Yadav",
    entryType: "ITI Pass",
    subject: "Mathematics",
    originalSemester: "Sem 2",
    reexamDate: "2025-03-17",
    reexamTime: "11:00 AM",
    venue: "Room C-301",
    status: "Completed",
    reason: "Backlog"
  },
  {
    id: "REXAM-004",
    studentId: "12S1008",
    studentName: "Vihaan Gupta",
    entryType: "12th Pass",
    subject: "Computer Programming",
    originalSemester: "Sem 1",
    reexamDate: "2025-03-18",
    reexamTime: "9:00 AM",
    venue: "Room A-102",
    status: "Scheduled",
    reason: "Backlog"
  },
  {
    id: "REXAM-005",
    studentId: "ITS2003",
    studentName: "Priya Kumar",
    entryType: "ITI Pass",
    subject: "Physics",
    originalSemester: "Sem 2",
    reexamDate: "2025-03-19",
    reexamTime: "3:00 PM",
    venue: "Room D-401",
    status: "Pending",
    reason: "Re-exam"
  }
];

export default function ReexamSchedulePage() {
  const [reexamSchedule, setReexamSchedule] = useState(initialReexamSchedule);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEntryType, setSelectedEntryType] = useState("all");
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);
  const [csvUploadDialogOpen, setCsvUploadDialogOpen] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [newExam, setNewExam] = useState({
    studentId: "",
    studentName: "",
    entryType: "12th Pass",
    subject: "",
    originalSemester: "Sem 1",
    reexamDate: "",
    reexamTime: "",
    venue: "",
    reason: "Backlog"
  });
  const { toast } = useToast();

  const filteredSchedule = reexamSchedule.filter((exam) => {
    const matchesSearch = 
      exam.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesEntryType = 
      selectedEntryType === "all" || 
      exam.entryType === selectedEntryType;
    
    return matchesSearch && matchesEntryType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Scheduled":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Completed":
        return "bg-green-50 text-green-700 border-green-200";
      case "Pending":
        return "bg-amber-50 text-amber-700 border-amber-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getReasonColor = (reason: string) => {
    switch (reason) {
      case "Backlog":
        return "bg-red-50 text-red-700 border-red-200";
      case "Re-exam":
        return "bg-purple-50 text-purple-700 border-purple-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const handleNotifyStudent = (exam: typeof initialReexamSchedule[0]) => {
    toast({
      title: "Notification Sent",
      description: `Re-exam notification has been sent to ${exam.studentName} for ${exam.subject}`,
    });
  };

  const handleMarkComplete = (examId: string) => {
    toast({
      title: "Status Updated",
      description: "Re-exam status has been marked as completed",
    });
  };

  const handleScheduleExam = () => {
    if (!newExam.studentId || !newExam.studentName || !newExam.subject || !newExam.reexamDate || !newExam.reexamTime || !newExam.venue) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const examId = `REXAM-${String(reexamSchedule.length + 1).padStart(3, '0')}`;
    const scheduledExam = {
      id: examId,
      ...newExam,
      status: "Scheduled"
    };

    setReexamSchedule([...reexamSchedule, scheduledExam]);
    setScheduleDialogOpen(false);
    setNewExam({
      studentId: "",
      studentName: "",
      entryType: "12th Pass",
      subject: "",
      originalSemester: "Sem 1",
      reexamDate: "",
      reexamTime: "",
      venue: "",
      reason: "Backlog"
    });

    toast({
      title: "Re-exam Scheduled",
      description: `Re-exam has been scheduled for ${newExam.studentName} - ${newExam.subject}`,
    });
  };

  const handleCsvUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.csv')) {
      toast({
        title: "Invalid File Format",
        description: "Please upload a CSV file.",
        variant: "destructive"
      });
      return;
    }

    setUploadingFile(true);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const parsedData = results.data as any[];
          const validExams: any[] = [];
          const errors: string[] = [];

          parsedData.forEach((row, index) => {
            const examData = {
              id: `REXAM-${String(reexamSchedule.length + validExams.length + 1).padStart(3, '0')}`,
              studentId: row['Student ID'] || row['studentId'] || '',
              studentName: row['Student Name'] || row['studentName'] || '',
              entryType: row['Entry Type'] || row['entryType'] || '12th Pass',
              subject: row['Subject'] || row['subject'] || '',
              originalSemester: row['Original Semester'] || row['originalSemester'] || 'Sem 1',
              reexamDate: row['Re-exam Date'] || row['reexamDate'] || '',
              reexamTime: row['Re-exam Time'] || row['reexamTime'] || '',
              venue: row['Venue'] || row['venue'] || '',
              reason: row['Reason'] || row['reason'] || 'Backlog',
              status: 'Scheduled'
            };

            // Validation
            if (!examData.studentId || !examData.studentName || !examData.subject || !examData.reexamDate || !examData.reexamTime || !examData.venue) {
              errors.push(`Row ${index + 1}: Missing required fields`);
              return;
            }

            validExams.push(examData);
          });

          if (errors.length > 0) {
            toast({
              title: "CSV Import Partially Failed",
              description: `${validExams.length} exams imported successfully. ${errors.length} rows had errors.`,
              variant: "destructive"
            });
          } else {
            toast({
              title: "CSV Import Successful",
              description: `${validExams.length} re-exams have been imported successfully.`,
            });
          }

          if (validExams.length > 0) {
            setReexamSchedule([...reexamSchedule, ...validExams]);
          }

          setCsvUploadDialogOpen(false);
        } catch (error) {
          toast({
            title: "CSV Import Failed",
            description: "There was an error processing the CSV file.",
            variant: "destructive"
          });
        } finally {
          setUploadingFile(false);
          // Reset file input
          event.target.value = '';
        }
      },
      error: (error) => {
        toast({
          title: "CSV Import Failed",
          description: "There was an error reading the CSV file.",
          variant: "destructive"
        });
        setUploadingFile(false);
        event.target.value = '';
      }
    });
  };

  const downloadSampleCsv = () => {
    const csvContent = [
      'Student ID,Student Name,Entry Type,Subject,Original Semester,Re-exam Date,Re-exam Time,Venue,Reason',
      '12S1001,John Doe,12th Pass,Engineering Mathematics,Sem 1,2025-03-15,10:00 AM,Room A-101,Backlog',
      'ITS2001,Jane Smith,ITI Pass,Applied Physics,Sem 2,2025-03-16,2:00 PM,Room B-205,Re-exam'
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reexam_schedule_sample.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: "Sample CSV Downloaded",
      description: "Sample CSV template has been downloaded.",
    });
  };

  // Stats
  const stats = {
    total: reexamSchedule.length,
    scheduled: reexamSchedule.filter(e => e.status === "Scheduled").length,
    completed: reexamSchedule.filter(e => e.status === "Completed").length,
    pending: reexamSchedule.filter(e => e.status === "Pending").length
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Re-exam Schedule</h1>
            <p className="text-muted-foreground">Manage and track re-exam schedules for students with backlogs.</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={csvUploadDialogOpen} onOpenChange={setCsvUploadDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload CSV
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Upload Re-exam Schedule CSV</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="text-sm text-muted-foreground">
                    Upload a CSV file containing re-exam schedule data. The file should include columns for:
                    Student ID, Student Name, Entry Type, Subject, Original Semester, Re-exam Date, Re-exam Time, Venue, and Reason.
                  </div>
                  <div className="flex justify-center">
                    <Button onClick={downloadSampleCsv} variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download Sample CSV
                    </Button>
                  </div>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                    <div className="space-y-2">
                      <Label htmlFor="csv-upload" className="cursor-pointer">
                        <span className="text-sm font-medium">Click to upload CSV file</span>
                        <span className="text-sm text-muted-foreground block">or drag and drop</span>
                      </Label>
                      <Input
                        id="csv-upload"
                        type="file"
                        accept=".csv"
                        onChange={handleCsvUpload}
                        className="hidden"
                        disabled={uploadingFile}
                      />
                    </div>
                    {uploadingFile && (
                      <div className="mt-4 text-sm text-blue-600">
                        Processing CSV file...
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setCsvUploadDialogOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            <Dialog open={scheduleDialogOpen} onOpenChange={setScheduleDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule New Re-exam
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Schedule New Re-exam</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="studentId">Student ID</Label>
                      <Input
                        id="studentId"
                        value={newExam.studentId}
                        onChange={(e) => setNewExam({...newExam, studentId: e.target.value})}
                        placeholder="e.g., 12S1001"
                      />
                    </div>
                    <div>
                      <Label htmlFor="studentName">Student Name</Label>
                      <Input
                        id="studentName"
                        value={newExam.studentName}
                        onChange={(e) => setNewExam({...newExam, studentName: e.target.value})}
                        placeholder="e.g., John Doe"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="entryType">Entry Type</Label>
                      <Select value={newExam.entryType} onValueChange={(value) => setNewExam({...newExam, entryType: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select entry type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="12th Pass">12th Pass</SelectItem>
                          <SelectItem value="ITI Pass">ITI Pass</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        value={newExam.subject}
                        onChange={(e) => setNewExam({...newExam, subject: e.target.value})}
                        placeholder="e.g., Mathematics"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="originalSemester">Original Semester</Label>
                      <Select value={newExam.originalSemester} onValueChange={(value) => setNewExam({...newExam, originalSemester: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select semester" />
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
                    <div>
                      <Label htmlFor="reason">Reason</Label>
                      <Select value={newExam.reason} onValueChange={(value) => setNewExam({...newExam, reason: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select reason" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Backlog">Backlog</SelectItem>
                          <SelectItem value="Re-exam">Re-exam</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="reexamDate">Re-exam Date</Label>
                      <Input
                        id="reexamDate"
                        type="date"
                        value={newExam.reexamDate}
                        onChange={(e) => setNewExam({...newExam, reexamDate: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="reexamTime">Re-exam Time</Label>
                      <Input
                        id="reexamTime"
                        type="time"
                        value={newExam.reexamTime}
                        onChange={(e) => setNewExam({...newExam, reexamTime: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="venue">Venue</Label>
                    <Input
                      id="venue"
                      value={newExam.venue}
                      onChange={(e) => setNewExam({...newExam, venue: e.target.value})}
                      placeholder="e.g., Room A-101"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setScheduleDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleScheduleExam}>
                    Schedule Re-exam
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
                  <p className="text-sm text-muted-foreground font-medium">Total Re-exams</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-blue-600">{stats.scheduled}</p>
                  <p className="text-sm text-muted-foreground font-medium">Scheduled</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-green-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
                  <p className="text-sm text-muted-foreground font-medium">Completed</p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-amber-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-amber-600">{stats.pending}</p>
                  <p className="text-sm text-muted-foreground font-medium">Pending</p>
                </div>
                <div className="h-12 w-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <AlertCircle className="h-6 w-6 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <CardTitle className="text-xl font-semibold mb-1">Re-exam Schedule List</CardTitle>
                <p className="text-sm text-muted-foreground">Manage and track all re-exam schedules</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by student, subject, or ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-full sm:w-80"
                  />
                </div>
                <Select value={selectedEntryType} onValueChange={setSelectedEntryType}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Entry Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="12th Pass">12th Pass</SelectItem>
                    <SelectItem value="ITI Pass">ITI Pass</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-gray-50 dark:bg-gray-800/50">
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Exam ID</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Student</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Subject</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Date & Time</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Venue</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Reason</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredSchedule.map((exam) => (
                    <tr key={exam.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-150">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-mono font-medium text-gray-900 dark:text-gray-100">{exam.id}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{exam.studentName}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 font-mono">{exam.studentId}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{exam.subject}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">{exam.originalSemester}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-900 dark:text-gray-100">{exam.reexamDate}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-500 dark:text-gray-400">{exam.reexamTime}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{exam.venue}</span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className={`text-xs font-medium px-2.5 py-1 ${getReasonColor(exam.reason)}`}>
                          {exam.reason}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className={`text-xs font-medium px-2.5 py-1 ${getStatusColor(exam.status)}`}>
                          {exam.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex justify-end gap-2">
                          {exam.status === "Scheduled" && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleNotifyStudent(exam)}
                              className="h-8 px-3 text-xs font-medium"
                            >
                              <AlertCircle className="h-3.5 w-3.5 mr-1.5" />
                              Notify
                            </Button>
                          )}
                          {exam.status === "Scheduled" && (
                            <Button
                              size="sm"
                              onClick={() => handleMarkComplete(exam.id)}
                              className="h-8 px-3 text-xs font-medium"
                            >
                              <CheckCircle className="h-3.5 w-3.5 mr-1.5" />
                              Complete
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredSchedule.length === 0 && (
              <div className="text-center py-16">
                <div className="text-muted-foreground">
                  <Calendar className="h-16 w-16 mx-auto mb-4 opacity-30" />
                  <p className="text-xl font-semibold mb-2">No re-exams found</p>
                  <p className="text-sm">Try adjusting your search criteria or filters</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

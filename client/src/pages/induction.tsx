import { useState, useRef } from "react";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Filter, FileDown, Upload, UserPlus, FileText } from "lucide-react";

// Type definitions
interface InductionStudent {
  id: string;
  fullName: string;
  emailId: string;
  [key: string]: any; // For other dynamic fields
}

// Mock Data
const initialInductionStudents: InductionStudent[] = [];

// Load saved data from localStorage
const loadSavedStudents = () => {
  try {
    const saved = localStorage.getItem("inductionStudents");
    return saved ? JSON.parse(saved) : initialInductionStudents;
  } catch (error) {
    console.error("Error loading saved students:", error);
    return initialInductionStudents;
  }
};

// Save data to localStorage
const saveStudents = (students: any[]) => {
  try {
    localStorage.setItem("inductionStudents", JSON.stringify(students));
  } catch (error) {
    console.error("Error saving students:", error);
  }
};

export default function InductionPage() {
  const [students, setStudents] = useState(loadSavedStudents());
  const [searchTerm, setSearchTerm] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredStudents = students.filter((student: InductionStudent) => 
    student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.emailId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalStudents = students.length;
  const completed = 0;
  const inProgress = 0;
  const pending = totalStudents;

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== "text/csv" && !file.name.endsWith(".csv")) {
      alert("Please upload a CSV file");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split("\n").filter(line => line.trim());
      
      if (lines.length < 2) {
        alert("CSV file is empty or invalid");
        return;
      }

      // Skip header row and parse data
      const newStudents = lines.slice(1).map((line, index) => {
        const [fullName, emailId, contactNumber] = line.split(",").map(field => field.trim().replace(/^"|"$/g, ''));
        
        return {
          srNo: students.length + index + 1,
          fullName: fullName || `Student ${students.length + index + 1}`,
          emailId: emailId || `student${students.length + index + 1}@email.com`,
          contactNumber: contactNumber || "+91 00000 00000"
        };
      }).filter(student => student.fullName && student.emailId);

      setStudents([...students, ...newStudents]);
      saveStudents([...students, ...newStudents]);
      alert(`Successfully imported ${newStudents.length} students`);
      
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    };

    reader.onerror = () => {
      alert("Error reading file");
    };

    reader.readAsText(file);
  };

  const downloadSampleCSV = () => {
    const csvContent = "Full Name,Email ID,Contact Number\nJohn Doe,john.doe@example.com,+91 98765 43210\nJane Smith,jane.smith@example.com,+91 98765 43211";
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "induction_sample.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const clearAllData = () => {
    if (window.confirm("Are you sure you want to delete all induction data? This action cannot be undone.")) {
      setStudents([]);
      saveStudents([]);
      alert("All data has been cleared");
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Induction Program</h1>
            <p className="text-muted-foreground">Manage student induction process and documentation.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" onClick={downloadSampleCSV}>
              <FileDown className="h-4 w-4" /> Download Sample
            </Button>
            <Button variant="outline" className="gap-2" onClick={() => fileInputRef.current?.click()}>
              <Upload className="h-4 w-4" /> Import CSV
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="hidden"
            />
            <Button variant="destructive" className="gap-2" onClick={clearAllData}>
              <FileText className="h-4 w-4" /> Clear Data
            </Button>
            <Button className="gap-2 shadow-lg shadow-primary/20">
              <UserPlus className="h-4 w-4" /> Add Student
            </Button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalStudents}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{completed}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{inProgress}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{pending}</div>
            </CardContent>
          </Card>
        </div>

        {/* Student Records Table */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <CardTitle>Student Records</CardTitle>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search by name or email..." 
                    className="pl-9" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <FileDown className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SR No</TableHead>
                  <TableHead>Full Name</TableHead>
                  <TableHead>Email ID</TableHead>
                  <TableHead>Contact Number</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student: InductionStudent) => (
                  <TableRow key={student.srNo}>
                    <TableCell>{student.srNo}</TableCell>
                    <TableCell className="font-medium">{student.fullName}</TableCell>
                    <TableCell>{student.emailId}</TableCell>
                    <TableCell>{student.contactNumber}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Edit</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

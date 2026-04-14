import { useState, useEffect } from "react";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, Download, Eye, TrendingUp, TrendingDown, Award, BookOpen, Upload } from "lucide-react";

interface Result {
  id: string;
  name: string;
  credits: number;
  internal: number;
  external: number;
  total: number;
  grade: string;
  percentage: number;
  status: string;
  semester?: string;
}

type ResultsData = {
  [key: string]: Result[];
};

// Subject data for 12th Pass (6 semesters) - Realistic academic structure
const twelfthPassResults: ResultsData = {
  "Sem 1": [
    { id: "M101", name: "English Communication", credits: 3, internal: 20, external: 80, total: 100, grade: "A+", percentage: 92, status: "Pass" },
    { id: "M102", name: "Engineering Mathematics-I", credits: 4, internal: 25, external: 100, total: 125, grade: "A", percentage: 88, status: "Pass" },
    { id: "M103", name: "Manufacturing Technology-I", credits: 4, internal: 25, external: 100, total: 125, grade: "A+", percentage: 90, status: "Pass" },
    { id: "E101", name: "Electrical and Electronics Engineering", credits: 4, internal: 25, external: 100, total: 125, grade: "A", percentage: 85, status: "Pass" },
    { id: "D101", name: "Engineering Drawing-I", credits: 3, internal: 20, external: 80, total: 100, grade: "A", percentage: 82, status: "Pass" },
  ],
  "Sem 2": [
    { id: "M201", name: "Technical Communication", credits: 3, internal: 20, external: 80, total: 100, grade: "A", percentage: 85, status: "Pass" },
    { id: "M202", name: "Engineering Mathematics-II", credits: 4, internal: 25, external: 100, total: 125, grade: "A+", percentage: 91, status: "Pass" },
    { id: "M203", name: "Manufacturing Technology-II", credits: 4, internal: 25, external: 100, total: 125, grade: "A", percentage: 87, status: "Pass" },
    { id: "E201", name: "Basic Electronics", credits: 4, internal: 25, external: 100, total: 125, grade: "B+", percentage: 78, status: "Pass" },
    { id: "D201", name: "Engineering Drawing-II", credits: 3, internal: 20, external: 80, total: 100, grade: "A", percentage: 84, status: "Pass" },
  ],
  "Sem 3": [
    { id: "M301", name: "Manufacturing Processes", credits: 4, internal: 25, external: 100, total: 125, grade: "A", percentage: 86, status: "Pass" },
    { id: "M302", name: "Material Science", credits: 4, internal: 25, external: 100, total: 125, grade: "B+", percentage: 79, status: "Pass" },
    { id: "M303", name: "Metrology and Quality Control", credits: 3, internal: 20, external: 80, total: 100, grade: "A", percentage: 83, status: "Pass" },
    { id: "M304", name: "Computer Applications", credits: 3, internal: 20, external: 80, total: 100, grade: "A+", percentage: 89, status: "Pass" },
    { id: "M305", name: "Workshop Practice", credits: 2, internal: 15, external: 60, total: 75, grade: "A", percentage: 87, status: "Pass" },
  ],
  "Sem 4": [
    { id: "M401", name: "Advanced Manufacturing", credits: 4, internal: 25, external: 100, total: 125, grade: "A", percentage: 88, status: "Pass" },
    { id: "M402", name: "Industrial Automation", credits: 4, internal: 25, external: 100, total: 125, grade: "A+", percentage: 92, status: "Pass" },
    { id: "M403", name: "Project Management", credits: 3, internal: 20, external: 80, total: 100, grade: "B+", percentage: 77, status: "Pass" },
    { id: "M404", name: "Industrial Safety", credits: 3, internal: 20, external: 80, total: 100, grade: "A", percentage: 85, status: "Pass" },
    { id: "M405", name: "Machine Design", credits: 4, internal: 25, external: 100, total: 125, grade: "A", percentage: 84, status: "Pass" },
  ],
  "Sem 5": [
    { id: "M501", name: "Robotics and Automation", credits: 4, internal: 25, external: 100, total: 125, grade: "A+", percentage: 90, status: "Pass" },
    { id: "M502", name: "CAD/CAM", credits: 4, internal: 25, external: 100, total: 125, grade: "A", percentage: 87, status: "Pass" },
    { id: "M503", name: "Industrial Engineering", credits: 3, internal: 20, external: 80, total: 100, grade: "B+", percentage: 76, status: "Pass" },
    { id: "M504", name: "Mechatronics Systems", credits: 4, internal: 25, external: 100, total: 125, grade: "A", percentage: 89, status: "Pass" },
  ],
  "Sem 6": [
    { id: "M601", name: "Advanced Mechatronics", credits: 4, internal: 25, external: 100, total: 125, grade: "A+", percentage: 91, status: "Pass" },
    { id: "M602", name: "Industrial Project", credits: 4, internal: 30, external: 120, total: 150, grade: "A", percentage: 86, status: "Pass" },
    { id: "M603", name: "Quality Engineering", credits: 3, internal: 20, external: 80, total: 100, grade: "A", percentage: 83, status: "Pass" },
    { id: "M604", name: "Production Planning", credits: 3, internal: 20, external: 80, total: 100, grade: "B+", percentage: 78, status: "Pass" },
  ]
};

// Subject data for ITI Pass (4 semesters) - Realistic ITI structure
const itiPassResults: ResultsData = {
  "Sem 1": [
    { id: "IT101", name: "Industrial Electrical", credits: 4, internal: 25, external: 100, total: 125, grade: "A", percentage: 85, status: "Pass" },
    { id: "IT102", name: "Workshop Technology", credits: 4, internal: 25, external: 100, total: 125, grade: "B+", percentage: 78, status: "Pass" },
    { id: "IT103", name: "Engineering Drawing", credits: 3, internal: 20, external: 80, total: 100, grade: "A", percentage: 82, status: "Pass" },
    { id: "IT104", name: "Basic Mathematics", credits: 3, internal: 20, external: 80, total: 100, grade: "A+", percentage: 88, status: "Pass" },
    { id: "IT105", name: "Safety Practices", credits: 2, internal: 15, external: 60, total: 75, grade: "A", percentage: 87, status: "Pass" },
  ],
  "Sem 2": [
    { id: "IT201", name: "Automobile Engine", credits: 4, internal: 25, external: 100, total: 125, grade: "A", percentage: 84, status: "Pass" },
    { id: "IT202", name: "Transmission Systems", credits: 4, internal: 25, external: 100, total: 125, grade: "B+", percentage: 76, status: "Pass" },
    { id: "IT203", name: "Vehicle Maintenance", credits: 3, internal: 20, external: 80, total: 100, grade: "A", percentage: 83, status: "Pass" },
    { id: "IT204", name: "Fuel Systems", credits: 3, internal: 20, external: 80, total: 100, grade: "A", percentage: 85, status: "Pass" },
    { id: "IT205", name: "Practical Training", credits: 2, internal: 15, external: 60, total: 75, grade: "A+", percentage: 90, status: "Pass" },
  ],
  "Sem 3": [
    { id: "IT301", name: "Advanced Engine Technology", credits: 4, internal: 25, external: 100, total: 125, grade: "A", percentage: 86, status: "Pass" },
    { id: "IT302", name: "Automotive Electronics", credits: 4, internal: 25, external: 100, total: 125, grade: "B+", percentage: 79, status: "Pass" },
    { id: "IT303", name: "Diagnostic Tools", credits: 3, internal: 20, external: 80, total: 100, grade: "A", percentage: 84, status: "Pass" },
    { id: "IT304", name: "Hybrid Vehicles", credits: 3, internal: 20, external: 80, total: 100, grade: "A+", percentage: 89, status: "Pass" },
    { id: "IT305", name: "Workshop Practice-II", credits: 2, internal: 15, external: 60, total: 75, grade: "A", percentage: 87, status: "Pass" },
  ],
  "Sem 4": [
    { id: "IT401", name: "Electric Vehicle Technology", credits: 4, internal: 25, external: 100, total: 125, grade: "A+", percentage: 90, status: "Pass" },
    { id: "IT402", name: "Introduction to IoT and Industry 4.0", credits: 4, internal: 25, external: 100, total: 125, grade: "A", percentage: 87, status: "Pass" },
    { id: "IT403", name: "Safety, Health and Environment", credits: 3, internal: 20, external: 80, total: 100, grade: "B+", percentage: 77, status: "Pass" },
    { id: "IT404", name: "Industrial Production Management", credits: 3, internal: 20, external: 80, total: 100, grade: "A", percentage: 82, status: "Pass" },
    { id: "IT405", name: "Final Project", credits: 4, internal: 30, external: 120, total: 150, grade: "A", percentage: 85, status: "Pass" },
  ]
};

export default function ResultsPage() {
  const [entryType, setEntryType] = useState("12th");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("all");
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [importedResults, setImportedResults] = useState<Result[]>([]);

  const getCurrentResults = () => {
    const results = entryType === "12th" ? twelfthPassResults : itiPassResults;
    
    let allResults: Result[] = [];
    
    // Add existing results
    if (selectedSemester === "all") {
      allResults = Object.entries(results).flatMap(([sem, resultList]) => 
        resultList.map((result: Result) => ({ ...result, semester: sem }))
      );
    } else {
      allResults = (results[selectedSemester as keyof ResultsData] || []).map((result: Result) => ({ ...result, semester: selectedSemester }));
    }
    
    // Add imported results
    const filteredImported = importedResults.filter((result: Result) => {
      if (selectedSemester === "all") return true;
      return result.semester === selectedSemester;
    });
    
    allResults = [...allResults, ...filteredImported];
    
    if (searchTerm) {
      allResults = allResults.filter((result: Result) => 
        result.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        result.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return allResults;
  };

  const filteredResults = getCurrentResults();

  const getSemesterList = () => {
    return entryType === "12th" 
      ? ["all", "Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6"]
      : ["all", "Sem 1", "Sem 2", "Sem 3", "Sem 4"];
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pass": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "Fail": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // CSV import functions
  const handleImportClick = () => {
    setImportDialogOpen(true);
  };

  const parseCSV = (text: string) => {
    const rows: string[][] = [];
    let cur = '';
    let row: string[] = [];
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (text[i + 1] === '"') { cur += '"'; i++; }
          else { inQuotes = false; }
        } else { cur += ch; }
      } else {
        if (ch === '"') { inQuotes = true; }
        else if (ch === ',') { row.push(cur); cur = ''; }
        else if (ch === '\r') { continue; }
        else if (ch === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
        else { cur += ch; }
      }
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    return rows;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      try {
        const rows = parseCSV(text);
        if (rows.length < 2) {
          alert('CSV contains no data.');
          return;
        }
        
        const headers = rows[0].map(h => h.trim().toLowerCase());
        const importedData = rows.slice(1).map((r, idx) => {
          const obj: any = {};
          for (let i = 0; i < headers.length; i++) obj[headers[i]] = (r[i] || '').trim();
          
          return {
            id: obj.id || `IMP${1000 + idx + 1}`,
            name: obj.name || obj.subject || 'Unknown',
            credits: parseInt(obj.credits) || 3,
            internal: parseInt(obj.internal) || 0,
            external: parseInt(obj.external) || 0,
            total: parseInt(obj.total) || 0,
            percentage: parseInt(obj.percentage) || 0,
            grade: obj.grade || 'N/A',
            status: obj.status || 'Pass',
            semester: obj.semester || 'Sem 1'
          } as Result;
        }).filter((s: Result) => s.name);
        
        setImportedResults(importedData);
        setImportDialogOpen(false);
        alert(`Successfully imported ${importedData.length} results.`);
      } catch (err) {
        console.error(err);
        alert('Failed to parse CSV.');
      }
    };
    reader.readAsText(file);
    e.currentTarget.value = '';
  };

  const handleDownloadResults = () => {
    let csvContent = "ID,Name,Credits,Internal,External,Total,Percentage,Grade,Semester,Status\n";
    
    filteredResults.forEach((result: Result) => {
      csvContent += `${result.id},${result.name},${result.credits},${result.internal},${result.external},${result.total},${result.percentage}%,${result.grade},${result.semester},${result.status}\n`;
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `results_${entryType}_${selectedSemester}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const calculateOverallStats = () => {
    const results = getCurrentResults();
    const totalSubjects = results.length;
    const passedSubjects = results.filter((r: Result) => r.status === "Pass").length;
    const totalCredits = results.reduce((sum, r: Result) => sum + r.credits, 0);
    const totalMarks = results.reduce((sum, r: Result) => sum + r.total, 0);
    const maxMarks = results.reduce((sum, r: Result) => sum + (r.credits * 25), 0);
    const overallPercentage = maxMarks > 0 ? (totalMarks / maxMarks * 100).toFixed(1) : "0";
    
    return { totalSubjects, passedSubjects, totalCredits, overallPercentage };
  };

  const stats = calculateOverallStats();

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Results</h1>
            <p className="text-muted-foreground">View and analyze academic results for different programs and semesters.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" onClick={handleImportClick}>
              <Upload className="h-4 w-4" /> Import Result
            </Button>
            <Button className="gap-2 shadow-lg shadow-primary/20" onClick={handleDownloadResults}>
              <Download className="h-4 w-4" /> Download Result
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Subjects</p>
                  <p className="text-2xl font-bold">{stats.totalSubjects}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-emerald-600" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Passed Subjects</p>
                  <p className="text-2xl font-bold">{stats.passedSubjects}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Credits</p>
                  <p className="text-2xl font-bold">{stats.totalCredits}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-orange-600" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Overall %</p>
                  <p className="text-2xl font-bold">{stats.overallPercentage}%</p>
                </div>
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Entry Type</label>
                <Select value={entryType} onValueChange={(value) => {
                  setEntryType(value);
                  setSelectedSemester("all");
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Entry Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12th">12th Pass (6 Semesters)</SelectItem>
                    <SelectItem value="iti">ITI Pass (4 Semesters)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Semester</label>
                <Select value={selectedSemester} onValueChange={setSelectedSemester}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Semester" />
                  </SelectTrigger>
                  <SelectContent>
                    {getSemesterList().map((sem) => (
                      <SelectItem key={sem} value={sem}>
                        {sem === "all" ? "All Semesters" : sem}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search subjects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results by Semester */}
        {selectedSemester === "all" ? (
          <div className="space-y-6">
            {Object.entries(entryType === "12th" ? twelfthPassResults : itiPassResults).map(([semester, results]) => {
              const semesterStats = {
                total: results.length,
                passed: results.filter((r: Result) => r.status === "Pass").length,
                avgPercentage: (results.reduce((sum, r: Result) => sum + r.percentage, 0) / results.length).toFixed(1)
              };
              
              return (
                <Card key={semester}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-5 w-5" />
                        {semester}
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left p-2">Subject</th>
                            <th className="text-center p-2">Credits</th>
                            <th className="text-center p-2">Internal</th>
                            <th className="text-center p-2">External</th>
                            <th className="text-center p-2">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {results.map((result: Result) => (
                            <tr key={result.id} className="border-b hover:bg-gray-50">
                              <td className="p-2 font-medium">{result.name}</td>
                              <td className="text-center p-2">{result.credits}</td>
                              <td className="text-center p-2">{result.internal}</td>
                              <td className="text-center p-2">{result.external}</td>
                              <td className="text-center p-2 font-bold">{result.total}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                {selectedSemester} - {entryType === "12th" ? "12th Pass" : "ITI Pass"}
              </CardTitle>
              <CardDescription>
                {filteredResults.length} subjects • Average: {(filteredResults.reduce((sum, r) => sum + r.percentage, 0) / filteredResults.length).toFixed(1)}%
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium">Subject ID</th>
                      <th className="text-left py-3 px-4 font-medium">Subject Name</th>
                      <th className="text-center py-3 px-4 font-medium">Credits</th>
                      <th className="text-center py-3 px-4 font-medium">Internal</th>
                      <th className="text-center py-3 px-4 font-medium">External</th>
                      <th className="text-center py-3 px-4 font-medium">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredResults.map((result: Result) => (
                      <tr key={result.id} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4 font-medium">{result.id}</td>
                        <td className="py-3 px-4">{result.name}</td>
                        <td className="text-center py-3 px-4">{result.credits}</td>
                        <td className="text-center py-3 px-4">{result.internal}</td>
                        <td className="text-center py-3 px-4">{result.external}</td>
                        <td className="text-center py-3 px-4 font-bold">{result.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Import Result Dialog */}
      <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Import Results
            </DialogTitle>
            <DialogDescription>
              Upload a CSV file containing student results to import into the system.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-muted/50 transition-colors cursor-pointer">
              <Upload className="h-8 w-8 text-muted-foreground mb-2" />
              <p className="text-sm font-medium">Click to upload or drag and drop</p>
              <p className="text-xs text-muted-foreground mt-1">CSV files only (Max 5MB)</p>
              <input
                type="file"
                accept=".csv,text/csv"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
            <div className="text-sm text-muted-foreground">
              <p className="font-medium">Expected CSV format:</p>
              <p className="text-xs">ID,Name,Credits,Internal,External,Total,Percentage,Grade,Semester,Status</p>
            </div>
            {importedResults.length > 0 && (
              <div className="text-sm">
                <p className="font-medium text-green-600">Last import successful:</p>
                <p className="text-xs text-muted-foreground">{importedResults.length} results imported</p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setImportDialogOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}

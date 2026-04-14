import { useState, useEffect, useRef } from "react";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, FileText, Upload, Calendar, Edit2, Trash2, Save, X, CheckSquare, Square } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";

// Types
interface Exam {
  id: string;
  name: string;
  type: string;
  date: string;
  status: string;
  batch?: string;
}

interface MarkEntry {
  id: string;
  student: string;
  theory: number;
  practical: number;
  total: number;
  grade: string;
}

// LocalStorage helpers
const STORAGE_KEYS = {
  EXAMS: 'academic_exams',
  MARKS: 'academic_marks'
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

export default function ExamsPage() {
  const [examList, setExamList] = useState<Exam[]>(() => 
    loadFromStorage(STORAGE_KEYS.EXAMS, [
      { id: "EX-001", name: "Sem 3 Mid-Term", type: "Internal", date: "2026-03-15", status: "Scheduled" },
      { id: "EX-002", name: "Sem 2 Final", type: "Semester", date: "2026-04-10", status: "Draft" },
      { id: "EX-003", name: "OJT Assessment 1", type: "OJT", date: "2026-02-28", status: "Completed" },
    ])
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingExam, setEditingExam] = useState<Exam | null>(null);
  const [selectedExams, setSelectedExams] = useState<string[]>([]);
  const [selectedMarks, setSelectedMarks] = useState<string[]>([]);

  // Form state for scheduling an exam
  const [examName, setExamName] = useState("");
  const [examType, setExamType] = useState("");
  const [examDate, setExamDate] = useState("");
  const [examBatch, setExamBatch] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [marksList, setMarksList] = useState<MarkEntry[]>(() => 
    loadFromStorage(STORAGE_KEYS.MARKS, [
      { student: "Aarav Patel", id: "S1001", theory: 45, practical: 38, total: 83, grade: "A" },
      { student: "Diya Sharma", id: "S1002", theory: 42, practical: 35, total: 77, grade: "B+" },
      { student: "Rohan Gupta", id: "S1003", theory: 28, practical: 30, total: 58, grade: "C" },
      { student: "Ishaan Kumar", id: "S1004", theory: 48, practical: 40, total: 88, grade: "A+" },
    ])
  );
  const { toast } = useToast();

  // Save to localStorage whenever data changes
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.EXAMS, examList);
  }, [examList]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.MARKS, marksList);
  }, [marksList]);

  // CSV parsing for marks
  function parseCSV(text: string) {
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
  }

  const handleImportClick = () => {
    fileInputRef.current?.click();
  }

  const handleFileChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      try {
        const rows = parseCSV(text);
        if (rows.length < 2) { toast({ title: 'No data', description: 'CSV contains no rows.' }); return; }
        const headers = rows[0].map(h => h.trim().toLowerCase());
        const parsed = rows.slice(1).map((r, idx) => {
          const obj: any = {};
          for (let i = 0; i < headers.length; i++) obj[headers[i]] = (r[i] || '').trim();
          const student = obj.name || `${obj.firstname || ''} ${obj.lastname || ''}`.trim();
          const id = obj.id || `S${1000 + marksList.length + idx + 1}`;
          const theory = Number(obj.theory || obj.theory_marks || obj.theory_score || 0);
          const practical = Number(obj.practical || obj.practical_marks || obj.practical_score || 0);
          const total = (isNaN(theory) ? 0 : theory) + (isNaN(practical) ? 0 : practical);
          let grade = 'F';
          if (total >= 95) grade = 'A+';
          else if (total >= 85) grade = 'A';
          else if (total >= 75) grade = 'B+';
          else if (total >= 60) grade = 'B';
          else if (total >= 50) grade = 'C';
          return { student: student || `Student ${id}`, id, theory, practical, total, grade };
        });
        setMarksList(prev => [...parsed, ...prev]);
        toast({ title: 'Imported', description: `${parsed.length} marks records imported and saved.` });
      } catch (err) {
        console.error(err);
        toast({ title: 'Error', description: 'Failed to parse CSV.' });
      }
    };
    reader.readAsText(file);
    e.currentTarget.value = '';
  }

  const handleCreateSchedule = () => {
    const name = examName.trim();
    if (!name) return;
    const id = `EX-${(examList.length + 1).toString().padStart(3, '0')}`;
    const typeLabel = examType === 'internal' ? 'Internal' : examType === 'semester' ? 'Semester' : examType === 'ojt' ? 'OJT' : (examType || 'Other');
    const batchLabel = examBatch === 'b1' ? 'Mechatronics 2025-A' : examBatch === 'b2' ? 'Automobile 2025-A' : (examBatch || 'All Batches');
    const newExam = { id, name, type: typeLabel, date: examDate || new Date().toISOString().slice(0,10), status: 'Scheduled', batch: batchLabel };
    setExamList(prev => [newExam, ...prev]);
    // reset form and close
    setExamName(''); setExamType(''); setExamDate(''); setExamBatch('');
    setDialogOpen(false);
    toast({ title: 'Success', description: 'Exam scheduled successfully.' });
  };

  const handleEditExam = (exam: Exam) => {
    setEditingExam(exam);
    setExamName(exam.name);
    setExamType(exam.type.toLowerCase());
    setExamDate(exam.date);
    setExamBatch(exam.batch === 'Mechatronics 2025-A' ? 'b1' : exam.batch === 'Automobile 2025-A' ? 'b2' : '');
    setEditDialogOpen(true);
  };

  const handleUpdateExam = () => {
    if (!editingExam || !examName.trim()) return;
    
    const typeLabel = examType === 'internal' ? 'Internal' : examType === 'semester' ? 'Semester' : examType === 'ojt' ? 'OJT' : (examType || 'Other');
    const batchLabel = examBatch === 'b1' ? 'Mechatronics 2025-A' : examBatch === 'b2' ? 'Automobile 2025-A' : (examBatch || 'All Batches');
    
    setExamList(prev => prev.map(exam => 
      exam.id === editingExam.id 
        ? { ...exam, name: examName, type: typeLabel, date: examDate, batch: batchLabel }
        : exam
    ));
    
    setEditDialogOpen(false);
    setEditingExam(null);
    setExamName(''); setExamType(''); setExamDate(''); setExamBatch('');
    toast({ title: 'Success', description: 'Exam updated successfully.' });
  };

  const handleDeleteExam = (examId: string) => {
    setExamList(prev => prev.filter(exam => exam.id !== examId));
    toast({ title: 'Success', description: 'Exam deleted successfully.' });
  };

  const handleBulkDeleteExams = () => {
    if (selectedExams.length === 0) {
      toast({ title: 'Warning', description: 'Please select exams to delete.' });
      return;
    }
    setExamList(prev => prev.filter(exam => !selectedExams.includes(exam.id)));
    setSelectedExams([]);
    toast({ title: 'Success', description: `${selectedExams.length} exam(s) deleted successfully.` });
  };

  const handleDeleteMark = (markId: string) => {
    setMarksList(prev => prev.filter(mark => mark.id !== markId));
    toast({ title: 'Success', description: 'Mark entry deleted successfully.' });
  };

  const handleBulkDeleteMarks = () => {
    if (selectedMarks.length === 0) {
      toast({ title: 'Warning', description: 'Please select marks to delete.' });
      return;
    }
    setMarksList(prev => prev.filter(mark => !selectedMarks.includes(mark.id)));
    setSelectedMarks([]);
    toast({ title: 'Success', description: `${selectedMarks.length} mark(s) deleted successfully.` });
  };

  const toggleExamSelection = (examId: string) => {
    setSelectedExams(prev => 
      prev.includes(examId) 
        ? prev.filter(id => id !== examId)
        : [...prev, examId]
    );
  };

  const toggleMarkSelection = (markId: string) => {
    setSelectedMarks(prev => 
      prev.includes(markId) 
        ? prev.filter(id => id !== markId)
        : [...prev, markId]
    );
  };

  // Open dialog when navigated from dashboard quick action
  useEffect(() => {
    const flag = localStorage.getItem('openDialog');
    if (flag === 'scheduleExam' || flag === 'uploadMarks') {
      setDialogOpen(true);
      localStorage.removeItem('openDialog');
    }
  }, []);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Exams & Marks</h1>
            <p className="text-muted-foreground">Schedule exams, upload marks, and manage results.</p>
          </div>
          <div className="flex gap-2">
            <input ref={fileInputRef} onChange={handleFileChange} type="file" accept=".csv,text/csv" style={{ display: 'none' }} />
            <Button variant="outline" className="gap-2" onClick={handleImportClick}>
              <Upload className="h-4 w-4" /> Upload Marks CSV
            </Button>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 shadow-lg shadow-primary/20">
                  <Plus className="h-4 w-4" /> Schedule Exam
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Schedule New Exam</DialogTitle>
                  <DialogDescription>Create a new examination event.</DialogDescription>
                </DialogHeader>
                <form className="grid gap-4 py-4" onSubmit={(e) => { e.preventDefault(); handleCreateSchedule(); }}>
                  <div className="space-y-2">
                    <Label>Exam Name</Label>
                    <Input placeholder="e.g. Sem 1 Final Theory" value={examName} onChange={(e) => setExamName(e.target.value)} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Type</Label>
                      <Select value={examType} onValueChange={(v) => setExamType(v)}>
                        <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="internal">Internal</SelectItem>
                          <SelectItem value="semester">Semester</SelectItem>
                          <SelectItem value="ojt">OJT Assessment</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Date</Label>
                      <Input type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Batch</Label>
                    <Select value={examBatch} onValueChange={(v) => setExamBatch(v)}>
                      <SelectTrigger><SelectValue placeholder="Select Batch" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="b1">Mechatronics 2025-A</SelectItem>
                        <SelectItem value="b2">Automobile 2025-A</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <DialogFooter>
                    <Button type="submit">Create Schedule</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
            
            {/* Edit Exam Dialog */}
            <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Exam</DialogTitle>
                  <DialogDescription>Update examination details.</DialogDescription>
                </DialogHeader>
                <form className="grid gap-4 py-4" onSubmit={(e) => { e.preventDefault(); handleUpdateExam(); }}>
                  <div className="space-y-2">
                    <Label>Exam Name</Label>
                    <Input placeholder="e.g. Sem 1 Final Theory" value={examName} onChange={(e) => setExamName(e.target.value)} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Type</Label>
                      <Select value={examType} onValueChange={(v) => setExamType(v)}>
                        <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="internal">Internal</SelectItem>
                          <SelectItem value="semester">Semester</SelectItem>
                          <SelectItem value="ojt">OJT Assessment</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Date</Label>
                      <Input type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Batch</Label>
                    <Select value={examBatch} onValueChange={(v) => setExamBatch(v)}>
                      <SelectTrigger><SelectValue placeholder="Select Batch" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="b1">Mechatronics 2025-A</SelectItem>
                        <SelectItem value="b2">Automobile 2025-A</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setEditDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Update Exam</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <Tabs defaultValue="schedule" className="space-y-4">
          <TabsList>
            <TabsTrigger value="schedule">Exam Schedule</TabsTrigger>
            <TabsTrigger value="marks">Marks Entry</TabsTrigger>
            <TabsTrigger value="results">Results & Reports</TabsTrigger>
          </TabsList>
          
          <TabsContent value="schedule" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Upcoming Exams</CardTitle>
                    <CardDescription>Scheduled examinations for all batches.</CardDescription>
                  </div>
                  {selectedExams.length > 0 && (
                    <Button variant="destructive" size="sm" onClick={handleBulkDeleteExams}>
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Selected ({selectedExams.length})
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">
                        <Checkbox
                          checked={selectedExams.length === examList.length && examList.length > 0}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedExams(examList.map(exam => exam.id));
                            } else {
                              setSelectedExams([]);
                            }
                          }}
                        />
                      </TableHead>
                      <TableHead>Exam ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {examList.map((exam) => (
                      <TableRow key={exam.id}>
                        <TableCell>
                          <Checkbox
                            checked={selectedExams.includes(exam.id)}
                            onCheckedChange={() => toggleExamSelection(exam.id)}
                          />
                        </TableCell>
                        <TableCell className="font-mono text-xs">{exam.id}</TableCell>
                        <TableCell className="font-medium">{exam.name}</TableCell>
                        <TableCell>{exam.type}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-3 w-3 text-muted-foreground" />
                            {new Date(exam.date).toLocaleDateString()}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={exam.status === 'Completed' ? 'secondary' : exam.status === 'Draft' ? 'outline' : 'default'}>
                            {exam.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="sm" onClick={() => handleEditExam(exam)}>
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleDeleteExam(exam.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="marks" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Enter Marks: Sem 3 Mid-Term</CardTitle>
                    <CardDescription>Batch: Mechatronics 2025-A</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    {selectedMarks.length > 0 && (
                      <Button variant="destructive" size="sm" onClick={handleBulkDeleteMarks}>
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete Selected ({selectedMarks.length})
                      </Button>
                    )}
                    <Button variant="secondary" size="sm">Save Draft</Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">
                        <Checkbox
                          checked={selectedMarks.length === marksList.length && marksList.length > 0}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedMarks(marksList.map(mark => mark.id));
                            } else {
                              setSelectedMarks([]);
                            }
                          }}
                        />
                      </TableHead>
                      <TableHead>Student ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead className="w-24">Theory (50)</TableHead>
                      <TableHead className="w-24">Practical (50)</TableHead>
                      <TableHead className="w-24">Total</TableHead>
                      <TableHead>Grade</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {marksList.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell>
                          <Checkbox
                            checked={selectedMarks.includes(record.id)}
                            onCheckedChange={() => toggleMarkSelection(record.id)}
                          />
                        </TableCell>
                        <TableCell className="font-mono text-xs">{record.id}</TableCell>
                        <TableCell>{record.student}</TableCell>
                        <TableCell>
                          <Input className="h-8" defaultValue={record.theory} />
                        </TableCell>
                        <TableCell>
                          <Input className="h-8" defaultValue={record.practical} />
                        </TableCell>
                        <TableCell className="font-bold">{record.total}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={record.grade.startsWith('A') ? 'bg-emerald-50 text-emerald-700' : ''}>
                            {record.grade}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" onClick={() => handleDeleteMark(record.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

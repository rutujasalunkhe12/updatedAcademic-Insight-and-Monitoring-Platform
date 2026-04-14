import React, { useState, useEffect, useMemo, useCallback, memo } from 'react';
import Layout from "@/components/layout";
import Papa from 'papaparse';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Filter, MoreHorizontal, FileDown, FileUp, Edit, Trash2, Monitor, AlertTriangle } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { getStatusColor } from "./sample-data";

// Type definitions
interface NapsItResult {
  id: string;
  studentName: string;
  rollNumber: string;
  batchName: string;
  examType: string;
  examDate: string;
  score: number;
  grade: string;
  status: string;
  center: string;
  [key: string]: any; // For dynamic subject codes and other fields
}

// LocalStorage helpers
const STORAGE_KEYS = {
  NAPS_IT_RESULTS: 'naps_it_results_data'
};

const loadFromStorage = <T,>(key: string, defaultValue: T): T => {
  try {
    let item = localStorage.getItem(key);
    if (item) {
      const parsed = JSON.parse(item);
      console.log('Data loaded from localStorage:', key, parsed);
      return parsed;
    }
    
    // Fallback to sessionStorage
    item = sessionStorage.getItem(key);
    if (item) {
      const parsed = JSON.parse(item);
      console.log('Data loaded from sessionStorage:', key, parsed);
      return parsed;
    }
    
    console.log('No data found in storage, using default:', key, defaultValue);
    return defaultValue;
  } catch (error) {
    console.error('Failed to load from storage:', error);
    return defaultValue;
  }
};

const saveToStorage = <T,>(key: string, data: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    // Also save to sessionStorage for additional persistence
    sessionStorage.setItem(key, JSON.stringify(data));
    console.log('Data saved permanently to storage:', key, data);
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
};

// Sample data with realistic PASS/FAIL/ABSENT mix and actual marks
const defaultNapsItResults: NapsItResult[] = [
  {
    id: "STU001",
    rollNumber: "2023001",
    studentName: "Rahul Kumar",
    batchName: "MECH-01",
    examType: "NAPS IT",
    examDate: "2024-03-15",
    score: 68,
    grade: "B",
    status: "PASS",
    center: "Mumbai",
    // Semester 1 - Mix of PASS/FAIL/ABSENT
    CP35101T: "65", CP35102T: "78", CP35103T: "ABSENT", CP35104T: "82", CP35105T: "55",
    // Semester 2 - Mix of PASS/FAIL/ABSENT
    CP35201T: "FAIL", CP35202T: "72", CP35203T: "ABSENT", CP35204T: "68", CP35205T: "75",
    // Semester 3 - Mix of PASS/FAIL/ABSENT
    CP35301T: "58", CP35302T: "ABSENT", CP35303T: "71", CP35304T: "FAIL", CP35305T: "63",
    // Semester 4 - Mix of PASS/FAIL/ABSENT
    CP35401T: "ABSENT", CP35402T: "69", CP35403T: "74", CP35404T: "FAIL", CP35405T: "61",
    // Semester 5 - Mix of PASS/FAIL/ABSENT
    CP35501T: "76", CP35502T: "FAIL", CP35503T: "ABSENT", CP35504T: "67", CP35505T: "70",
    // Semester 6 - Mix of PASS/FAIL/ABSENT
    CP35601T: "62", CP35602T: "ABSENT", CP35603T: "73", CP35604T: "68"
  },
  {
    id: "STU002",
    rollNumber: "2023002",
    studentName: "Priya Sharma",
    batchName: "MECH-02",
    examType: "NAPS IT",
    examDate: "2024-03-15",
    score: 72,
    grade: "B",
    status: "PASS",
    center: "Mumbai",
    // Semester 1 - Different mix
    CP35101T: "71", CP35102T: "ABSENT", CP35103T: "FAIL", CP35104T: "66", CP35105T: "79",
    // Semester 2 - Different mix
    CP35201T: "ABSENT", CP35202T: "64", CP35203T: "FAIL", CP35204T: "70", CP35205T: "75",
    // Semester 3 - Different mix
    CP35301T: "FAIL", CP35302T: "68", CP35303T: "ABSENT", CP35304T: "72", CP35305T: "65",
    // Semester 4 - Different mix
    CP35401T: "67", CP35402T: "ABSENT", CP35403T: "71", CP35404T: "63", CP35405T: "FAIL",
    // Semester 5 - Different mix
    CP35501T: "FAIL", CP35502T: "69", CP35503T: "74", CP35504T: "ABSENT", CP35505T: "68",
    // Semester 6 - Different mix
    CP35601T: "ABSENT", CP35602T: "65", CP35603T: "FAIL", CP35604T: "70"
  },
  {
    id: "STU003",
    rollNumber: "2023003",
    studentName: "Amit Patel",
    batchName: "MECH-03",
    examType: "NAPS IT",
    examDate: "2024-03-15",
    score: 45,
    grade: "F",
    status: "FAIL",
    center: "Mumbai",
    // Semester 1 - More FAIL/ABSENT mix
    CP35101T: "ABSENT", CP35102T: "FAIL", CP35103T: "45", CP35104T: "ABSENT", CP35105T: "52",
    // Semester 2 - More FAIL/ABSENT mix
    CP35201T: "FAIL", CP35202T: "ABSENT", CP35203T: "48", CP35204T: "ABSENT", CP35205T: "41",
    // Semester 3 - More FAIL/ABSENT mix
    CP35301T: "ABSENT", CP35302T: "FAIL", CP35303T: "43", CP35304T: "ABSENT", CP35305T: "39",
    // Semester 4 - More FAIL/ABSENT mix
    CP35401T: "FAIL", CP35402T: "ABSENT", CP35403T: "46", CP35404T: "ABSENT", CP35405T: "51",
    // Semester 5 - More FAIL/ABSENT mix
    CP35501T: "ABSENT", CP35502T: "FAIL", CP35503T: "42", CP35504T: "ABSENT", CP35505T: "47",
    // Semester 6 - More FAIL/ABSENT mix
    CP35601T: "FAIL", CP35602T: "ABSENT", CP35603T: "44", CP35604T: "ABSENT"
  }
];

const initialNapsItResults = loadFromStorage(STORAGE_KEYS.NAPS_IT_RESULTS, defaultNapsItResults);

function NapsItResultsPage() {
  const [napsItResults, setNapsItResults] = useState<NapsItResult[]>(initialNapsItResults);
  
  // Debug: Check if sample data is loaded
  console.log('DEBUG: napsItResults loaded:', napsItResults);
  console.log('DEBUG: initialNapsItResults:', initialNapsItResults);
  const [searchTerm, setSearchTerm] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingResult, setEditingResult] = useState<NapsItResult | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [resultToDelete, setResultToDelete] = useState<string | null>(null);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [csvFile, setCsvFile] = useState<File | null>(null);
    const [viewResultDialogOpen, setViewResultDialogOpen] = useState(false);
  const [selectedResult, setSelectedResult] = useState<NapsItResult | null>(null);

  const { toast } = useToast();

  // Save to localStorage whenever results change
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.NAPS_IT_RESULTS, napsItResults);
  }, [napsItResults]);

  // Auto-save data periodically for additional persistence
  useEffect(() => {
    const interval = setInterval(() => {
      if (napsItResults.length > 0) {
        saveToStorage(STORAGE_KEYS.NAPS_IT_RESULTS, napsItResults);
        console.log('Auto-saved data permanently:', napsItResults.length, 'students');
      }
    }, 30000); // Save every 30 seconds

    return () => clearInterval(interval);
  }, [napsItResults]);

  // Save data on page unload
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (napsItResults.length > 0) {
        saveToStorage(STORAGE_KEYS.NAPS_IT_RESULTS, napsItResults);
        console.log('Data saved on page unload:', napsItResults.length, 'students');
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [napsItResults]);

  // Form state for creating a result
  const [studentName, setStudentName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [batchName, setBatchName] = useState("");
  const [examType, setExamType] = useState("");
  const [examDate, setExamDate] = useState("");
  const [score, setScore] = useState("");
  const [grade, setGrade] = useState("");
  const [status, setStatus] = useState("");
  const [center, setCenter] = useState("");

  // Form state for editing a result
  const [editStudentName, setEditStudentName] = useState("");
  const [editRollNumber, setEditRollNumber] = useState("");
  const [editBatchName, setEditBatchName] = useState("");
  const [editExamType, setEditExamType] = useState("");
  const [editExamDate, setEditExamDate] = useState("");
  const [editScore, setEditScore] = useState("");
  const [editGrade, setEditGrade] = useState("");
  const [editStatus, setEditStatus] = useState("");
  const [editCenter, setEditCenter] = useState("");

  // Get grade based on score
  const getGrade = (score: number): string => {
    if (score >= 90) return "A+";
    if (score >= 80) return "A";
    if (score >= 70) return "B";
    if (score >= 60) return "C";
    if (score >= 50) return "D";
    return "F";
  };

  // Get status based on score
  const getStatus = (score: number): string => {
    return score >= 50 ? "PASS" : "FAIL";
  };

  // Handle view result
  const handleViewResult = (result: NapsItResult) => {
    console.log('DEBUG: View Result clicked, result data:', result);
    setSelectedResult(result);
    setViewResultDialogOpen(true);
  };

  // Export data permanently to JSON file
  const exportDataPermanently = () => {
    try {
      const dataToExport = {
        timestamp: new Date().toISOString(),
        totalStudents: napsItResults.length,
        data: napsItResults,
        exportedBy: 'NAPS Results System',
        version: '1.0'
      };

      const jsonString = JSON.stringify(dataToExport, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `naps_results_permanent_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast({ 
        title: 'Data Exported Successfully', 
        description: `${napsItResults.length} student records saved permanently to backup file.` 
      });
    } catch (error) {
      console.error('Failed to export data:', error);
      toast({ 
        title: 'Export Failed', 
        description: 'Failed to export data. Please try again.' 
      });
    }
  };

  
  // Filter results based on search term
  const filteredResults = useMemo(() => {
    return napsItResults.filter(result => {
      const matchesSearch = searchTerm === '' || 
        result.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        result.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        result.batchName.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesSearch;
    });
  }, [napsItResults, searchTerm]);

  const isNumericString = (value: string) => /^-?\d+(\.\d+)?$/.test(value.trim());

  const normalizeSubjectValue = (value: string) => {
    const trimmed = String(value || '').trim();
    if (!trimmed) return '';
    const upper = trimmed.toUpperCase();
    if (upper === 'N/A' || upper === 'NA') return 'ABSENT';
    if (['PASS', 'FAIL', 'ABSENT'].includes(upper)) {
      return upper;
    }
    return trimmed;
  };

  const getDemoStatus = useCallback((subjectCode: string) => {
    if (!selectedResult) return 'ABSENT';

    const explicitStatus = String(selectedResult[`${subjectCode}Status`] ?? '').trim();
    if (explicitStatus) {
      return normalizeSubjectValue(explicitStatus);
    }

    const raw = String(selectedResult[subjectCode] ?? '').trim();
    if (!raw) return 'ABSENT';
    if (isNumericString(raw)) {
      return Number(raw) >= 50 ? 'PASS' : 'FAIL';
    }
    return normalizeSubjectValue(raw) || 'ABSENT';
  }, [selectedResult]);

  const getSubjectMarks = useCallback((subjectCode: string) => {
    if (!selectedResult) return '';

    const explicitMarks = String(selectedResult[`${subjectCode}Marks`] ?? '').trim();
    if (explicitMarks) return explicitMarks;

    const raw = String(selectedResult[subjectCode] ?? '').trim();
    return raw;
  }, [selectedResult]);

  // Pre-computed semester data for faster rendering
  const semesterData = useMemo(() => ({
    semester1: ['CP35101T', 'CP35102T', 'CP35103T', 'CP35104T', 'CP35105T'],
    semester2: ['CP35201T', 'CP35202T', 'CP35203T', 'CP35204T', 'CP35205T'],
    semester3: ['CP35301T', 'CP35302T', 'CP35303T', 'CP35304T', 'CP35305T'],
    semester4: ['CP35401T', 'CP35402T', 'CP35403T', 'CP35404T', 'CP35405T'],
    semester5: ['CP35501T', 'CP35502T', 'CP35503T', 'CP35504T', 'CP35505T'],
    semester6: ['CP35601T', 'CP35602T', 'CP35603T', 'CP35604T']
  }), []);

  const getSemesterStatus = useCallback((semester: number): string => {
    if (!selectedResult) return '';

    const rawStatusValue = selectedResult.hasOwnProperty(`sem${semester}Status`)
      ? String(selectedResult[`sem${semester}Status`] || '')
      : '';

    if (rawStatusValue.trim() !== '') {
      return normalizeSubjectValue(rawStatusValue);
    }

    const semesterKey = `semester${semester}` as keyof typeof semesterData;
    const subjectCodes = semesterData[semesterKey] || [];
    const subjectStatuses = subjectCodes.map(code => getDemoStatus(code));

    if (subjectStatuses.some(status => status === 'FAIL')) return 'FAIL';
    if (subjectStatuses.some(status => status === 'ABSENT')) return 'ABSENT';
    if (subjectStatuses.some(status => status === 'PASS')) return 'PASS';
    return 'ABSENT';
  }, [selectedResult, semesterData, getDemoStatus]);

  const getSemesterScore = useCallback((semester: number): string => {
    if (!selectedResult) return 'N/A';

    const explicitScoreValue = selectedResult.hasOwnProperty(`sem${semester}Score`)
      ? String(selectedResult[`sem${semester}Score`] ?? '').trim()
      : '';

    if (explicitScoreValue) {
      return explicitScoreValue;
    }

    const explicitMarksValue = selectedResult.hasOwnProperty(`sem${semester}Marks`)
      ? String(selectedResult[`sem${semester}Marks`] ?? '').trim()
      : '';

    if (explicitMarksValue) {
      return explicitMarksValue;
    }

    const semesterKey = `semester${semester}` as keyof typeof semesterData;
    const numericMarks = semesterData[semesterKey]
      .map(code => String(selectedResult[code] ?? '').trim())
      .filter(isNumericString)
      .map(Number);

    if (numericMarks.length === 0) return 'N/A';
    const average = numericMarks.reduce((sum, mark) => sum + mark, 0) / numericMarks.length;
    return `${average.toFixed(1)}`;
  }, [selectedResult, semesterData]);

  // Memoized status color function for ultra-fast performance
  const getStatusColorOptimized = useCallback((status: string) => {
    switch (status) {
      case 'PASS':
        return 'bg-gradient-to-r from-green-400 to-green-600 text-white font-bold shadow-md transform transition-all duration-300 hover:scale-105';
      case 'FAIL':
        return 'bg-gradient-to-r from-red-400 to-red-600 text-white font-bold shadow-md transform transition-all duration-300 hover:scale-105';
      case 'ABSENT':
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white font-bold shadow-md transform transition-all duration-300 hover:scale-105';
      default:
        return 'bg-gradient-to-r from-gray-400 to-gray-600 text-white font-bold shadow-md transform transition-all duration-300 hover:scale-105';
    }
  }, []);

  // Optimized semester component with React.memo for ultra-fast rendering
  const SemesterCard = memo(({ 
    semesterNumber, 
    semesterNumberNumeric,
    subjectCodes, 
    getDemoStatus, 
    getStatusColorOptimized,
    getSemesterScore
  }: {
    semesterNumber: string;
    semesterNumberNumeric: number;
    subjectCodes: string[];
    getDemoStatus: (code: string) => string;
    getStatusColorOptimized: (status: string) => string;
    getSemesterScore: (semester: number) => string;
  }) => (
    <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-sm">
      <CardHeader className="bg-gradient-to-r from-blue-100 to-purple-100 pb-4 border-b">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <CardTitle className="text-lg font-bold text-purple-800 flex items-center gap-2">
            <div className="w-3 h-3 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
            Semester {semesterNumber}
          </CardTitle>
          <div className="text-sm text-slate-700 font-medium">
            Score: {getSemesterScore(semesterNumberNumeric)}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead>
              <tr className="bg-slate-100">
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Subject Code</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Marks</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {subjectCodes.map(subjectCode => {
                const rawMarks = getSubjectMarks(subjectCode);
                const subjectStatus = getDemoStatus(subjectCode);
                const isScore = isNumericString(rawMarks);
                return (
                  <tr key={subjectCode}>
                    <td className="px-4 py-3 text-left text-sm font-medium text-slate-600">{subjectCode}</td>
                    <td className="px-4 py-3 text-left text-sm font-medium text-slate-600">{isScore ? rawMarks : 'N/A'}</td>
                    <td className="px-4 py-3 text-left text-sm font-medium text-slate-600">
                      <div className={getStatusColorOptimized(subjectStatus)}>{subjectStatus}</div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  ));

  const parseCSV = (text: string) => {
    const rows = text.split('\n');
    const subjectCodeSet = new Set([
      'CP35101T', 'CP35102T', 'CP35103T', 'CP35104T', 'CP35105T',
      'CP35201T', 'CP35202T', 'CP35203T', 'CP35204T', 'CP35205T',
      'CP35301T', 'CP35302T', 'CP35303T', 'CP35304T', 'CP35305T',
      'CP35401T', 'CP35402T', 'CP35403T', 'CP35404T', 'CP35405T',
      'CP35501T', 'CP35502T', 'CP35503T', 'CP35504T', 'CP35505T',
      'CP35601T', 'CP35602T', 'CP35603T', 'CP35604T'
    ]);
    const allSubjectCodes = [
      'CP35101T', 'CP35102T', 'CP35103T', 'CP35104T', 'CP35105T',
      'CP35201T', 'CP35202T', 'CP35203T', 'CP35204T', 'CP35205T',
      'CP35301T', 'CP35302T', 'CP35303T', 'CP35304T', 'CP35305T',
      'CP35401T', 'CP35402T', 'CP35403T', 'CP35404T', 'CP35405T',
      'CP35501T', 'CP35502T', 'CP35503T', 'CP35504T', 'CP35505T',
      'CP35601T', 'CP35602T', 'CP35603T', 'CP35604T'
    ];
    const patterns = ['name', 'ticket', 'roll', 'batch', 'exam type', 'examtype', 'date', 'exam date', 'examdate', 'score', 'total', 'marks', 'grade', 'status', 'center'];

    const findField = (row: any, keys: string[]) => {
      const normalized = key.trim().toLowerCase();
      if (patterns.some(pattern => normalized.includes(pattern))) {
        return String(cell || '').trim();
      }
      return value;
    };

    return rows.map((row, rowIndex) => {
      const normalizeHeader = (key: string) => key.trim().toUpperCase().replace(/\s+/g, '');
      const result: any = {
        id: `CSV${Date.now()}${rowIndex}`,
        studentName: findField(row, ['name']),
        rollNumber: findField(row, ['ticket', 'roll']),
        batchName: findField(row, ['batch']),
        examType: findField(row, ['exam type', 'examtype']) || 'NAPS IT',
        examDate: findField(row, ['date', 'exam date', 'examdate']) || new Date().toISOString().split('T')[0],
        score: parseInt(findField(row, ['score', 'total', 'marks']) || '') || 0,
        grade: findField(row, ['grade']),
        status: normalizeSubjectValue(findField(row, ['status'])),
        center: findField(row, ['center']) || 'Mumbai'
      };

      Object.entries(row).forEach(([key, rawValue]) => {
        const normalizedKey = normalizeHeader(key);
        const rawText = String(rawValue ?? '').trim();
        const normalizedValue = normalizeSubjectValue(rawText);

        if (subjectCodeSet.has(normalizedKey)) {
          result[normalizedKey] = rawText;
          if (['PASS', 'FAIL', 'ABSENT'].includes(normalizedValue)) {
            result[`${normalizedKey}Status`] = normalizedValue;
          }
          return;
        }

        const matchingSubjectCode = allSubjectCodes.find(code => normalizedKey.startsWith(code));
        if (matchingSubjectCode) {
          const suffix = normalizedKey.slice(matchingSubjectCode.length);
          if (suffix === 'MARKS') {
            result[matchingSubjectCode] = rawText;
            result[`${matchingSubjectCode}Marks`] = rawText;
            return;
          }
          if (suffix === 'STATUS') {
            result[`${matchingSubjectCode}Status`] = normalizedValue;
            return;
          }
        }

        if (/SEM\d+STATUS/.test(normalizedKey)) {
          const semNum = normalizedKey.match(/SEM(\d+)STATUS/)?.[1];
          if (semNum) {
            if (normalizedValue) {
              result[`sem${semNum}Status`] = normalizedValue;
            }
          }
          return;
        }

        if (/SEM\d+MARKS/.test(normalizedKey)) {
          const semNum = normalizedKey.match(/SEM(\d+)MARKS/)?.[1];
          if (semNum) {
            result[`sem${semNum}Marks`] = rawValue;
          }
          return;
        }

        if (/SEM\d+SCORE/.test(normalizedKey)) {
          const semNum = normalizedKey.match(/SEM(\d+)SCORE/)?.[1];
          if (semNum) {
            result[`sem${semNum}Score`] = rawValue;
          }
          return;
        }

        if (/SEM\d+GRADE/.test(normalizedKey)) {
          const semNum = normalizedKey.match(/SEM(\d+)GRADE/)?.[1];
          if (semNum) {
            result[`sem${semNum}Grade`] = rawValue;
          }
          return;
        }
      });

      [1, 2, 3, 4, 5, 6].forEach(sem => {
        if (!result[`sem${sem}Status`]) {
          const semSubjects = allSubjectCodes.filter(code => code.includes(`35${sem}`));
          const hasFail = semSubjects.some(subject => result[subject] === 'FAIL');
          const hasAbsent = semSubjects.some(subject => result[subject] === 'ABSENT');
          const hasPass = semSubjects.some(subject => result[subject] === 'PASS');

          if (hasFail) {
            result[`sem${sem}Status`] = 'FAIL';
          } else if (hasAbsent) {
            result[`sem${sem}Status`] = 'ABSENT';
          } else if (hasPass) {
            result[`sem${sem}Status`] = 'PASS';
          }
        }
      });

      if (!result.grade) {
        result.grade = getGrade(result.score);
      }
      if (!result.status) {
        const semesterStatusValues = [1, 2, 3, 4, 5, 6]
          .map(sem => result[`sem${sem}Status`])
          .filter(Boolean) as string[];

        if (semesterStatusValues.length > 0) {
          if (semesterStatusValues.some(status => status === 'FAIL')) {
            result.status = 'FAIL';
          } else if (semesterStatusValues.some(status => status === 'ABSENT')) {
            result.status = 'ABSENT';
          } else {
            result.status = 'PASS';
          }
        } else {
          result.status = getStatus(result.score);
        }
      }

      return result;
    });
  };

  // Handle CSV import
  const handleCSVImport = () => {
    if (!csvFile) {
      toast({
        title: "No file selected",
        description: "Please select a CSV file to import.",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const importedResults = parseCSV(text);
        
        if (importedResults.length === 0) {
          toast({
            title: "Import failed",
            description: "No valid data found in the CSV file.",
            variant: "destructive",
          });
          return;
        }

        // Replace the current results with the imported CSV data
        setNapsItResults(importedResults);
        setImportDialogOpen(false);
        setCsvFile(null);
        
        toast({
          title: "Import successful",
          description: `Successfully imported ${importedResults.length} student records from CSV.`,
        });
      } catch (error) {
        toast({
          title: "Import failed",
          description: "Error parsing CSV file. Please check the format.",
          variant: "destructive",
        });
      }
    };
    
    reader.readAsText(csvFile);
  };

  // Edit result functions
  const handleEditResult = (result: NapsItResult) => {
    setEditingResult(result);
    setEditStudentName(result.studentName);
    setEditRollNumber(result.rollNumber);
    setEditBatchName(result.batchName);
    setEditExamType(result.examType);
    setEditExamDate(result.examDate);
    setEditScore(result.score.toString());
    setEditGrade(result.grade);
    setEditStatus(result.status);
    setEditCenter(result.center);
    setEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (!editingResult || !editStudentName.trim()) return;
    
    const updatedResults = napsItResults.map(result => {
      if (result.id === editingResult.id) {
        const scoreNum = parseInt(editScore);
        return {
          ...result,
          studentName: editStudentName.trim(),
          rollNumber: editRollNumber,
          batchName: editBatchName,
          examType: editExamType,
          examDate: editExamDate,
          score: scoreNum,
          grade: editGrade || getGrade(scoreNum),
          status: editStatus || getStatus(scoreNum),
          center: editCenter
        };
      }
      return result;
    });
    
    setNapsItResults(updatedResults);
    setEditDialogOpen(false);
    setEditingResult(null);
    toast({ title: 'Result Updated', description: 'NAPS result has been updated successfully.' });
  };

  const handleDeleteResult = (resultId: string) => {
    setResultToDelete(resultId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (resultToDelete) {
      const updatedResults = napsItResults.filter(result => result.id !== resultToDelete);
      setNapsItResults(updatedResults);
      setDeleteDialogOpen(false);
      setResultToDelete(null);
      toast({ title: 'Result Deleted', description: 'NAPS result has been deleted successfully.' });
    }
  };

  return (
    <Layout>
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg shadow-lg">
            <h1 className="text-4xl font-bold mb-2">NAPS Result</h1>
            <p className="text-blue-100 text-lg">Manage and view NAPS examination results</p>
          </div>
          <div className="hidden md:block">
            <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{napsItResults.length}</div>
                <div className="text-sm text-gray-600">Total Students</div>
              </div>
            </div>
          </div>
        </div>

        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 pb-4 border-b">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <CardTitle className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <div className="w-2 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                All Students Results
              </CardTitle>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-blue-500" />
                  <Input 
                    placeholder="Search by name, roll number, or batch..." 
                    className="pl-10 border-blue-200 focus:border-blue-400 focus:ring-blue-400 rounded-lg shadow-sm" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => setImportDialogOpen(true)}
                  className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 hover:from-blue-100 hover:to-purple-100 rounded-lg shadow-sm"
                >
                  <FileUp className="h-4 w-4 mr-2 text-blue-600" />
                  <span className="font-medium">Import CSV</span>
                </Button>
                <Button 
                  variant="outline" 
                  onClick={exportDataPermanently}
                  className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 hover:from-green-100 hover:to-emerald-100 rounded-lg shadow-sm"
                >
                  <FileDown className="h-4 w-4 mr-2 text-green-600" />
                  <span className="font-medium">Export Data</span>
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-blue-50 to-purple-50">
                  <TableHead className="font-bold text-blue-800 border-r">TICKET NO.</TableHead>
                  <TableHead className="font-bold text-blue-800 border-r">NAME</TableHead>
                  <TableHead className="font-bold text-blue-800 border-r">BATCH NO</TableHead>
                  <TableHead className="font-bold text-blue-800 border-r">EXAM TYPE</TableHead>
                  <TableHead className="font-bold text-blue-800 text-right">ACTIONS</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredResults.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-10 text-sm text-slate-500">
                      No results available yet. Import the latest NAPS 12th CSV data to display updated results here.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredResults.map((result) => (
                    <TableRow key={result.id} className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-200 border-b">
                      <TableCell className="font-medium text-gray-800 border-r">{result.rollNumber}</TableCell>
                      <TableCell className="font-medium text-gray-700 border-r">{result.studentName}</TableCell>
                      <TableCell className="border-r">
                        <Badge variant="outline" className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 border-blue-300 font-medium">
                          {result.batchName}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-600 border-r">{result.examType}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewResult(result)}>
                              <Monitor className="h-4 w-4 mr-2" />
                              View Result
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        
        {/* Import CSV Dialog */}
        <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Import CSV</DialogTitle>
              <DialogDescription>
                Upload a CSV file to import NAPS result data.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <FileUp className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">
                    {csvFile ? csvFile.name : "Click to select or drag and drop"}
                  </p>
                  <Input
                    type="file"
                    accept=".csv"
                    onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
                    className="hidden"
                    id="csv-file-input"
                  />
                  <Button
                    variant="outline"
                    onClick={() => document.getElementById('csv-file-input')?.click()}
                  >
                    Select CSV File
                  </Button>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setImportDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCSVImport} disabled={!csvFile}>
                Import
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        
        {/* View Result Dialog */}
        <Dialog open={viewResultDialogOpen} onOpenChange={setViewResultDialogOpen}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-gray-50 to-blue-50">
            <DialogHeader className="bg-white/95 backdrop-blur-sm border-b border-blue-200">
              <DialogTitle className="text-2xl font-bold text-blue-800 flex items-center gap-3">
                <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
                Student Academic Record
              </DialogTitle>
              <DialogDescription className="text-blue-600 text-base">
                Complete semester-wise results and performance analysis for <span className="font-bold text-purple-700">{selectedResult?.studentName}</span>
              </DialogDescription>
            </DialogHeader>
            {selectedResult && (
              <div className="space-y-6">
                {/* Student Information */}
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl shadow-2xl border border-blue-300">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse shadow-lg"></div>
                    🎓 Student Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
                      <div className="flex items-center mb-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center text-white">
                          <span className="text-2xl font-bold">🎫</span>
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-bold text-blue-700 block mb-2">📋 Roll Number</Label>
                        <p className="text-xl font-bold text-gray-900">{selectedResult.rollNumber}</p>
                      </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
                      <div className="flex items-center mb-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-blue-100 rounded-full flex items-center justify-center text-white">
                          <span className="text-2xl font-bold">👤</span>
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-bold text-blue-700 block mb-2">👤 Student Name</Label>
                        <p className="text-xl font-bold text-gray-900">{selectedResult.studentName}</p>
                      </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
                      <div className="flex items-center mb-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center text-white">
                          <span className="text-2xl font-bold">📚</span>
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-bold text-blue-700 block mb-2">📦 Batch</Label>
                        <p className="text-xl font-bold text-gray-900">{selectedResult.batchName}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Semester-wise Results */}
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-xl shadow-lg border-purple-200">
                    <h3 className="text-xl font-bold text-purple-800 flex items-center gap-2 mb-4">
                      Semester Results
                    </h3>
                  </div>
                  
                  {/* Semester 1 */}
                  <SemesterCard 
                    semesterNumber="1"
                    semesterNumberNumeric={1}
                    subjectCodes={semesterData.semester1}
                    getDemoStatus={getDemoStatus}
                    getStatusColorOptimized={getStatusColorOptimized}
                    getSemesterScore={getSemesterScore}
                  />

                  {/* Semester 2 */}
                  <SemesterCard 
                    semesterNumber="2"
                    semesterNumberNumeric={2}
                    subjectCodes={semesterData.semester2}
                    getDemoStatus={getDemoStatus}
                    getStatusColorOptimized={getStatusColorOptimized}
                    getSemesterScore={getSemesterScore}
                  />

                  {/* Semester 3 */}
                  <SemesterCard 
                    semesterNumber="3"
                    semesterNumberNumeric={3}
                    subjectCodes={semesterData.semester3}
                    getDemoStatus={getDemoStatus}
                    getStatusColorOptimized={getStatusColorOptimized}
                    getSemesterScore={getSemesterScore}
                  />

                  {/* Semester 4 */}
                  <SemesterCard 
                    semesterNumber="4"
                    semesterNumberNumeric={4}
                    subjectCodes={semesterData.semester4}
                    getDemoStatus={getDemoStatus}
                    getStatusColorOptimized={getStatusColorOptimized}
                    getSemesterScore={getSemesterScore}
                  />

                  {/* Semester 5 */}
                  <SemesterCard 
                    semesterNumber="5"
                    semesterNumberNumeric={5}
                    subjectCodes={semesterData.semester5}
                    getDemoStatus={getDemoStatus}
                    getStatusColorOptimized={getStatusColorOptimized}
                    getSemesterScore={getSemesterScore}
                  />

                  {/* Semester 6 */}
                  <SemesterCard 
                    semesterNumber="6"
                    semesterNumberNumeric={6}
                    subjectCodes={semesterData.semester6}
                    getDemoStatus={getDemoStatus}
                    getStatusColorOptimized={getStatusColorOptimized}
                    getSemesterScore={getSemesterScore}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    {[1, 2, 3, 4, 5, 6].map(sem => {
                      const semStatus = getSemesterStatus(sem);
                      const semScore = getSemesterScore(sem);
                      return (
                        <div key={`sem-status-${sem}`} className="bg-white/90 p-5 rounded-3xl shadow-lg border border-blue-100">
                          <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between gap-4">
                              <div>
                                <p className="text-sm font-semibold text-slate-600">Semester {sem} Status</p>
                                <p className="text-2xl font-bold text-slate-900 mt-2">{semStatus || 'N/A'}</p>
                              </div>
                              <Badge className={getStatusColorOptimized(semStatus)}>
                                {semStatus || 'N/A'}
                              </Badge>
                            </div>
                            <div className="text-sm text-slate-500">
                              Score: <span className="font-semibold text-slate-700">{semScore}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button onClick={() => setViewResultDialogOpen(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
};

export default NapsItResultsPage;

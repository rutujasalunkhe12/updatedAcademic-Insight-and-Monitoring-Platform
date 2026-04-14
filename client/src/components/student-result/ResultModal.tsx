import React from 'react';
import { X, Mail, Calendar, BookOpen, AlertCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SemesterCard } from './SemesterCard';
import { BacklogCard } from './BacklogCard';

interface Student {
  id: string;
  ticketNo: string;
  name: string;
  batch: string;
  email?: string;
  [key: string]: any;
}

interface ResultModalProps {
  student: Student | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({ student, isOpen, onClose }) => {
  if (!student) return null;

  // Group subjects by semester
  const semesterData = React.useMemo(() => {
    const semesters: { [key: number]: any[] } = {};
    const backlogSubjects: any[] = [];

    Object.entries(student).forEach(([key, value]) => {
      // Match subject codes like CP35101T, CP35201T, etc.
      const match = key.match(/^CP(\d{3})(\d{2})T$/);
      if (match) {
        const [, semesterNum, subjectNum] = match;
        const semester = parseInt(semesterNum) - 350; // 351 -> 1, 352 -> 2, etc.
        
        if (!semesters[semester]) {
          semesters[semester] = [];
        }

        const subject = {
          code: key,
          name: `Subject ${subjectNum}`,
          status: value?.toString().toUpperCase() || 'UNKNOWN',
          semester: semester
        };

        semesters[semester].push(subject);

        // Check if it's a backlog subject
        if (subject.status === 'FAIL' || subject.status === 'ABSENT') {
          backlogSubjects.push({
            ...subject,
            internal: 0,
            external: 0,
            total: 0,
            percentage: 0,
            grade: 'F',
            credits: 3
          });
        }
      }
    });

    return { semesters, backlogSubjects };
  }, [student]);

  const calculateSemesterStatus = (subjects: any[]) => {
    return subjects.some(s => s.status === 'FAIL' || s.status === 'ABSENT') ? 'FAIL' : 'PASS';
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-2xl font-bold text-gray-900">
            Student Result Dashboard
          </DialogTitle>
          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-gray-100 transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </DialogHeader>

        <div className="space-y-6">
          {/* Student Information Card */}
          <Card className="bg-yellow-50 border-yellow-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="h-5 w-5 text-yellow-600" />
                Student Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">Student ID</label>
                  <p className="font-semibold text-gray-900">{student.ticketNo}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">Name</label>
                  <p className="font-semibold text-gray-900">{student.name}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">Email</label>
                  <p className="font-semibold text-gray-900 flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    {student.email || `${student.ticketNo.toLowerCase()}@college.edu`}
                  </p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">Batch</label>
                  <p className="font-semibold text-gray-900">{student.batch}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">Entry Type</label>
                  <p className="font-semibold text-gray-900">12th Pass</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">Current Semester</label>
                  <p className="font-semibold text-gray-900 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Semester {Math.max(...Object.keys(semesterData.semesters).map(Number), 0)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Backlog Subjects */}
          {semesterData.backlogSubjects.length > 0 && (
            <Card className="bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <AlertCircle className="h-5 w-5 text-red-600" />
                  Backlog Subjects ({semesterData.backlogSubjects.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {semesterData.backlogSubjects.map((subject, index) => (
                    <BacklogCard key={index} subject={subject} />
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Semester-wise Results */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Semester-wise Results</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(semesterData.semesters)
                .sort(([a], [b]) => Number(a) - Number(b))
                .map(([semester, subjects]) => (
                  <SemesterCard
                    key={semester}
                    semester={Number(semester)}
                    subjects={subjects}
                    status={calculateSemesterStatus(subjects)}
                  />
                ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

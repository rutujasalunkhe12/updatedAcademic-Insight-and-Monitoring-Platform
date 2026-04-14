import React, { useState } from 'react';
import { CSVUploader } from '@/components/student-result/CSVUploader';
import { StudentTable } from '@/components/student-result/StudentTable';
import { ResultModal } from '@/components/student-result/ResultModal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, Users, FileText, TrendingUp } from 'lucide-react';

interface Student {
  id: string;
  ticketNo: string;
  name: string;
  batch: string;
  email?: string;
  [key: string]: any;
}

export default function StudentResultsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDataLoaded = (data: any[]) => {
    const processedStudents = data.map((row, index) => ({
      id: `student-${index}`,
      ticketNo: row['Ticket No'] || row['ticketNo'] || row['ID'] || '',
      name: row['Name'] || row['name'] || '',
      batch: row['Batch'] || row['batch'] || '',
      email: row['Email'] || row['email'] || '',
      ...row
    })).filter(student => student.ticketNo && student.name);

    setStudents(processedStudents);
  };

  const handleViewResult = (student: Student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  // Calculate statistics
  const stats = {
    total: students.length,
    passed: students.filter(student => {
      return !Object.entries(student)
        .filter(([key]) => key.startsWith('CP') && key.includes('T'))
        .some(([, value]) => {
          const status = value?.toString().toUpperCase();
          return status === 'FAIL' || status === 'ABSENT';
        });
    }).length,
    failed: students.filter(student => {
      return Object.entries(student)
        .filter(([key]) => key.startsWith('CP') && key.includes('T'))
        .some(([, value]) => {
          const status = value?.toString().toUpperCase();
          return status === 'FAIL' || status === 'ABSENT';
        });
    }).length
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Student Result Management System
            </h1>
            <p className="text-lg text-gray-600">
              Upload CSV files and view detailed student results
            </p>
          </div>

          {/* Statistics Cards */}
          {students.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Users className="h-8 w-8 text-blue-600 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-blue-600">Total Students</p>
                      <p className="text-2xl font-bold text-blue-900">{stats.total}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <TrendingUp className="h-8 w-8 text-green-600 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-green-600">Passed</p>
                      <p className="text-2xl font-bold text-green-900">{stats.passed}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-red-50 border-red-200">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <FileText className="h-8 w-8 text-red-600 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-red-600">Failed</p>
                      <p className="text-2xl font-bold text-red-900">{stats.failed}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-purple-50 border-purple-200">
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <GraduationCap className="h-8 w-8 text-purple-600 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-purple-600">Pass Rate</p>
                      <p className="text-2xl font-bold text-purple-900">
                        {stats.total > 0 ? Math.round((stats.passed / stats.total) * 100) : 0}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Main Content */}
        {students.length === 0 ? (
          <CSVUploader onDataLoaded={handleDataLoaded} />
        ) : (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Student Results
                </CardTitle>
              </CardHeader>
              <CardContent>
                <StudentTable 
                  students={students} 
                  onViewResult={handleViewResult} 
                />
              </CardContent>
            </Card>

            {/* Upload More Button */}
            <div className="text-center">
              <CSVUploader onDataLoaded={handleDataLoaded} />
            </div>
          </div>
        )}

        {/* Result Modal */}
        <ResultModal
          student={selectedStudent}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </div>
  );
}

import React, { useState, useMemo } from 'react';
import { Search, Filter, Eye, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Student {
  id: string;
  ticketNo: string;
  name: string;
  batch: string;
  email?: string;
  [key: string]: any;
}

interface StudentTableProps {
  students: Student[];
  onViewResult: (student: Student) => void;
}

export const StudentTable: React.FC<StudentTableProps> = ({ students, onViewResult }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'passed' | 'failed'>('all');

  const filteredStudents = useMemo(() => {
    let filtered = students;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(student =>
        student.ticketNo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.batch?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(student => {
        const hasFailOrAbsent = Object.entries(student)
          .filter(([key]) => key.startsWith('CP') && key.includes('T'))
          .some(([, value]) => {
            const status = value?.toString().toUpperCase();
            return status === 'FAIL' || status === 'ABSENT';
          });
        
        return filterStatus === 'failed' ? hasFailOrAbsent : !hasFailOrAbsent;
      });
    }

    return filtered;
  }, [students, searchTerm, filterStatus]);

  const handleExportCSV = () => {
    const csvContent = [
      ['Ticket No', 'Name', 'Batch', 'Status'],
      ...filteredStudents.map(student => [
        student.ticketNo || '',
        student.name || '',
        student.batch || '',
        Object.entries(student)
          .filter(([key]) => key.startsWith('CP') && key.includes('T'))
          .some(([, value]) => {
            const status = value?.toString().toUpperCase();
            return status === 'FAIL' || status === 'ABSENT';
          }) ? 'Failed' : 'Passed'
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'student_results.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <CardTitle className="text-xl font-bold text-gray-900">
            Student Results ({filteredStudents.length})
          </CardTitle>
          
          <Button
            onClick={handleExportCSV}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by Ticket No, Name, or Batch..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={filterStatus} onValueChange={(value: any) => setFilterStatus(value)}>
            <SelectTrigger className="w-full sm:w-40">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Students</SelectItem>
              <SelectItem value="passed">Passed Only</SelectItem>
              <SelectItem value="failed">Failed Only</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-3 font-semibold text-gray-900">Ticket No</th>
                <th className="text-left p-3 font-semibold text-gray-900">Name</th>
                <th className="text-left p-3 font-semibold text-gray-900">Batch</th>
                <th className="text-left p-3 font-semibold text-gray-900">Status</th>
                <th className="text-center p-3 font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student, index) => {
                const hasFailOrAbsent = Object.entries(student)
                  .filter(([key]) => key.startsWith('CP') && key.includes('T'))
                  .some(([, value]) => {
                    const status = value?.toString().toUpperCase();
                    return status === 'FAIL' || status === 'ABSENT';
                  });

                return (
                  <tr key={student.id || index} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="p-3 font-medium text-gray-900">{student.ticketNo}</td>
                    <td className="p-3 text-gray-700">{student.name}</td>
                    <td className="p-3 text-gray-700">{student.batch}</td>
                    <td className="p-3">
                      <Badge
                        variant={hasFailOrAbsent ? "destructive" : "default"}
                        className={hasFailOrAbsent ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}
                      >
                        {hasFailOrAbsent ? 'Failed' : 'Passed'}
                      </Badge>
                    </td>
                    <td className="p-3 text-center">
                      <Button
                        onClick={() => onViewResult(student)}
                        variant="outline"
                        size="sm"
                        className="flex items-center gap-2 mx-auto"
                      >
                        <Eye className="h-4 w-4" />
                        View Result
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredStudents.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No students found</p>
              <p className="text-gray-400 text-sm mt-1">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

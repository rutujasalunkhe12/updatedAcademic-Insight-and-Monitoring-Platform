import React from 'react';
import { BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Subject {
  code: string;
  name: string;
  status: string;
  semester: number;
}

interface SemesterCardProps {
  semester: number;
  subjects: Subject[];
  status: string;
}

export const SemesterCard: React.FC<SemesterCardProps> = ({ semester, subjects, status }) => {
  const getStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'PASS':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'FAIL':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'ABSENT':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'PASS':
        return '✓';
      case 'FAIL':
        return '✗';
      case 'ABSENT':
        return '-';
      default:
        return '?';
    }
  };

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200 border-2">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            <span className="text-lg font-bold">Semester {semester}</span>
          </div>
          <Badge
            className={`${
              status === 'PASS' 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            } font-semibold`}
          >
            {status}
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-2">
        <div className="text-sm text-gray-600 mb-3">
          {subjects.length} subject{subjects.length !== 1 ? 's' : ''}
        </div>
        
        <div className="space-y-2">
          {subjects.map((subject, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-2 rounded-lg border ${getStatusColor(
                subject.status
              )}`}
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-semibold">
                  {getStatusIcon(subject.status)}
                </span>
                <div>
                  <div className="text-sm font-medium">{subject.name}</div>
                  <div className="text-xs text-gray-600">{subject.code}</div>
                </div>
              </div>
              
              <Badge
                variant="outline"
                className={`text-xs font-medium ${getStatusColor(subject.status)}`}
              >
                {subject.status}
              </Badge>
            </div>
          ))}
        </div>

        {/* Semester Summary */}
        <div className="mt-4 pt-3 border-t">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Semester Status:</span>
            <Badge
              className={`${
                status === 'PASS' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              } font-semibold`}
            >
              {status}
            </Badge>
          </div>
          
          {status === 'FAIL' && (
            <div className="mt-2 text-xs text-red-600">
              {subjects.filter(s => s.status === 'FAIL' || s.status === 'ABSENT').length} 
              {' '}subject{subjects.filter(s => s.status === 'FAIL' || s.status === 'ABSENT').length !== 1 ? 's' : ''} need attention
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

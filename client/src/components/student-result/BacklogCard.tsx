import React from 'react';
import { AlertTriangle, BookOpen } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Subject {
  code: string;
  name: string;
  status: string;
  semester: number;
  internal: number;
  external: number;
  total: number;
  percentage: number;
  grade: string;
  credits: number;
}

interface BacklogCardProps {
  subject: Subject;
}

export const BacklogCard: React.FC<BacklogCardProps> = ({ subject }) => {
  return (
    <Card className="border-2 border-red-200 bg-red-50 hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <div>
              <h4 className="font-semibold text-gray-900 text-sm">
                {subject.name}
              </h4>
              <p className="text-xs text-gray-600 font-mono">
                {subject.code}
              </p>
            </div>
          </div>
          
          <Badge className="bg-red-100 text-red-800 border-red-200 text-xs font-semibold">
            {subject.status}
          </Badge>
        </div>

        <div className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-600">Semester:</span>
            <span className="font-medium">{subject.semester}</span>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Internal:</span>
              <span className="font-medium">{subject.internal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">External:</span>
              <span className="font-medium">{subject.external}</span>
            </div>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Total:</span>
            <span className="font-medium">{subject.total}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Percentage:</span>
            <span className="font-medium">{subject.percentage}%</span>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Grade:</span>
              <span className="font-medium text-red-600 font-bold">{subject.grade}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Credits:</span>
              <span className="font-medium">{subject.credits}</span>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-red-200">
          <div className="flex items-center justify-center">
            <Badge className="bg-red-600 text-white text-xs">
              Backlog Subject
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

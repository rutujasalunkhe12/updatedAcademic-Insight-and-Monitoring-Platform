import React, { useCallback } from 'react';
import { Upload, FileText } from 'lucide-react';
import Papa from 'papaparse';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

interface CSVUploaderProps {
  onDataLoaded: (data: any[]) => void;
}

export const CSVUploader: React.FC<CSVUploaderProps> = ({ onDataLoaded }) => {
  const { toast } = useToast();

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.csv')) {
      toast({
        title: "Invalid File",
        description: "Please upload a CSV file.",
        variant: "destructive",
      });
      return;
    }

    Papa.parse(file, {
      complete: (result) => {
        if (result.data && result.data.length > 0) {
          const processedData = result.data.filter((row: any) => 
            row && Object.values(row).some(val => val && val.toString().trim() !== '')
          );
          
          onDataLoaded(processedData);
          
          toast({
            title: "Success",
            description: `Successfully loaded ${processedData.length} student records.`,
          });
        } else {
          toast({
            title: "No Data",
            description: "The CSV file is empty or invalid.",
            variant: "destructive",
          });
        }
      },
      header: true,
      skipEmptyLines: true,
      error: (error) => {
        toast({
          title: "Parse Error",
          description: `Error parsing CSV: ${error.message}`,
          variant: "destructive",
        });
      },
    });

    // Reset file input
    event.target.value = '';
  }, [onDataLoaded, toast]);

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent className="p-6">
        <div className="flex flex-col items-center space-y-4">
          <div className="p-4 bg-blue-50 rounded-full">
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
          
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900">Upload Student Results</h3>
            <p className="text-sm text-gray-600 mt-1">
              Upload a CSV file with student result data
            </p>
          </div>

          <div className="w-full">
            <label htmlFor="csv-upload" className="cursor-pointer">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 hover:bg-blue-50 transition-colors">
                <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  CSV files only
                </p>
              </div>
              <input
                id="csv-upload"
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          <div className="text-xs text-gray-500 text-center">
            <p>Expected format: Ticket No, Name, Batch, Subject Codes...</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

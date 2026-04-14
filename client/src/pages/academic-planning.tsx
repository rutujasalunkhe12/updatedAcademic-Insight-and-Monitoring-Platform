import { useState, useEffect } from "react";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Plus, Edit, Trash2, BookOpen, Clock, CheckCircle } from "lucide-react";

// Type definitions
interface Subject {
  id: string;
  name: string;
  type: string;
  credits: number;
  hours: number;
  status: string;
}

interface SubjectsBySemester {
  [semester: string]: Subject[];
}

// Subject data for 12th Pass (6 semesters)
const twelfthPassSubjects: SubjectsBySemester = {
  "Sem 1": [
    { id: "M101", name: "English Communication", type: "Core", credits: 3, hours: 45, status: "Active" },
    { id: "M102", name: "Engg. Math", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "M103", name: "Mfg. Tech-I", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "E101", name: "Electrical And Electronics", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "D101", name: "Engg. Drawing-I", type: "Core", credits: 3, hours: 45, status: "Active" },
  ],
  "Sem 2": [
    { id: "P201", name: "Modern Shopfloor Practices", type: "Practical", credits: 3, hours: 90, status: "Active" },
    { id: "E201", name: "Analog Electronics", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "E202", name: "Digital Electronics", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "Q101", name: "Metrology", type: "Core", credits: 3, hours: 45, status: "Active" },
    { id: "C101", name: "Basics of Computers", type: "Core", credits: 3, hours: 45, status: "Active" },
  ],
  "Sem 3": [
    { id: "E301", name: "Industrial Electrical", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "M201", name: "Material Tech", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "S101", name: "Sensors And Transducers", type: "Core", credits: 3, hours: 45, status: "Active" },
    { id: "P301", name: "PCB Design", type: "Practical", credits: 3, hours: 45, status: "Active" },
    { id: "C201", name: "CNC Tech", type: "Core", credits: 4, hours: 60, status: "Active" },
  ],
  "Sem 4": [
    { id: "C301", name: "Comp. Programming", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "E302", name: "Industrial Electronics", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "M301", name: "Mechanical Drive System", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "M302", name: "Microcontrollers And Applications", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "J101", name: "Jigs And Fixtures", type: "Practical", credits: 3, hours: 45, status: "Active" },
  ],
  "Sem 5": [
    { id: "A101", name: "Automotion in Manual", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "P501", name: "PIC", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "V101", name: "Electric Vehicle", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "H101", name: "Pneumatics And Hydraulics", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "A102", name: "Additive Manufacturing", type: "Practical", credits: 3, hours: 45, status: "Active" },
  ],
  "Sem 6": [
    { id: "R101", name: "Intro to Robotics", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "I101", name: "Intro To IoT And Industry 4.0", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "S201", name: "Safety, Health And Environment", type: "Core", credits: 3, hours: 45, status: "Active" },
    { id: "P601", name: "Industrial Production Management", type: "Core", credits: 4, hours: 60, status: "Active" },
  ]
};

// Subject data for ITI Pass (4 semesters)
const itiPassSubjects: SubjectsBySemester = {
  "Sem 1": [
    { id: "IT101", name: "Industrial Electrical", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "IT102", name: "Material Tech", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "IT103", name: "Sensors And Transducers", type: "Core", credits: 3, hours: 45, status: "Active" },
    { id: "IT104", name: "PCB Design", type: "Practical", credits: 3, hours: 45, status: "Active" },
    { id: "IT105", name: "CNC Tech", type: "Core", credits: 4, hours: 60, status: "Active" },
  ],
  "Sem 2": [
    { id: "IT201", name: "Comp. Programming", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "IT202", name: "Industrial Electronics", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "IT203", name: "Mechanical Drive System", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "IT204", name: "Microcontrollers And Applications", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "IT205", name: "Jigs And Fixtures", type: "Practical", credits: 3, hours: 45, status: "Active" },
  ],
  "Sem 3": [
    { id: "IT301", name: "Automotion in Manual", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "IT302", name: "PIC", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "IT303", name: "Electric Vehicle", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "IT304", name: "Pneumatics And Hydraulics", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "IT305", name: "Additive Manufacturing", type: "Practical", credits: 3, hours: 45, status: "Active" },
  ],
  "Sem 4": [
    { id: "IT401", name: "Intro to Robotics", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "IT402", name: "Intro To IoT And Industry 4.0", type: "Core", credits: 4, hours: 60, status: "Active" },
    { id: "IT403", name: "Safety, Health And Environment", type: "Core", credits: 3, hours: 45, status: "Active" },
    { id: "IT404", name: "Industrial Production Management", type: "Core", credits: 4, hours: 60, status: "Active" },
  ]
};

export default function AcademicPlanningPage() {
  const [entryType, setEntryType] = useState("12th");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("all");

  const getCurrentSubjects = (): Subject[] => {
    const subjects = entryType === "12th" ? twelfthPassSubjects : itiPassSubjects;
    return subjects[selectedSemester] || [];
  };

  const filteredSubjects = getCurrentSubjects().filter((subject: Subject) =>
    subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    subject.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getSemesterList = () => {
    return entryType === "12th" 
      ? ["all", "Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6"]
      : ["all", "Sem 1", "Sem 2", "Sem 3", "Sem 4"];
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "Pending": return "bg-amber-100 text-amber-800 border-amber-200";
      case "Completed": return "bg-blue-100 text-blue-800 border-blue-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Core": return "bg-blue-50 text-blue-700 border-blue-200";
      case "Practical": return "bg-green-50 text-green-700 border-green-200";
      case "Soft Skills": return "bg-purple-50 text-purple-700 border-purple-200";
      default: return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Academic Planning</h1>
            <p className="text-muted-foreground">Manage subjects and curriculum for different programs and semesters.</p>
          </div>
          <Button className="gap-2 shadow-lg shadow-primary/20">
            <Plus className="h-4 w-4" /> Add Subject
          </Button>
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

        {/* Subjects by Semester */}
        {selectedSemester === "all" ? (
          <div className="space-y-6">
            {Object.entries(entryType === "12th" ? twelfthPassSubjects : itiPassSubjects).map(([semester, subjects]) => (
              <Card key={semester}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    {semester}
                  </CardTitle>
                  <CardDescription>
                    {subjects.length} subjects * {subjects.reduce((sum: number, s: Subject) => sum + s.credits, 0)} total credits
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {subjects.map((subject) => (
                      <div key={subject.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold">{subject.name}</h4>
                          <div className="flex gap-2">
                            <Badge variant="outline" className={getTypeColor(subject.type)}>
                              {subject.type}
                            </Badge>
                            <Badge variant="outline" className={getStatusColor(subject.status)}>
                              {subject.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground space-y-1">
                          <div className="flex items-center gap-2">
                            <Clock className="h-3 w-3" />
                            {subject.hours} hours
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-3 w-3" />
                            {subject.credits} credits
                          </div>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" variant="outline" className="gap-1">
                            <Edit className="h-3 w-3" /> Edit
                          </Button>
                          <Button size="sm" variant="outline" className="gap-1 text-destructive">
                            <Trash2 className="h-3 w-3" /> Delete
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                {selectedSemester} - {entryType === "12th" ? "12th Pass" : "ITI Pass"}
              </CardTitle>
              <CardDescription>
                {filteredSubjects.length} subjects * {filteredSubjects.reduce((sum: number, s: Subject) => sum + s.credits, 0)} total credits
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredSubjects.map((subject) => (
                  <div key={subject.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold">{subject.name}</h4>
                      <div className="flex gap-2">
                        <Badge variant="outline" className={getTypeColor(subject.type)}>
                          {subject.type}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(subject.status)}>
                          {subject.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3" />
                        {subject.hours} hours
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3" />
                        {subject.credits} credits
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline" className="gap-1">
                        <Edit className="h-3 w-3" /> Edit
                      </Button>
                      <Button size="sm" variant="outline" className="gap-1 text-destructive">
                        <Trash2 className="h-3 w-3" /> Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}

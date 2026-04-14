import { useState, useEffect } from "react";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Filter, MoreHorizontal, FileDown, Edit, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

// LocalStorage helpers
const STORAGE_KEYS = {
  BATCHES: 'batches_data'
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

// Mock Data
const defaultBatches = [
  { id: "B001", name: "Mechatronics 2025-A", branch: "Mechatronics", type: "12th Pass", semester: "Sem 3", trainer: "Rajesh Kumar", students: 48, status: "Active", academicPlanning: "Completed", result: "85%" },
  { id: "B002", name: "Automobile 2025-A", branch: "Automobile", type: "ITI Pass", semester: "Sem 2", trainer: "Amit Singh", students: 50, status: "Active", academicPlanning: "In Progress", result: "78%" },
  { id: "B003", name: "Mechatronics 2024-B", branch: "Mechatronics", type: "12th Pass", semester: "Sem 4", trainer: "Priya Sharma", students: 45, status: "Active", academicPlanning: "Completed", result: "92%" },
  { id: "B004", name: "Automobile 2024-B", branch: "Automobile", type: "ITI Pass", semester: "Sem 4", trainer: "Suresh Patil", students: 42, status: "Active", academicPlanning: "Pending", result: "N/A" },
  { id: "B005", name: "Mechatronics 2026-A", branch: "Mechatronics", type: "12th Pass", semester: "Sem 1", trainer: "Unassigned", students: 0, status: "Planned", academicPlanning: "Not Started", result: "N/A" },
];

const initialBatches = loadFromStorage(STORAGE_KEYS.BATCHES, defaultBatches);

// Force update localStorage with new structure if missing fields
const updatedBatches = initialBatches.map(batch => ({
  ...batch,
  academicPlanning: batch.academicPlanning || 'Not Started',
  result: batch.result || 'N/A'
}));

// Save updated structure to localStorage
saveToStorage(STORAGE_KEYS.BATCHES, updatedBatches);

export default function BatchesPage() {
  const [batches, setBatches] = useState(updatedBatches);
  const [searchTerm, setSearchTerm] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingBatch, setEditingBatch] = useState<any>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [batchToDelete, setBatchToDelete] = useState<string | null>(null);

  const { toast } = useToast();

  // Save to localStorage whenever batches change
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.BATCHES, batches);
  }, [batches]);

  // Form state for creating a batch
  const [name, setName] = useState("");
  const [branchVal, setBranchVal] = useState("");
  const [entryType, setEntryType] = useState("");
  const [semester, setSemester] = useState("");
  const [capacity, setCapacity] = useState(50);
  const [trainer, setTrainer] = useState("");

  // Form state for editing a batch
  const [editName, setEditName] = useState("");
  const [editBranchVal, setEditBranchVal] = useState("");
  const [editEntryType, setEditEntryType] = useState("");
  const [editSemester, setEditSemester] = useState("");
  const [editCapacity, setEditCapacity] = useState(50);
  const [editTrainer, setEditTrainer] = useState("");

  // Get available semesters based on entry type
  const getAvailableSemesters = (type: string) => {
    if (type === "12th") {
      return ["Sem 1", "Sem 2", "Sem 3", "Sem 4"];
    } else if (type === "iti") {
      return ["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6"];
    }
    return [];
  };

  // Get available semesters for create form
  const getCreateFormSemesters = () => {
    if (entryType === "12th") {
      return ["Sem 1", "Sem 2", "Sem 3", "Sem 4"];
    } else if (entryType === "iti") {
      return ["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6"];
    }
    return [];
  };

  // Edit batch functions
  const handleEditBatch = (batch: any) => {
    setEditingBatch(batch);
    setEditName(batch.name);
    setEditBranchVal(batch.branch === 'Mechatronics' ? 'mech' : batch.branch === 'Automobile' ? 'auto' : '');
    setEditEntryType(batch.type === '12th Pass' ? '12th' : batch.type === 'ITI Pass' ? 'iti' : '');
    setEditSemester(batch.semester);
    setEditCapacity(batch.students + 50); // Approximate capacity
    setEditTrainer(batch.trainer === 'Rajesh Kumar' ? 't1' : batch.trainer === 'Amit Singh' ? 't2' : batch.trainer === 'Priya Sharma' ? 't3' : '');
    setEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (!editingBatch || !editName.trim()) return;
    
    const updatedBatches = batches.map(batch => {
      if (batch.id === editingBatch.id) {
        const branchLabel = editBranchVal === 'mech' ? 'Mechatronics' : editBranchVal === 'auto' ? 'Automobile' : (editBranchVal || batch.branch);
        const entryLabel = editEntryType === '12th' ? '12th Pass' : editEntryType === 'iti' ? 'ITI Pass' : (editEntryType || batch.type);
        const trainerLabel = editTrainer === 't1' ? 'Rajesh Kumar' : editTrainer === 't2' ? 'Amit Singh' : editTrainer === 't3' ? 'Priya Sharma' : (editTrainer || batch.trainer);
        
        return {
          ...batch,
          name: editName.trim(),
          branch: branchLabel,
          type: entryLabel,
          semester: editSemester,
          trainer: trainerLabel,
          capacity: editCapacity,
          academicPlanning: batch.academicPlanning || 'Not Started',
          result: batch.result || 'N/A'
        };
      }
      return batch;
    });
    
    setBatches(updatedBatches);
    setEditDialogOpen(false);
    setEditingBatch(null);
    toast({ title: 'Batch Updated', description: 'Batch has been updated successfully.' });
    // localStorage will be automatically updated by useEffect
  };

  const handleDeleteBatch = (batchId: string) => {
    setBatchToDelete(batchId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (batchToDelete) {
      const updatedBatches = batches.filter(batch => batch.id !== batchToDelete);
      setBatches(updatedBatches);
      saveToStorage(STORAGE_KEYS.BATCHES, updatedBatches); // Force immediate save
      setDeleteDialogOpen(false);
      setBatchToDelete(null);
      toast({ title: 'Batch Deleted', description: 'Batch has been deleted successfully.' });
    }
  };

  const filteredBatches = batches.filter(batch => 
    batch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    batch.branch.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Open dialog when navigated from the dashboard quick action
  useEffect(() => {
    const flag = localStorage.getItem('openDialog');
    if (flag === 'createBatch') {
      setDialogOpen(true);
      localStorage.removeItem('openDialog');
    }
  }, []);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Batch Management</h1>
            <p className="text-muted-foreground">Create and manage student batches, assign trainers, and track capacity.</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 shadow-lg shadow-primary/20">
                <Plus className="h-4 w-4" /> Create New Batch
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Create New Batch</DialogTitle>
                <DialogDescription>
                  Enter the details for the new batch. Click save when you're done.
                </DialogDescription>
              </DialogHeader>
              <form className="grid gap-4 py-4" onSubmit={(e) => { e.preventDefault(); }}>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">Name</Label>
                  <Input id="name" placeholder="e.g. Mechatronics 2026-B" className="col-span-3" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="branch" className="text-right">Branch</Label>
                  <Select value={branchVal} onValueChange={(v) => setBranchVal(v)}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select Branch" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mech">Mechatronics</SelectItem>
                      <SelectItem value="auto">Automobile Mfg Tech</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="type" className="text-right">Entry Type</Label>
                  <Select value={entryType} onValueChange={(v) => {
                    setEntryType(v);
                    setSemester(""); // Reset semester when entry type changes
                  }}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select Entry Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12th">12th Pass (4 Semesters)</SelectItem>
                      <SelectItem value="iti">ITI Pass (6 Semesters)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="semester" className="text-right">Semester</Label>
                  <Select value={semester} onValueChange={setSemester} disabled={!entryType}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select Semester" />
                    </SelectTrigger>
                    <SelectContent>
                      {getCreateFormSemesters().map((sem) => (
                        <SelectItem key={sem} value={sem}>{sem}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="capacity" className="text-right">Capacity</Label>
                  <Input id="capacity" type="number" value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="trainer" className="text-right">Trainer</Label>
                  <Select value={trainer} onValueChange={(v) => setTrainer(v)}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Assign Trainer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="t1">Rajesh Kumar</SelectItem>
                      <SelectItem value="t2">Amit Singh</SelectItem>
                      <SelectItem value="t3">Priya Sharma</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </form>
              <DialogFooter>
                <Button type="button" onClick={() => {
                  // basic validation
                  const batchName = name.trim();
                  if (!batchName) return;
                  const id = `B00${batches.length + 1}`;
                  const branchLabel = branchVal === 'mech' ? 'Mechatronics' : branchVal === 'auto' ? 'Automobile' : (branchVal || 'Unknown');
                  const entryLabel = entryType === '12th' ? '12th Pass' : entryType === 'iti' ? 'ITI Pass' : (entryType || 'Unknown');
                  const trainerLabel = trainer === 't1' ? 'Rajesh Kumar' : trainer === 't2' ? 'Amit Singh' : trainer === 't3' ? 'Priya Sharma' : (trainer || 'Unassigned');
                  const newBatch = { id, name: batchName, branch: branchLabel, type: entryLabel, semester, trainer: trainerLabel, students: 0, status: 'Planned', academicPlanning: 'Not Started', result: 'N/A' };
                  setBatches(prev => [newBatch, ...prev]);
                  // localStorage will be automatically updated by useEffect
                  // reset form
                  setName(''); setBranchVal(''); setEntryType(''); setSemester(''); setCapacity(50); setTrainer('');
                  setDialogOpen(false);
                  // mark TODO completed
                  
                }}>Create Batch</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <CardTitle>All Batches</CardTitle>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search batches..." 
                    className="pl-9" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <FileDown className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Batch ID</TableHead>
                  <TableHead>Batch Name</TableHead>
                  <TableHead>Branch</TableHead>
                  <TableHead>Entry Type</TableHead>
                  <TableHead>Semester</TableHead>
                  <TableHead>Trainer</TableHead>
                  <TableHead>Students</TableHead>
                  <TableHead>Academic Planning</TableHead>
                  <TableHead>Result</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBatches.map((batch) => (
                  <TableRow key={batch.id}>
                    <TableCell className="font-medium">{batch.id}</TableCell>
                    <TableCell>{batch.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 hover:bg-blue-50 border-blue-200">
                        {batch.branch}
                      </Badge>
                    </TableCell>
                    <TableCell>{batch.type}</TableCell>
                    <TableCell>{batch.semester}</TableCell>
                    <TableCell>{batch.trainer}</TableCell>
                    <TableCell>{batch.students} / 50</TableCell>
                    <TableCell>
                      <Badge 
                        variant={batch.academicPlanning === 'Completed' ? 'default' : batch.academicPlanning === 'In Progress' ? 'secondary' : 'outline'}
                        className={batch.academicPlanning === 'Completed' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : batch.academicPlanning === 'In Progress' ? 'bg-amber-100 text-amber-800 border-amber-200' : ''}
                      >
                        {batch.academicPlanning}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-bold">{batch.result}</TableCell>
                    <TableCell>
                      <Badge className={batch.status === 'Active' ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-amber-500 hover:bg-amber-600'}>
                        {batch.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEditBatch(batch)}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Batch
                          </DropdownMenuItem>
                          <DropdownMenuItem>Manage Students</DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-destructive"
                            onClick={() => handleDeleteBatch(batch.id)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Edit Batch Dialog */}
        <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Edit Batch</DialogTitle>
              <DialogDescription>
                Update batch details. Click save when you're done.
              </DialogDescription>
            </DialogHeader>
            <form className="grid gap-4 py-4" onSubmit={(e) => { e.preventDefault(); handleSaveEdit(); }}>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-name" className="text-right">Name</Label>
                <Input id="edit-name" value={editName} onChange={(e) => setEditName(e.target.value)} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-branch" className="text-right">Branch</Label>
                <Select value={editBranchVal} onValueChange={(v) => setEditBranchVal(v)}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select Branch" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mech">Mechatronics</SelectItem>
                    <SelectItem value="auto">Automobile Mfg Tech</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-type" className="text-right">Entry Type</Label>
                <Select value={editEntryType} onValueChange={(v) => {
                  setEditEntryType(v);
                  setEditSemester(""); // Reset semester when entry type changes
                }}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select Entry Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12th">12th Pass (4 Semesters)</SelectItem>
                    <SelectItem value="iti">ITI Pass (6 Semesters)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-semester" className="text-right">Semester</Label>
                <Select value={editSemester} onValueChange={setEditSemester} disabled={!editEntryType}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select Semester" />
                  </SelectTrigger>
                  <SelectContent>
                    {getAvailableSemesters(editEntryType).map((sem) => (
                      <SelectItem key={sem} value={sem}>{sem}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-capacity" className="text-right">Capacity</Label>
                <Input id="edit-capacity" type="number" value={editCapacity} onChange={(e) => setEditCapacity(Number(e.target.value))} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-trainer" className="text-right">Trainer</Label>
                <Select value={editTrainer} onValueChange={(v) => setEditTrainer(v)}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Assign Trainer" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="t1">Rajesh Kumar</SelectItem>
                    <SelectItem value="t2">Amit Singh</SelectItem>
                    <SelectItem value="t3">Priya Sharma</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </form>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setEditDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="button" onClick={handleSaveEdit}>
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete Batch</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete this batch? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={confirmDelete}>
                Delete Batch
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}

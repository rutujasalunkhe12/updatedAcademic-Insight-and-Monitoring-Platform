import { useState } from "react";
import Layout from "@/components/layout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const initialCertificates = [
  {
    id: "CERT-2025-001",
    student: "Rahul Verma",
    type: "Diploma Completion",
    date: "2025-06-15",
    status: "Issued",
  },
  {
    id: "CERT-2025-002",
    student: "Sneha Gupta",
    type: "OJT Completion",
    date: "2025-05-20",
    status: "Issued",
  },
  {
    id: "CERT-2025-003",
    student: "Amit Shah",
    type: "Merit Certificate",
    date: "2025-04-10",
    status: "Pending",
  },
];

export default function CertificatesPage() {
  const [certificates] = useState(initialCertificates);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const filteredCertificates = certificates.filter((cert) =>
    cert.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cert.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const generateCertificate = (cert: typeof initialCertificates[0]) => {
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>${cert.student} Certificate</title>
</head>
<body style="font-family:Arial;text-align:center;padding:50px;">
<h1>Certificate of ${cert.type}</h1>
<p>This is proudly presented to</p>
<h2>${cert.student}</h2>
<p>Date: ${cert.date}</p>
<p>ID: ${cert.id}</p>
</body>
</html>
`;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${cert.student}_${cert.id}.html`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Downloaded",
      description: `Certificate for ${cert.student} downloaded successfully.`,
    });
  };

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Certificates</h1>

        <Card>
          <CardHeader>
            <CardTitle>Issued Certificates</CardTitle>

            <div className="relative w-64 mt-4">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search student..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardHeader>

          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredCertificates.map((cert) => (
                  <TableRow key={cert.id}>
                    <TableCell>{cert.id}</TableCell>
                    <TableCell>{cert.student}</TableCell>
                    <TableCell>{cert.type}</TableCell>
                    <TableCell>{cert.date}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          cert.status === "Issued"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {cert.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        onClick={() => generateCertificate(cert)}
                        disabled={cert.status !== "Issued"}
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}


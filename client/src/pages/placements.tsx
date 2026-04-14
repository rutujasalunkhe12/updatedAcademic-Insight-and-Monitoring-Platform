import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Briefcase, Users, Plus, ExternalLink, MapPin } from "lucide-react";

// Mock Data
const partners = [
  { id: 1, name: "Tata Motors", location: "Pune", roles: ["Assembly Trainee", "Quality Inspector"], hired: 12, status: "Hiring" },
  { id: 2, name: "Maruti Suzuki", location: "Gurgaon", roles: ["Production Associate"], hired: 8, status: "Closed" },
  { id: 3, name: "Bosch", location: "Bangalore", roles: ["Mechatronics Technician"], hired: 5, status: "Interviewing" },
  { id: 4, name: "Mahindra & Mahindra", location: "Nashik", roles: ["Line Operator"], hired: 15, status: "Hiring" },
];

export default function PlacementsPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Placement Cell</h1>
            <p className="text-muted-foreground">Manage hiring partners, job drives, and student placements.</p>
          </div>
          <Button className="gap-2 shadow-lg shadow-primary/20">
            <Plus className="h-4 w-4" /> Add Partner
          </Button>
        </div>

        <Tabs defaultValue="partners" className="space-y-4">
          <TabsList>
            <TabsTrigger value="partners">Hiring Partners</TabsTrigger>
            <TabsTrigger value="students">Student Status</TabsTrigger>
            <TabsTrigger value="drives">Recruitment Drives</TabsTrigger>
          </TabsList>
          
          <TabsContent value="partners" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {partners.map((partner) => (
                <Card key={partner.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                    <div className="space-y-1">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Building2 className="h-5 w-5 text-primary" />
                        {partner.name}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {partner.location}
                      </CardDescription>
                    </div>
                    <Badge variant={partner.status === 'Hiring' ? 'default' : partner.status === 'Closed' ? 'secondary' : 'outline'}>
                      {partner.status}
                    </Badge>
                  </CardHeader>
                  <CardContent className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium flex items-center gap-2">
                        <Briefcase className="h-3 w-3 text-muted-foreground" /> Open Roles
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {partner.roles.map(role => (
                          <Badge key={role} variant="outline" className="text-xs font-normal">
                            {role}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Students Hired</span>
                      <span className="font-bold flex items-center gap-1">
                        <Users className="h-3 w-3" /> {partner.hired}
                      </span>
                    </div>
                  </CardContent>
                  <CardFooter className="border-t bg-muted/10 p-4">
                    <Button variant="ghost" size="sm" className="w-full text-xs gap-1">
                      View Details <ExternalLink className="h-3 w-3" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="students">
            <Card>
              <CardContent className="p-8 text-center text-muted-foreground">
                <p>Student placement status list will appear here.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

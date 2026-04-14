import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import AuthPage from "@/pages/auth";
import BatchesPage from "@/pages/batches";
import StudentsPage from "@/pages/students";
import AttendancePage from "@/pages/attendance";
import ExamsPage from "@/pages/exams";
import PerformancePage from "@/pages/performance";
import PlacementsPage from "@/pages/placements";
import StudentDashboard from "@/pages/student-dashboard";
import CertificatesPage from "@/pages/certificates";
import AcademicPlanningPage from "@/pages/academic-planning";
import ResultsPage from "@/pages/results";
import ReexamSchedulePage from "@/pages/reexam-schedule";
import StudentPortalPage from "@/pages/student-portal";
import InductionPage from "@/pages/induction";
import FSTPage from "@/pages/fst";
import MORPage from "@/pages/mor";
import NapsItResultsPage from "@/pages/naps-it-results";
import StudentResultsPage from "@/pages/student-results";

function Router() {
  return (
    <Switch>
      <Route path="/" component={AuthPage} />
      <Route path="/auth" component={AuthPage} />
      
      {/* Admin Routes */}
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/student-portal" component={StudentPortalPage} />
      <Route path="/batches" component={BatchesPage} />
      <Route path="/naps-it-results" component={NapsItResultsPage} />
      <Route path="/student-results" component={StudentResultsPage} />
      <Route path="/students" component={StudentsPage} />
      <Route path="/attendance" component={AttendancePage} />
      <Route path="/exams" component={ExamsPage} />
      <Route path="/performance" component={PerformancePage} />
      <Route path="/academic-planning" component={AcademicPlanningPage} />
      <Route path="/training" component={InductionPage} />
      <Route path="/training/induction" component={InductionPage} />
      <Route path="/training/fst" component={FSTPage} />
      <Route path="/training/mor" component={MORPage} />
      <Route path="/results" component={ResultsPage} />
      <Route path="/placements" component={PlacementsPage} />
      <Route path="/certificates" component={CertificatesPage} />
      <Route path="/reexam-schedule" component={ReexamSchedulePage} />
      
      {/* Student Routes */}
      <Route path="/student/dashboard" component={StudentDashboard} />
      <Route path="/student/attendance" component={StudentDashboard} />
      <Route path="/student/subjects" component={StudentDashboard} />
      <Route path="/student/results" component={StudentDashboard} />
      <Route path="/student/placements" component={StudentDashboard} />
      <Route path="/student/certificates" component={CertificatesPage} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

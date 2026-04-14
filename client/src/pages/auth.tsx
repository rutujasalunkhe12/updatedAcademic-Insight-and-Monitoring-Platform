import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { GraduationCap, Lock, User, Briefcase, Users, Download } from "lucide-react";

export default function AuthPage() {
  const [, setLocation] = useLocation();
  const [role, setRole] = useState<"admin" | "student">("admin");
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    // Simulate login delay
    setTimeout(() => {
      setIsLoading(false);
      
      // Check login restrictions based on role
      if (role === "admin") {
        if (email === "admin@institute.edu" && password === "admin123") {
          setLocation("/dashboard");
        } else {
          setError("Invalid credentials for Homepage Admin. Use admin@institute.edu with admin123");
        }
      } else if (role === "student") {
        if (email === "student@example.com" && password === "student") {
          setLocation("/student/dashboard");
        } else {
          setError("Invalid credentials for Homepage Student. Use student@example.com with student");
        }
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Hero */}
      <div className="hidden lg:flex flex-col justify-between bg-primary p-12 text-primary-foreground relative overflow-hidden">
        <div className="z-10">
          <div className="flex items-center gap-2 mb-8">
            <GraduationCap className="h-8 w-8" />
            <span className="text-2xl font-bold font-heading">Tech Institute ERP</span>
          </div>
          <h1 className="text-5xl font-bold font-heading mb-6 leading-tight">
            Empowering the Next Generation of Engineers
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-md">
            Comprehensive academic management for Mechatronics and Automobile Manufacturing Technology programs.
          </p>
        </div>
        
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 -mr-24 -mt-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        
        <div className="z-10 text-sm text-primary-foreground/60">
          © 2026 Tech Institute. All rights reserved.
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex items-center justify-center p-8 bg-muted/20">
        <Card className="w-full max-w-md shadow-xl border-none">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center">Welcome back</CardTitle>
            <CardDescription className="text-center">
              Select your role and sign in to your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">
                {error}
              </div>
            )}
            <div className="grid grid-cols-2 gap-2 mb-6">
              {[
                { id: "admin", icon: Lock, label: "Homepage Admin" },
                { id: "student", icon: User, label: "Homepage Student" },
              ].map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRole(r.id as any)}
                  className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all ${
                    role === r.id 
                      ? "bg-primary text-primary-foreground border-primary shadow-md" 
                      : "bg-background hover:bg-muted text-muted-foreground hover:text-foreground border-input"
                  }`}
                >
                  <r.icon className="h-5 w-5 mb-1" />
                  <span className="text-[10px] font-medium uppercase">{r.label}</span>
                </button>
              ))}
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="m@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <a href="#" className="text-xs text-primary hover:underline">
                    Forgot password?
                  </a>
                </div>
                <Input 
                  id="password" 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign in"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-2 text-center text-sm text-muted-foreground">
            <div className="text-xs">
              Protected by reCAPTCHA and subject to the Privacy Policy and Terms of Service.
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

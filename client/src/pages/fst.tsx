import { useState, useEffect, useRef } from "react";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Search, Filter, MoreHorizontal, FileDown, Upload, UserPlus, Download, Eye, CalendarCheck, Award, Users, FileText, CheckCircle, XCircle, Clock, FileSpreadsheet, Zap, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import * as Papa from 'papaparse';

// Define FST interface
interface FSTStudent {
  id: string;
  srNo: number;
  name: string;
  grade: string;
  date: string;
  duration: string;
  programName: string;
}

const generateFSTData = () => {
  return [];
};

// Helper function to extract current localStorage data and save it to the code
// Run this function in browser console to extract your uploaded data
const extractAndSaveData = () => {
  const engineData = localStorage.getItem('fstEngineShopData');
  const paintData = localStorage.getItem('fstPaintShopData');
  
  if (engineData) {
    const parsedEngineData = JSON.parse(engineData);
    console.log('=== ENGINE SHOP DATA ===');
    console.log('const sampleEngineShopData: FSTStudent[] = [');
    parsedEngineData.forEach((student: any, index: number) => {
      console.log(`  {`);
      console.log(`    id: 'FST-ENGINE-${index + 1}',`);
      console.log(`    srNo: ${student.srNo},`);
      console.log(`    name: '${student.name}',`);
      console.log(`    grade: '${student.grade}',`);
      console.log(`    date: '${student.date}',`);
      console.log(`    duration: '${student.duration || '3 Months'}',`);
      console.log(`    programName: '${student.programName || 'FST Program'}'`);
      console.log(`  }${index < parsedEngineData.length - 1 ? ',' : ''}`);
    });
    console.log('];');
  }
  
  if (paintData) {
    const parsedPaintData = JSON.parse(paintData);
    console.log('=== PAINT SHOP DATA ===');
    console.log('const samplePaintShopData: FSTStudent[] = [');
    parsedPaintData.forEach((student: any, index: number) => {
      console.log(`  {`);
      console.log(`    id: 'FST-PAINT-${index + 1}',`);
      console.log(`    srNo: ${student.srNo},`);
      console.log(`    name: '${student.name}',`);
      console.log(`    grade: '${student.grade}',`);
      console.log(`    date: '${student.date}',`);
      console.log(`    duration: '${student.duration || '3 Months'}',`);
      console.log(`    programName: '${student.programName || 'FST Program'}'`);
      console.log(`  }${index < parsedPaintData.length - 1 ? ',' : ''}`);
    });
    console.log('];');
  }
};

// Helper function to reset and renumber Engine Shop students
// Run this function in browser console to fix P.no numbering
const resetEngineShopNumbers = () => {
  const engineData = localStorage.getItem('fstEngineShopData');
  if (engineData) {
    const parsedData = JSON.parse(engineData);
    const renumberedData = parsedData.map((student: any, index: number) => ({
      ...student,
      srNo: index + 1,
      id: `FST-ENGINE-${index + 1}`
    }));
    localStorage.setItem('fstEngineShopData', JSON.stringify(renumberedData));
    console.log('Engine Shop P.no reset to:', renumberedData.map((s: any) => ({ name: s.name, srNo: s.srNo })));
    window.location.reload();
  } else {
    console.log('No Engine Shop data found in localStorage');
  }
};

// Make this function available globally
if (typeof window !== 'undefined') {
  (window as any).resetEngineShopNumbers = resetEngineShopNumbers;
  (window as any).extractAndSaveData = extractAndSaveData;
}

// Placeholder data - replace with your actual data using extractAndSaveData() function
// Real Engine Shop data - permanently saved
const sampleEngineShopData: FSTStudent[] = [
  { id: 'FST-ENGINE-1', srNo: 1, name: 'Phapade Sunny Balasaheb', grade: 'TEMP', date: '5 Jan to 7 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-2', srNo: 2, name: 'Aditya Anil Chalke', grade: 'TEMP', date: '5 Jan to 7 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-3', srNo: 3, name: 'Mayur Ashokrao Thorat', grade: 'TEMP', date: '5 Jan to 7 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-4', srNo: 4, name: 'Shubham Panduran Dhapar', grade: 'TEMP', date: '5 Jan to 7 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-5', srNo: 5, name: 'Shivaji Gajanad Thernkar', grade: 'TEMP', date: '5 Jan to 7 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-6', srNo: 6, name: 'Lokesh Shubhash Sarode', grade: 'TEMP', date: '5 Jan to 7 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-7', srNo: 7, name: 'Mayur Babasaheb Kamble', grade: 'TEMP', date: '5 Jan to 7 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-8', srNo: 8, name: 'Shaikh Husain', grade: 'TEMP', date: '5 Jan to 7 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-9', srNo: 9, name: 'Pushpendra Patel', grade: 'TEMP', date: '5 Jan to 7 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-10', srNo: 10, name: 'Mahammad Rijwan', grade: 'TEMP', date: '5 Jan to 7 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-11', srNo: 11, name: 'Saurabh Pramod Zilte', grade: 'JTA', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-12', srNo: 12, name: 'Sarthak Dilip Jabare', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-13', srNo: 13, name: 'Hrutik Bhaurao Dohe', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-14', srNo: 14, name: 'Rohul Sawant', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-15', srNo: 15, name: 'Mahesh Sundar Kale', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-16', srNo: 16, name: 'Nilesh Raghunath Sable', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-17', srNo: 17, name: 'Mahesh Prabhakar Shirke', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-18', srNo: 18, name: 'Samir Nasir Sayyad', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-19', srNo: 19, name: 'Jotiba Rajendra More', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-20', srNo: 20, name: 'Omkar Pramod Deshmukh', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-21', srNo: 21, name: 'Mandar Kamalakar Takawale', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-22', srNo: 22, name: 'Vaibhav Ganesh Shinde', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-23', srNo: 23, name: 'Sabodh Kumar', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-24', srNo: 24, name: 'Dattaraj Tanawade', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-25', srNo: 25, name: 'Anurag Kushalwad', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-26', srNo: 26, name: 'Satish Kumar', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-27', srNo: 27, name: 'Sudarshan Chavan', grade: 'TEMP', date: '7 Jan to 9 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-28', srNo: 28, name: 'SAKSHI BALAJI CHINCHOLE', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-29', srNo: 29, name: 'YAMINI VIKASRAO GAYKI', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-30', srNo: 30, name: 'TEJASWINI HIRENDRA SURYAWANSHI', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-31', srNo: 31, name: 'MAYURI SATHISH AABILPURE', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-32', srNo: 32, name: 'TANUJA CHANDRAKANT PATIL', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-33', srNo: 33, name: 'RAHUL DINKAR PATIL', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-34', srNo: 34, name: 'SAYYAD JUBER AHEMAD', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-35', srNo: 35, name: 'CHHAGAN ANIL BURAKULE', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-36', srNo: 36, name: 'GOPAL  KONDU PANDE', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-37', srNo: 37, name: 'SHIVPRASAD GAJANAN HADE', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-38', srNo: 38, name: 'SAGAR RAVINDRA ISHI', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-39', srNo: 39, name: 'KAPIL GOPAL MANE', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-40', srNo: 40, name: 'HARSHAL SANJAY BAGALE', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-41', srNo: 41, name: 'RAM SHRIKISAN BACHATE', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-42', srNo: 42, name: 'VIJAY TEJRAO DAMODAR', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-43', srNo: 43, name: 'KIRAN JAGANNATH JADHAV', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-44', srNo: 44, name: 'KARAN YASHVANT SUWARE', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-45', srNo: 45, name: 'ABHISHEK PRAKASH KHARAT', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-46', srNo: 46, name: 'RUSHIKESH SANTOSH DESHATWAR', grade: 'Temp', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-47', srNo: 47, name: 'Sahil Said Nandkar', grade: 'JTA', date: '9 Jan to 12 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-48', srNo: 48, name: 'Akash Pradeep Sontakke', grade: 'NAPS TRAINEE', date: '10 Jan to 13 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-49', srNo: 49, name: 'Atish Sandip Gaikwad', grade: 'NAPS TRAINEE', date: '10 Jan to 13 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-50', srNo: 50, name: 'Sahil Hamid Shaikh', grade: 'NAPS TRAINEE', date: '10 Jan to 13 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-51', srNo: 51, name: 'Sachin Laxman Rathod', grade: 'NAPS TRAINEE', date: '10 Jan to 13 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-52', srNo: 52, name: 'Om Tanaji Shinde', grade: 'NAPS TRAINEE', date: '10 Jan to 13 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-53', srNo: 53, name: 'Siddharth Rohit Jadhav', grade: 'NAPS TRAINEE', date: '10 Jan to 13 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-54', srNo: 54, name: 'Sanket Gorakshnath Gawate', grade: 'NAPS TRAINEE', date: '10 Jan to 13 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-55', srNo: 55, name: 'Deepak Rasure', grade: 'TEMP', date: '10 Jan to 13 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-56', srNo: 56, name: 'Omkar Suryawanshi', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-57', srNo: 57, name: 'Shivkant Janardhan Zaire', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-58', srNo: 58, name: 'Aditya Babhule', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-59', srNo: 59, name: 'Atharv Tipte', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-60', srNo: 60, name: 'Vijay Phadtare', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-61', srNo: 61, name: 'Shirihari Neware', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-62', srNo: 62, name: 'Krishna Wale', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-63', srNo: 63, name: 'Shubham Kasare', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-64', srNo: 64, name: 'Anis Khalira', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-65', srNo: 65, name: 'Ramhari Shinde', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-66', srNo: 66, name: 'Adesh Biradar', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-67', srNo: 67, name: 'Ajan Kazi', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-68', srNo: 68, name: 'Roshan Pahurkar', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-69', srNo: 69, name: 'Karan Pahurkar', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-70', srNo: 70, name: 'Sanchit Mile', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-71', srNo: 71, name: 'Vinay Kumar Velma', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-72', srNo: 72, name: 'Aditya Sunil Mohite', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-73', srNo: 73, name: 'Bramesh Ambadas Butale', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-74', srNo: 74, name: 'Siddaram Syegadi', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-75', srNo: 75, name: 'Rupesh Raut', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-76', srNo: 76, name: 'Nikhil Jagtap', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-77', srNo: 77, name: 'Rushikesh Patil', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-78', srNo: 78, name: 'Rohit Chavan', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-79', srNo: 79, name: 'Kiran Pawar', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-80', srNo: 80, name: 'Pravin Kshirsagar', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-81', srNo: 81, name: 'SHRIKANT NAMDEO SHRIRSAT', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-82', srNo: 82, name: 'ROHIT SANJAY PAWAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-83', srNo: 83, name: 'GOPAL LAHU POUL', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-84', srNo: 84, name: 'SANDIP ANNASO KAMBLE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-85', srNo: 85, name: 'SHUBHAM CHHATRAGUN JORWAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-86', srNo: 86, name: 'SANTOSH CHANDRAKANT KOLI', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-87', srNo: 87, name: 'SHRIKANT SHANKAR KALE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-88', srNo: 88, name: 'Ramchandra baban madhurwad', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-89', srNo: 89, name: 'Yash Wankhade', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-90', srNo: 90, name: 'NAYAN MANIK WAGHMARE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-91', srNo: 91, name: 'SANDIP ANNASO KAMBLE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-92', srNo: 92, name: 'SIDDHANT SATISH JADHAV', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-93', srNo: 93, name: 'SUSHANT SURYAKANT GHORPADE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-94', srNo: 94, name: 'OMKAR VIKAS PAWASKAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-95', srNo: 95, name: 'KAPIL SANJAY GADAGE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-96', srNo: 96, name: 'ABHISHEK RAOSAHEB GAWARE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-97', srNo: 97, name: 'SHREYASH SHUDDHODHAN INGOLE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-98', srNo: 98, name: 'RAMAKANT ACHYUT SAGARE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-99', srNo: 99, name: 'PRANAV DEEPAK DAKE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-100', srNo: 100, name: 'SIDHESH DIPAK DESAI', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-101', srNo: 101, name: 'ANIKET MALAPPA BANNE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-102', srNo: 102, name: 'RANJIT SUBHASH THITE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-103', srNo: 103, name: 'ABDULRAHMAN NABILAI TAMBOLI', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-104', srNo: 104, name: 'SK SOHIL   SK MAJID', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-105', srNo: 105, name: 'SWAPNIL SHRIKRUSHNA JADHAV', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-106', srNo: 106, name: 'SAMADHAN SATISH KADAM', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-107', srNo: 107, name: 'RAJ  KUMAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-108', srNo: 108, name: 'ram samadhan shelke', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-109', srNo: 109, name: 'RAJ TANAJI PATIL', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-110', srNo: 110, name: 'Shriram  Kamble', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-111', srNo: 111, name: 'Akash Gorakh Magar', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-112', srNo: 112, name: 'Parmanand Chironjilal Varti', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-113', srNo: 113, name: 'VISHAL RAMDASH JAWALKAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-114', srNo: 114, name: 'ADITYA SHANTARAM AHER', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-115', srNo: 115, name: 'JYOTIRMAY MADAN KALPATIL', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-116', srNo: 116, name: 'Aditya Jadhav', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-117', srNo: 117, name: 'Sourabh Yeladari', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-118', srNo: 118, name: 'Yugandhar Patil', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-119', srNo: 119, name: 'Sneha Chaudhary', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-120', srNo: 120, name: 'Aniket Haral', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-121', srNo: 121, name: 'Shrihari Lahu Dasare', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-122', srNo: 122, name: 'Vishal Tanaji Sankpal', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-123', srNo: 123, name: 'Vipul Komalsing Girase', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-124', srNo: 124, name: 'Chandrakant Dnyaneshwar Patil', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-125', srNo: 125, name: 'Suraj Shrirang Shinde', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-126', srNo: 126, name: 'Tejas Vilas Suryawanshi', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-127', srNo: 127, name: 'Sumedh Raghunath Dhule', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-128', srNo: 128, name: 'Prem Vinod Athavale', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-129', srNo: 129, name: 'Om Gopal Tale', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-130', srNo: 130, name: 'Krushna Vaijinaath Pawar', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-131', srNo: 131, name: 'Akhilesh Narsu Pawar', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-132', srNo: 132, name: 'Vikki Kumar', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-133', srNo: 133, name: 'Shubham Ashok Waghmare', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-134', srNo: 134, name: 'Shubham Hanumant Diwane', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-135', srNo: 135, name: 'Nikhil Ravindra Patil', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-136', srNo: 136, name: 'Rahul Manohar Patil', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-137', srNo: 137, name: 'Rushikesh Dattatray Vichare', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-138', srNo: 138, name: 'Onkar Sunil Sakhare', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-139', srNo: 139, name: 'Dnyaneshwar Sudam Pawar', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-140', srNo: 140, name: 'Veer Kumar', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-141', srNo: 141, name: 'Shubham Kumar', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-142', srNo: 142, name: 'Pawan Krushan Mane', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-143', srNo: 143, name: 'Mahesh Vinod Rathod', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-144', srNo: 144, name: 'Surjitsing Ramsing Rathod', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-145', srNo: 145, name: 'Arnav Jotiram Mane', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-146', srNo: 146, name: 'ROHIT RAJENDRA CHAUDHARI', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-147', srNo: 147, name: 'KIRAN GULAB PATIL', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-148', srNo: 148, name: 'SAGAR MURLIDHAR DHOLE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-149', srNo: 149, name: 'KOMAL NARAYAN PATIL', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-150', srNo: 150, name: 'Pranav Shahaji Patil', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-151', srNo: 151, name: 'Om Shivaji Dhanaware', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-152', srNo: 152, name: 'Omkar Narayan Patil', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-153', srNo: 153, name: 'TEJAS NANDAKUMAR PATIL', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-154', srNo: 154, name: 'Aditya Sudhir Ahire', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-155', srNo: 155, name: 'SAMRAT RAJARAM SIRSAT', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-156', srNo: 156, name: 'SACHIN MAHIPAL SHARMA', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-157', srNo: 157, name: 'SIDDHANATH BALU KAMBLE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-158', srNo: 158, name: 'ROHIT MAHENDRA PAWAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-159', srNo: 159, name: 'RONAK VIJAY KHARAT', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-160', srNo: 160, name: 'VISHAL BHASKAR METHE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-161', srNo: 161, name: 'PRASAD SAGAR BHINGARDEVE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-162', srNo: 162, name: 'SWAPANIL DATTATRAY SHETAKE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-163', srNo: 163, name: 'SUMED FULCHAND DURGE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-164', srNo: 164, name: 'DIPTISH ARUNRAO KADAM', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-165', srNo: 165, name: 'ANIKET SHANTARAM GHAWALI', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-166', srNo: 166, name: 'PRADUL PARMESHWAR SURVASE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-167', srNo: 167, name: 'AJAY RAMESH SARUK', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-168', srNo: 168, name: 'SOMNATH DATTATRYA PARHE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-169', srNo: 169, name: 'DATTATRAYA CHANDAR KHONDRE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-170', srNo: 170, name: 'VAIBHAV UTTAM GHOPE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-171', srNo: 171, name: 'AKASH JAYAWANT PATIL', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-172', srNo: 172, name: 'ONKAR MAROTI BHISE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-173', srNo: 173, name: 'SAHIL KAMLESH PAWAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-174', srNo: 174, name: 'TUSHAR RAMCHANDRA PATIL', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-175', srNo: 175, name: 'VIRAJ SUNIL PATIL', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-176', srNo: 176, name: 'SIDDHARTH SIKANDAR DANDADE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-177', srNo: 177, name: 'ARJUN  NA', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-178', srNo: 178, name: 'KRISHNA NA NA', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-179', srNo: 179, name: 'JAY GOPAL GALFADE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-180', srNo: 180, name: 'RUSHIKESH SUNIL HATTE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-181', srNo: 181, name: 'SANKALP LIMBAJI GAIKWAD', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-182', srNo: 182, name: 'MAHESH MITARAM MANESHWAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-183', srNo: 183, name: 'Ram Chavan', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-184', srNo: 184, name: 'UJJWAL ADHIKAR PATIL', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-185', srNo: 185, name: 'Kishor Kailas Giri', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-186', srNo: 186, name: 'Akash Vishwash Baswant', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-187', srNo: 187, name: 'Yash Sampat Chavan', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-188', srNo: 188, name: 'UTTAM VITTHAL NAUKUDKAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-189', srNo: 189, name: 'SAINATH DHANAJI POTE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-190', srNo: 190, name: 'Ajay Kasdekar', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-191', srNo: 191, name: 'KETAN SUNIL SAMUDRA', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-192', srNo: 192, name: 'Swapnil Balkrushna Dongarkar', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-193', srNo: 193, name: 'Raj Rajesh Pathak', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-194', srNo: 194, name: 'SURAJ PANJAB MARASKOLHE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-195', srNo: 195, name: 'PRATIK SURESH AHIRE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-196', srNo: 196, name: 'Gurunath A. Khamkar', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-197', srNo: 197, name: 'NAGANATH  NA', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-198', srNo: 198, name: 'Rehan Shaikh', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-199', srNo: 199, name: 'SUSHANT BABURAO KANJAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-200', srNo: 200, name: 'LALUPRASAD GANGADHAR GAUROD', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-201', srNo: 201, name: 'AMAR RAMCHANDRA TAVHARE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-202', srNo: 202, name: 'SOHAM KISHOR SALINKHE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-203', srNo: 203, name: 'ANNA SURYAKANT PATIL', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-204', srNo: 204, name: 'JAGNNATH MADHAV UGILE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-205', srNo: 205, name: 'LALIT KUMAR KORI', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-206', srNo: 206, name: 'KEDAR SHASHIKANT CHAWARE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-207', srNo: 207, name: 'EKNATH MADHAV UGILE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-208', srNo: 208, name: 'MANAV BABA RAMTEKE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-209', srNo: 209, name: 'Ankur Anil Shendre', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-210', srNo: 210, name: 'Pradip Mahesh Baghele', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-211', srNo: 211, name: 'Sumit Gurav', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-212', srNo: 212, name: 'Rohan Baghele', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-213', srNo: 213, name: 'VEDANT VIKAS KULKARNI', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-214', srNo: 214, name: 'Kaushik Subhas Ugle', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-215', srNo: 215, name: 'Rutik Mahendra Jadhav', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-216', srNo: 216, name: 'ABHISHEK KRISHNAT BORAGE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-217', srNo: 217, name: 'Tushar Shinde', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-218', srNo: 218, name: 'Vishal Nishad', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-219', srNo: 219, name: 'SONU  KUMAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-220', srNo: 220, name: 'Shrikant Sonar', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-221', srNo: 221, name: 'Gaurav Chopade', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-222', srNo: 222, name: 'Rohan Shinde', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-223', srNo: 223, name: 'Akshay Yadav', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-224', srNo: 224, name: 'RAVINDRA JYOTIBA SONTAKE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-225', srNo: 225, name: 'SHREEKANT DILIP RATHOD', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-226', srNo: 226, name: 'SAURABH BHIKAJI THITE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-227', srNo: 227, name: 'Sunil Madhav Biradar', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-228', srNo: 228, name: 'Gopal Madhukar Kapate', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-229', srNo: 229, name: 'Vivek Rajendra Katore', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-230', srNo: 230, name: 'Karan Dilip Tathe', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-231', srNo: 231, name: 'arjun prabhakar mashale', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-232', srNo: 232, name: 'SANDIP YASHAVANT GHADGE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-233', srNo: 233, name: 'Imtiyaz Hussain', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-234', srNo: 234, name: 'Darshan Ramesh Rude', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-235', srNo: 235, name: 'Aniket Mahendra Gaikwad', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-236', srNo: 236, name: 'Amrut Patil', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-237', srNo: 237, name: 'SOURABH TUKARAM KOLE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-238', srNo: 238, name: 'Sujal Rajesh Sarsar', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-239', srNo: 239, name: 'ALTAF SAHIR SHAHAJINDE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-240', srNo: 240, name: 'Siddhnath Prasad', grade: 'JTA', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-241', srNo: 241, name: 'VINAY RAVASAB BHANDARE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-242', srNo: 242, name: 'SUJIT RAJARAM KUMBHAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-243', srNo: 243, name: 'DEEPAK  KUMAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-244', srNo: 244, name: 'AKASH ASHOK DAVAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-245', srNo: 245, name: 'SURAJ TRIMUKH DHANBA', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-246', srNo: 246, name: 'RAM BALASAHEB WADKAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-247', srNo: 247, name: 'DHARMRAJ SHUKLESHWAR BHUJADE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-248', srNo: 248, name: 'PARTH SANJAY CHOUNDIKAR', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-249', srNo: 249, name: 'RAHUL DEVIDAS SHINDE', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-250', srNo: 250, name: 'Salman Atar', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-251', srNo: 251, name: 'Ramchandra Mulchanar', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-252', srNo: 252, name: 'Shreyash Ingole', grade: 'TEMP', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-253', srNo: 253, name: 'Durgesh Gupta', grade: 'NAPS TRAINEE', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-254', srNo: 254, name: 'DIPAK PRABHAKAR PATIL', grade: 'Temp', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-255', srNo: 255, name: 'MANOJ MADHUKAR ATPADKAR', grade: 'Temp', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-256', srNo: 256, name: 'ARJUN MADHUKAR GHUGE', grade: 'Temp', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-257', srNo: 257, name: 'AKASH ASHOK CHAVAN', grade: 'Temp', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-258', srNo: 258, name: 'NIRANJAN KUMAR GUPTA', grade: 'Temp', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-259', srNo: 259, name: 'MAYUR VASANT TAWADE', grade: 'Temp', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-260', srNo: 260, name: 'JAGANNATH SITARAM KADAM', grade: 'Temp', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-261', srNo: 261, name: 'TUSHAR UTTAM LONDHE', grade: 'Temp', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-262', srNo: 262, name: 'SANKET DIGAMBAR SHINDE', grade: 'Temp', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-263', srNo: 263, name: 'ABHAY BALIRAM LONDHE', grade: 'Temp', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-264', srNo: 264, name: 'BHOSALE RAHAN PRAKASH', grade: 'Temp', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-265', srNo: 265, name: 'SURYAWANSHI ADITYA SANJAY', grade: 'Temp', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-266', srNo: 266, name: 'RAHIM MULLA', grade: 'Temp', date: '16 Jan to 18 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-267', srNo: 267, name: 'YASH UMRAO ATHILKAR', grade: 'Temp', date: '28 Jan to 30 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-268', srNo: 268, name: 'PRABIR PRAKASH GAYEN', grade: 'Temp', date: '28 Jan to 30 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-269', srNo: 269, name: 'VIPUL DHANRAJ SADANSHIV', grade: 'Temp', date: '28 Jan to 30 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-270', srNo: 270, name: 'PRAJOT DINESH DHAWANE', grade: 'Temp', date: '28 Jan to 30 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-271', srNo: 271, name: 'RUTIK RAJU NACHANKAR', grade: 'Temp', date: '28 Jan to 30 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-272', srNo: 272, name: 'Manohar kailas dhobi', grade: 'JTA', date: '28 Jan to 30 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-273', srNo: 273, name: 'Sujit prakash rathod', grade: 'JTA', date: '28 Jan to 30 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-274', srNo: 274, name: 'Pandurang ramesh sutar', grade: 'JTA', date: '28 Jan to 30 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-275', srNo: 275, name: 'Omkar Shinde', grade: 'Temp', date: '28 Jan to 30 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-276', srNo: 276, name: 'Nitin Pawar', grade: 'Temp', date: '28 Jan to 30 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-277', srNo: 277, name: 'Viki Bavane', grade: 'Temp', date: '28 Jan to 30 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-278', srNo: 278, name: 'Nivrutti Khengat', grade: 'Temp', date: '28 Jan to 30 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-279', srNo: 279, name: 'Ramjan  Shaikh', grade: 'Temp', date: '28 Jan to 30 Jan', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-280', srNo: 280, name: 'Kisan Khrtal', grade: 'NAPS TRAINEE', date: '31 Jan to 2 Feb', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-281', srNo: 281, name: 'Rajk Gulhane', grade: 'NAPS TRAINEE', date: '31 Jan to 2 Feb', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-282', srNo: 282, name: 'Lakirendra Kumar', grade: 'NAPS TRAINEE', date: '31 Jan to 2 Feb', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-283', srNo: 283, name: 'Harshawardhan Gharage', grade: 'NAPS TRAINEE', date: '31 Jan to 2 Feb', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-284', srNo: 284, name: 'Rohit Kamble', grade: 'NAPS TRAINEE', date: '31 Jan to 2 Feb', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-285', srNo: 285, name: 'Avinash Pawar', grade: 'NAPS TRAINEE', date: '31 Jan to 2 Feb', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-286', srNo: 286, name: 'Ajay Nagar', grade: 'TEMP', date: '31 Jan to 2 Feb', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' },
  { id: 'FST-ENGINE-287', srNo: 287, name: 'Karan Shendge', grade: 'TEMP', date: '31 Jan to 2 Feb', duration: '6:30 am to 3:00pm', programName: 'Power train FST Classroom Training' }
];

const samplePaintShopData: FSTStudent[] = [
  { id: 'FST-PAINT-1', srNo: 2, name: 'Parvej Najeer Pathan', grade: 'TEMP', date: '03-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-2', srNo: 3, name: 'Saurabh Maruti Pokharkar', grade: 'TEMP', date: '03-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-3', srNo: 4, name: 'Neelu Rawat', grade: 'TEMP', date: '03-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-4', srNo: 5, name: 'Abhishek Panchal', grade: 'TEMP', date: '03-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-5', srNo: 6, name: 'Sagar Mankar', grade: 'TEMP', date: '03-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-6', srNo: 7, name: 'Manohar Rajendra Patil', grade: 'TEMP', date: '05-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-7', srNo: 8, name: 'Tejas Dnyaneshwar Gawade', grade: 'TEMP', date: '05-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-8', srNo: 9, name: 'Kushal Maroti Rathod', grade: 'TEMP', date: '05-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-9', srNo: 10, name: 'Ashok Chhagan Navtakke', grade: 'TEMP', date: '05-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-10', srNo: 11, name: 'Shubham Santosh Waghmare', grade: 'TEMP', date: '05-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-11', srNo: 12, name: 'Narvate Mahesh Vitthal', grade: 'TEMP', date: '05-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-12', srNo: 13, name: 'Sachin Mahadev Dudhbhate', grade: 'TEMP', date: '05-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-13', srNo: 14, name: 'Mujamil Tajodin Humnabade', grade: 'TEMP', date: '05-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-14', srNo: 15, name: 'RUTUKESH NAGESH WAGHMARE', grade: 'TEMP', date: '12-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-15', srNo: 16, name: 'TEJAS BALASAHEB THOMBARE', grade: 'TEMP', date: '12-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-16', srNo: 17, name: 'RAJANI SADANAND JADHAV', grade: 'TEMP', date: '12-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-17', srNo: 18, name: 'VISHAL RAJU KAMBLE', grade: 'TEMP', date: '12-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-18', srNo: 19, name: 'LOKESH BHATU PATIL', grade: 'TEMP', date: '12-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-19', srNo: 20, name: 'DNYANESHWAR DHAKLU AHIRE', grade: 'TEMP', date: '12-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-20', srNo: 21, name: 'PRATHMESH SURYAKANT KADAM', grade: 'TEMP', date: '12-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-21', srNo: 22, name: 'VAIBHAV RAMESHWAR DALAVI', grade: 'TEMP', date: '12-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-22', srNo: 23, name: 'DIPAK MAGAN MALI', grade: 'TEMP', date: '12-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-23', srNo: 24, name: 'SADHANA NAMDEV BIRJE', grade: 'TEMP', date: '12-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-24', srNo: 25, name: 'Prashant Shivaji Kadam', grade: 'NAPS TRAINEE', date: '13-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-25', srNo: 26, name: 'Dipak Samadhan Kale', grade: 'NAPS TRAINEE', date: '13-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-26', srNo: 27, name: 'Vaibhav Pramod Rathod', grade: 'NAPS TRAINEE', date: '13-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-27', srNo: 28, name: 'Krushna Dnyaneshwar Ingle', grade: 'NAPS TRAINEE', date: '13-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-28', srNo: 29, name: 'Aryan Pramod Rathod', grade: 'NAPS TRAINEE', date: '13-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-29', srNo: 30, name: 'Vinod Mohan Chaudhari', grade: 'TEMP', date: '13-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-30', srNo: 31, name: 'HEMANT SURESH INGALE', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-31', srNo: 32, name: 'RAHUL SAHDEV SHRINATH', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-32', srNo: 33, name: 'SUMIT ANIL ABNAVE', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-33', srNo: 34, name: 'PRASHANT SAIDU AHER', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-34', srNo: 35, name: 'MANIK SHIVRAM SHENDGE', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-35', srNo: 36, name: 'PAVAN NA', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-36', srNo: 37, name: 'VIPIN DADU KSHIRSAGAR', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-37', srNo: 38, name: 'RAM DADARAO MOGALE', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-38', srNo: 39, name: 'MUKESH NA RAJBHAR', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-39', srNo: 40, name: 'VISHAL SARJERAO PATIL', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-40', srNo: 41, name: 'SIDHARTH GURUDAS JAMBHULKAR', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-41', srNo: 42, name: 'RAJDATT DINESH JADHAV', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-42', srNo: 43, name: 'SHUBHAM RAJENDRA DAYALKAR', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-43', srNo: 44, name: 'KHOKAN PAUL', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-44', srNo: 45, name: 'PRATHAMESH PIRAJI VINKAR', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-45', srNo: 46, name: 'VIJAY KISHOR TEKADE', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-46', srNo: 47, name: 'GANESH NA', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-47', srNo: 48, name: 'SANROSH BHIMASHANKAR VYAVHARE', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-48', srNo: 49, name: 'RITESH PRABHAKR SURYAWANSHI', grade: 'TEMP', date: '14-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-49', srNo: 50, name: 'AMEY RUPLAL UIKEY', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-50', srNo: 51, name: 'RATAN SHAMRAO SAVANT', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-51', srNo: 52, name: 'VAHID SHABBIR SHAIKH', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-52', srNo: 53, name: 'SAGAR GANAPAT BAGAM', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-53', srNo: 54, name: 'SAMIR SANTOSH GHADAGE', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-54', srNo: 55, name: 'VIKAS TANAJI MANE', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-55', srNo: 56, name: 'PANDURANG NA', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-56', srNo: 57, name: 'AKSHAY PANDIT VHANMANE', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-57', srNo: 58, name: 'PRAVIN SHOBHARAM BHILAVEKAR', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-58', srNo: 59, name: 'KRUSHNA GOPINATH KHANSOLE', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-59', srNo: 60, name: 'RAJESH RAMU PAGARE', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-60', srNo: 61, name: 'AJAY SANTOSH NAVALKAR', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-61', srNo: 62, name: 'NIKHIL SANTOSH NAVALE', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-62', srNo: 63, name: 'DIPAK GAJANAN CHAVAN', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-63', srNo: 64, name: 'SAHIL BALAVANT VARPE', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-64', srNo: 65, name: 'DHALENDRA SUKHANDNA UIKEY', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-65', srNo: 66, name: 'ANUPAM SUKHNANDAN UIKEY', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-66', srNo: 67, name: 'KRUNAL BALAVANT TODAKAR', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-67', srNo: 68, name: 'ABUSUPHIYAN MUNNA SHAIKH', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-68', srNo: 69, name: 'HARSHAL KISHOR AMBHORE', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-69', srNo: 70, name: 'SEVAKRAM NA NA', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-70', srNo: 71, name: 'RUSHIKESH DEVRNDAS NILWADE', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-71', srNo: 72, name: 'DATTA RAMKISHAN WAKUDE', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-72', srNo: 73, name: 'Gajanan Janardhan Jadhav', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-73', srNo: 74, name: 'Prakash Subhash Chavan', grade: 'NAPS TRAINEE', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-74', srNo: 75, name: 'Akash Kumar', grade: 'NAPS TRAINEE', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-75', srNo: 76, name: 'NILESH DILIP THAKUR', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-76', srNo: 77, name: 'AKSHAY BHIMRAO KOLI', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-77', srNo: 78, name: 'VISHAL ROHIDAS KOLI', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-78', srNo: 79, name: 'DNYANESHWAR NAMDEV RAJPUT', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-79', srNo: 80, name: 'KRUSHNA MOHAN PATIL', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-80', srNo: 81, name: 'MUKTA GAJANAN SABLE', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-81', srNo: 82, name: 'SHIVPRASAD PANKAJ SARADE', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-82', srNo: 83, name: 'SANGRAM PANDURANG NAIK', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-83', srNo: 84, name: 'Avinash Dayanand', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-84', srNo: 85, name: 'Lokesh Mahesh Ladekar', grade: 'TEMP', date: '19-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-85', srNo: 86, name: 'MAHENDRA VILAS SHIRSATH', grade: 'TEMP', date: '21-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-86', srNo: 87, name: 'RAHUL BHARAT RATHOD', grade: 'TEMP', date: '21-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-87', srNo: 88, name: 'ATISH DAMODAR KAMBLE', grade: 'TEMP', date: '21-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-88', srNo: 89, name: 'DINESH ASHOK JADHAV', grade: 'TEMP', date: '21-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-89', srNo: 90, name: 'KRISHNA DARBAR RATHOD', grade: 'TEMP', date: '21-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-90', srNo: 91, name: 'AAKASH NANASAHEB DESALE', grade: 'TEMP', date: '21-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-91', srNo: 92, name: 'KISAN RAMESH SINGH', grade: 'TEMP', date: '21-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-92', srNo: 93, name: 'KRUSHNA PRALHAD KANADJE', grade: 'TEMP', date: '21-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-93', srNo: 94, name: 'CHANDRAMANI DHANPAL MESHRAM', grade: 'TEMP', date: '21-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-94', srNo: 95, name: 'ADARSH ANIL KUMBHAR', grade: 'TEMP', date: '21-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-95', srNo: 96, name: 'BHUSHAN BHAUSAHEB GULAWE', grade: 'TEMP', date: '2024-01-15', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-96', srNo: 97, name: 'ROHIT SANTOSH CHAVHAN', grade: 'TEMP', date: '21-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-97', srNo: 98, name: 'SIDDHAROODH NA', grade: 'TEMP', date: '23-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-98', srNo: 99, name: 'SANTOSH JELEWAD', grade: 'TEMP', date: '23-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-99', srNo: 100, name: 'DIPAK YALLAPPA PATIL', grade: 'TEMP', date: '23-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-100', srNo: 101, name: 'SWAPNIL SHRIHARI KAMBLE', grade: 'TEMP', date: '23-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-101', srNo: 102, name: 'SUDARSHN NAGORAO DUMNE', grade: 'TEMP', date: '23-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-102', srNo: 103, name: 'WALID AHEMED MUKHER', grade: 'TEMP', date: '23-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-103', srNo: 104, name: 'ATUL SURYKANT DHOTRE', grade: 'TEMP', date: '23-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-104', srNo: 105, name: 'SWAPNIL VISHNU RANE', grade: 'TEMP', date: '23-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-105', srNo: 106, name: 'ABHISHEK NAMDEV JADHAV', grade: 'TEMP', date: '23-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-106', srNo: 107, name: 'PRASAD VIKAS HALGE', grade: 'TEMP', date: '23-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-107', srNo: 108, name: 'NOVIN OMPRAKASH SHIV', grade: 'TEMP', date: '23-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-108', srNo: 109, name: 'SAGAR SUDHAKAR INGOLE', grade: 'TEMP', date: '23-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-109', srNo: 110, name: 'YAKOB DASU GOVIT', grade: 'TEMP', date: '23-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-110', srNo: 111, name: 'AJINKYA SATISH CHAVAN', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-111', srNo: 112, name: 'LAKHAN SURESH KARPE', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-112', srNo: 113, name: 'SUBHAJIT BARIK', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-113', srNo: 114, name: 'PUSHPAK VASANT MORE', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-114', srNo: 115, name: 'SAGAR SARICHAND RATHOD', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-115', srNo: 116, name: 'SANKET LAXMAN PISAL', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-116', srNo: 117, name: 'VISHAL TARASING CHAVAN', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-117', srNo: 118, name: 'KETAR DHAIKAR', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-118', srNo: 119, name: 'ROHAN SATISH PAWAR', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-119', srNo: 120, name: 'SHIV PUJAN YADAV', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-120', srNo: 121, name: 'SATYAJEET RAVINDRA GORE', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-121', srNo: 122, name: 'MOHAN BARKU PAWAR', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-122', srNo: 123, name: 'Shrikant Gayakwad', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-123', srNo: 124, name: 'Chetan Wayal', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' },
  { id: 'FST-PAINT-124', srNo: 125, name: 'Shubham Vikas Gawade', grade: 'TEMP', date: '28-Jan', duration: '6:30 am to 3:00pm', programName: 'Paint FST Classroom Training' }
];

export default function FSTPage() {
  const [activeTab, setActiveTab] = useState("engine");
  const [dataLoaded, setDataLoaded] = useState(false);
  const [usingSampleData, setUsingSampleData] = useState(false);
  
  // Load data from localStorage on initial render
  const [engineShopStudents, setEngineShopStudents] = useState<FSTStudent[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedData = localStorage.getItem('fstEngineShopData');
        if (savedData) {
          const parsedData = JSON.parse(savedData);
          console.log('Loaded Engine Shop data from localStorage:', parsedData.length, 'students');
          setDataLoaded(true);
          return parsedData;
        }
      } catch (error) {
        console.error('Error loading Engine Shop data:', error);
      }
    }
    // If no saved data, use sample data for demonstration
    console.log('No saved Engine Shop data found, using sample data');
    setUsingSampleData(true);
    return sampleEngineShopData;
  });
  
  const [paintShopStudents, setPaintShopStudents] = useState<FSTStudent[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedData = localStorage.getItem('fstPaintShopData');
        if (savedData) {
          const parsedData = JSON.parse(savedData);
          console.log('Loaded Paint Shop data from localStorage:', parsedData.length, 'students');
          setDataLoaded(true);
          return parsedData;
        }
      } catch (error) {
        console.error('Error loading Paint Shop data:', error);
      }
    }
    // If no saved data, use sample data for demonstration
    console.log('No saved Paint Shop data found, using sample data');
    setUsingSampleData(true);
    return samplePaintShopData;
  });
  
  // Get current students based on active tab
  const students = activeTab === "engine" ? engineShopStudents : paintShopStudents;
  const setStudents = activeTab === "engine" ? setEngineShopStudents : setPaintShopStudents;
  const storageKey = activeTab === "engine" ? "fstEngineShopData" : "fstPaintShopData";
  
  // Show notification when data is loaded from localStorage
  useEffect(() => {
    if (dataLoaded && students.length > 0) {
      const shopName = activeTab === "engine" ? "Engine Shop" : "Paint Shop";
      toast({
        title: "Data Loaded",
        description: `${students.length} students loaded from ${shopName} saved data.`,
      });
      setDataLoaded(false); // Reset to avoid showing again
    }
  }, [dataLoaded, students.length, activeTab]);

  // Show notification when sample data is being used
  useEffect(() => {
    if (usingSampleData && students.length > 0) {
      const shopName = activeTab === "engine" ? "Engine Shop" : "Paint Shop";
      const programName = activeTab === "engine" ? "Power train FST Classroom Training" : "Paint FST Classroom Training";
      toast({
        title: "Sample Data Loaded",
        description: `Showing ${students.length} sample students for ${shopName}. Import your own data to replace this.`,
        variant: "default"
      });
      setUsingSampleData(false); // Reset to avoid showing again
    }
  }, [usingSampleData, students.length, activeTab]);
  
  // Save data to localStorage whenever students array changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Always save data, even if empty, to ensure persistence
      localStorage.setItem(storageKey, JSON.stringify(students));
      console.log(`Saved ${students.length} students to ${storageKey}`);
    }
  }, [students, storageKey]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [addStudentDialogOpen, setAddStudentDialogOpen] = useState(false);
  const [editStudentDialogOpen, setEditStudentDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<FSTStudent | null>(null);
  const [editingStudent, setEditingStudent] = useState<FSTStudent | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  
  const [newStudent, setNewStudent] = useState<Omit<FSTStudent, 'id' | 'srNo'>>({
    name: '',
    grade: '',
    date: '',
    duration: '',
    programName: ''
  });
  
  const { toast } = useToast();

  const filteredStudents = students.filter(student => {
    const matchesSearch = (student.name && student.name.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesSearch;
  });

  const handleAddStudent = () => {
    if (!newStudent.name.trim()) {
      toast({
        title: "Error",
        description: "Student name is required.",
        variant: "destructive"
      });
      return;
    }

    // Generate proper serial number based on existing students
    const nextSrNo = students.length > 0 ? Math.max(...students.map(s => s.srNo)) + 1 : 1;

    const student: FSTStudent = {
      id: `FST-${Date.now()}`,
      srNo: nextSrNo,
      name: newStudent.name,
      grade: newStudent.grade,
      date: newStudent.date,
      duration: newStudent.duration,
      programName: newStudent.programName
    };

    setStudents([...students, student]);
    setNewStudent({
      name: '',
      grade: '',
      date: '',
      duration: '',
      programName: ''
    });
    setAddStudentDialogOpen(false);

    toast({
      title: "Student Added",
      description: `${student.name} has been added to FST program.`
    });
  };

  const handleClearData = () => {
    const shopName = activeTab === "engine" ? "Engine Shop" : "Paint Shop";
    if (confirm(`Are you sure you want to delete all ${shopName} data? This action cannot be undone.`)) {
      setStudents([]);
      localStorage.removeItem(storageKey);
      toast({
        title: "Data Cleared",
        description: `All ${shopName} data has been deleted permanently.`
      });
    }
  };

  const handleViewStudent = (student: FSTStudent) => {
    setSelectedStudent(student);
    setViewDialogOpen(true);
  };

  const handleEditStudent = (student: FSTStudent) => {
    setEditingStudent(student);
    setEditStudentDialogOpen(true);
  };

  const handleUpdateStudent = () => {
    if (!editingStudent) return;

    const updatedStudents = students.map(student =>
      student.id === editingStudent.id ? editingStudent : student
    );
    
    setStudents(updatedStudents);
    setEditStudentDialogOpen(false);
    setEditingStudent(null);

    toast({
      title: "Student Updated",
      description: `${editingStudent.name} has been updated successfully.`
    });
  };

  const handleDeleteStudent = (student: FSTStudent) => {
    if (window.confirm(`Are you sure you want to delete ${student.name}?`)) {
      const updatedStudents = students.filter(s => s.id !== student.id);
      setStudents(updatedStudents);

      toast({
        title: "Student Deleted",
        description: `${student.name} has been removed from the list.`,
        variant: "destructive"
      });
    }
  };

  const handleImportCSV = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    toast({
      title: "Import Started",
      description: "Processing CSV file for FST data..."
    });
    
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      console.log('CSV Content:', text);
      
      try {
        const lines = text.split(/\r?\n/).filter(line => line.trim());
        console.log('Lines found:', lines.length);
        
        if (lines.length < 2) {
          toast({
            title: "Error",
            description: "CSV file is empty or invalid.",
            variant: "destructive"
          });
          return;
        }
        
        const parseCSVLine = (line: string) => {
          const result = [];
          let current = '';
          let inQuotes = false;
          
          for (let i = 0; i < line.length; i++) {
            const char = line[i];
            if (char === '"') {
              inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
              result.push(current.trim());
              current = '';
            } else {
              current += char;
            }
          }
          result.push(current.trim());
          return result;
        };
        
        const headers = parseCSVLine(lines[0]).map(h => h.trim().replace(/"/g, ''));
        console.log('CSV headers:', headers);
        
        const importedStudents = lines.slice(1).map((line, index) => {
          const values = parseCSVLine(line);
          const student: any = {};
          
          headers.forEach((header, i) => {
            student[header.toLowerCase()] = values[i] || '';
          });
          
          // Generate proper serial number for CSV import
          const nextSrNo = students.length + index + 1;
          
          const processedStudent: FSTStudent = {
            id: `FST-${Date.now()}-${index}`,
            srNo: nextSrNo,
            name: '',
            grade: '',
            date: '',
            duration: '',
            programName: ''
          };
          
          // Map columns based on header detection
          headers.forEach((header, i) => {
            const headerLower = header.toLowerCase().trim();
            const value = values[i] || '';
            
            // Detect name column
            if (headerLower.includes('name') || headerLower.includes('student') || 
                headerLower === 's no' || headerLower === 'sr no' || headerLower === 'p.no') {
              if (headerLower !== 's no' && headerLower !== 'sr no' && headerLower !== 'p.no') {
                processedStudent.name = String(value);
              }
            }
            // Detect grade column
            else if (headerLower.includes('grade') || headerLower.includes('score') || 
                     headerLower.includes('marks') || headerLower.includes('result')) {
              processedStudent.grade = String(value);
            }
            // Detect date column
            else if (headerLower.includes('date') || headerLower.includes('assessment') || 
                     headerLower.includes('test') || headerLower.includes('exam')) {
              processedStudent.date = String(value);
            }
            // Detect duration column
            else if (headerLower.includes('duration') || headerLower.includes('period') || 
                     headerLower.includes('length') || headerLower.includes('time')) {
              processedStudent.duration = String(value);
            }
            // Detect program name column
            else if (headerLower.includes('program') || headerLower.includes('course') || 
                     headerLower.includes('training')) {
              processedStudent.programName = String(value);
            }
            // If no clear headers, use position-based mapping
            else if (i === 0 && !processedStudent.name) {
              processedStudent.name = String(value);
            } else if (i === 1 && !processedStudent.grade) {
              processedStudent.grade = String(value);
            } else if (i === 2 && !processedStudent.date) {
              processedStudent.date = String(value);
            } else if (i === 3 && !processedStudent.duration) {
              processedStudent.duration = String(value);
            } else if (i === 4 && !processedStudent.programName) {
              processedStudent.programName = String(value);
            }
          });
          
          console.log(`CSV processed student ${index + 1}:`, processedStudent);
          return processedStudent;
        }).filter(s => s.name && s.name !== 'N/A' && s.name !== '');
        
        console.log('Final CSV imported students:', importedStudents);
        
        if (importedStudents.length === 0) {
          toast({
            title: "Warning",
            description: "No valid student data found in CSV file.",
            variant: "destructive"
          });
          return;
        }
        
        setStudents([...students, ...importedStudents]);
        
        toast({
          title: "Import Successful",
          description: `${importedStudents.length} students have been imported and saved permanently.`
        });
      } catch (error) {
        console.error('Import error:', error);
        toast({
          title: "Import Failed",
          description: "Failed to parse CSV file. Please check the format and try again.",
          variant: "destructive"
        });
      }
    };
    
    reader.onerror = () => {
      toast({
        title: "File Read Error",
        description: "Failed to read the CSV file.",
        variant: "destructive"
      });
    };
    
    reader.readAsText(file);
    if (e.target) e.target.value = '';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "bg-green-100 text-green-800 border-green-200";
      case "In Progress": return "bg-blue-100 text-blue-800 border-blue-200";
      case "Enrolled": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Dropped": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">FST Program</h1>
            <p className="text-muted-foreground mt-1">Foundation Skills Training program management.</p>
          </div>
        </div>

        {/* Shop Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="engine">Engine Shop</TabsTrigger>
            <TabsTrigger value="paint">Paint Shop</TabsTrigger>
          </TabsList>
          
          <TabsContent value="engine" className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold">Engine Shop</h2>
                <p className="text-muted-foreground">Manage Engine Shop students and training.</p>
              </div>
              <div className="flex gap-2">
                <Button className="gap-2 shadow-lg shadow-primary/20" onClick={() => setAddStudentDialogOpen(true)}>
                  <UserPlus className="h-4 w-4" /> Add Student
                </Button>
                <Button variant="outline" className="gap-2" onClick={handleImportCSV}>
                  <Upload className="h-4 w-4" /> Import CSV
                </Button>
                <Button variant="destructive" className="gap-2" onClick={handleClearData}>
                  <FileText className="h-4 w-4" /> Clear All Data
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">{students.length}</div>
                  <p className="text-xs text-muted-foreground">In Engine Shop</p>
                </CardContent>
              </Card>
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-sm font-medium text-muted-foreground">Completed</p>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">{students.filter(s => s.grade === 'A+' || s.grade === 'A').length}</div>
                  <p className="text-xs text-muted-foreground">High performers</p>
                </CardContent>
              </Card>
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">{students.filter(s => s.grade === 'B' || s.grade === 'C').length}</div>
                  <p className="text-xs text-muted-foreground">Average performers</p>
                </CardContent>
              </Card>
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-sm font-medium text-muted-foreground">Need Attention</p>
                    <Award className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">{students.filter(s => s.grade === 'D' || s.grade === 'F').length}</div>
                  <p className="text-xs text-muted-foreground">Low performers</p>
                </CardContent>
              </Card>
            </div>

            {/* Filters and Search */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Student Records</CardTitle>
                <CardDescription>
                  {filteredStudents.length} students found
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search students..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                  </div>
                </div>

                {/* Students Table */}
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[80px]">P.no</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Grade</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Name of Program</TableHead>
                        <TableHead className="w-[80px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStudents.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell className="font-medium">{student.srNo}</TableCell>
                          <TableCell>{student.name}</TableCell>
                          <TableCell>{student.grade || 'A+'}</TableCell>
                          <TableCell>{student.date || '2024-01-15'}</TableCell>
                          <TableCell>{student.duration || '6:30 am to 3:00pm'}</TableCell>
                          <TableCell>{student.programName || (activeTab === "engine" ? 'Power train FST Classroom Training' : 'Paint FST Classroom Training')}</TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleViewStudent(student)}>
                                  <Eye className="mr-2 h-4 w-4" />
                                  View
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleEditStudent(student)}>
                                  <Edit className="mr-2 h-4 w-4" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleDeleteStudent(student)} className="text-red-600">
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                      {filteredStudents.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center py-16">
                            <div className="text-muted-foreground">
                              <Users className="h-16 w-16 mx-auto mb-4 opacity-30" />
                              <p className="text-xl font-semibold mb-2">No students found</p>
                              <p className="text-sm">Import CSV data or add students manually to get started</p>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="paint" className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold">Paint Shop</h2>
                <p className="text-muted-foreground">Manage Paint Shop students and training.</p>
              </div>
              <div className="flex gap-2">
                <Button className="gap-2 shadow-lg shadow-primary/20" onClick={() => setAddStudentDialogOpen(true)}>
                  <UserPlus className="h-4 w-4" /> Add Student
                </Button>
                <Button variant="outline" className="gap-2" onClick={handleImportCSV}>
                  <Upload className="h-4 w-4" /> Import CSV
                </Button>
                <Button variant="destructive" className="gap-2" onClick={handleClearData}>
                  <FileText className="h-4 w-4" /> Clear All Data
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">{students.length}</div>
                  <p className="text-xs text-muted-foreground">In Paint Shop</p>
                </CardContent>
              </Card>
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-sm font-medium text-muted-foreground">Completed</p>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">{students.filter(s => s.grade === 'A+' || s.grade === 'A').length}</div>
                  <p className="text-xs text-muted-foreground">High performers</p>
                </CardContent>
              </Card>
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">{students.filter(s => s.grade === 'B' || s.grade === 'C').length}</div>
                  <p className="text-xs text-muted-foreground">Average performers</p>
                </CardContent>
              </Card>
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between space-y-0 pb-2">
                    <p className="text-sm font-medium text-muted-foreground">Need Attention</p>
                    <Award className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="text-2xl font-bold">{students.filter(s => s.grade === 'D' || s.grade === 'F').length}</div>
                  <p className="text-xs text-muted-foreground">Low performers</p>
                </CardContent>
              </Card>
            </div>

            {/* Filters and Search */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Student Records</CardTitle>
                <CardDescription>
                  {filteredStudents.length} students found
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search students..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                  </div>
                </div>

                {/* Students Table */}
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[80px]">P.no</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Grade</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Name of Program</TableHead>
                        <TableHead className="w-[80px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStudents.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell className="font-medium">{student.srNo}</TableCell>
                          <TableCell>{student.name}</TableCell>
                          <TableCell>{student.grade || 'A+'}</TableCell>
                          <TableCell>{student.date || '2024-01-15'}</TableCell>
                          <TableCell>{student.duration || '6:30 am to 3:00pm'}</TableCell>
                          <TableCell>{student.programName || (activeTab === "engine" ? 'Power train FST Classroom Training' : 'Paint FST Classroom Training')}</TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleViewStudent(student)}>
                                  <Eye className="mr-2 h-4 w-4" />
                                  View
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleEditStudent(student)}>
                                  <Edit className="mr-2 h-4 w-4" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleDeleteStudent(student)} className="text-red-600">
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                      {filteredStudents.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center py-16">
                            <div className="text-muted-foreground">
                              <Users className="h-16 w-16 mx-auto mb-4 opacity-30" />
                              <p className="text-xl font-semibold mb-2">No students found</p>
                              <p className="text-sm">Import CSV data or add students manually to get started</p>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Student Dialog */}
        <Dialog open={addStudentDialogOpen} onOpenChange={setAddStudentDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Student</DialogTitle>
              <DialogDescription>
                Enter student details for FST program
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                    placeholder="Enter student name"
                  />
                </div>
                <div>
                  <Label htmlFor="grade">Grade</Label>
                  <Input
                    id="grade"
                    value={newStudent.grade}
                    onChange={(e) => setNewStudent({ ...newStudent, grade: e.target.value })}
                    placeholder="Enter grade"
                  />
                </div>
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newStudent.date}
                    onChange={(e) => setNewStudent({ ...newStudent, date: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="duration">Duration</Label>
                  <Input
                    id="duration"
                    value={newStudent.duration}
                    onChange={(e) => setNewStudent({ ...newStudent, duration: e.target.value })}
                    placeholder="Enter duration (e.g., 3 Months)"
                  />
                </div>
                <div>
                  <Label htmlFor="programName">Name of Program</Label>
                  <Input
                    id="programName"
                    value={newStudent.programName}
                    onChange={(e) => setNewStudent({ ...newStudent, programName: e.target.value })}
                    placeholder="Enter program name"
                  />
                </div>
              </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setAddStudentDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddStudent}>
                Add Student
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* View Student Dialog */}
        <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Student Details</DialogTitle>
              <DialogDescription>
                Student information
              </DialogDescription>
            </DialogHeader>
            {selectedStudent && (
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">P.no</Label>
                  <p className="text-sm">{selectedStudent.srNo}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Name</Label>
                  <p className="text-sm">{selectedStudent.name}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Grade</Label>
                  <p className="text-sm">{selectedStudent.grade || 'A+'}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Date</Label>
                  <p className="text-sm">{selectedStudent.date || '2024-01-15'}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Duration</Label>
                  <p className="text-sm">{selectedStudent.duration || '6:30 am to 3:00pm'}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Name of Program</Label>
                  <p className="text-sm">{selectedStudent.programName || (activeTab === "engine" ? 'Power train FST Classroom Training' : 'Paint FST Classroom Training')}</p>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button onClick={() => setViewDialogOpen(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Student Dialog */}
        <Dialog open={editStudentDialogOpen} onOpenChange={setEditStudentDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Student</DialogTitle>
              <DialogDescription>
                Update student information
              </DialogDescription>
            </DialogHeader>
            {editingStudent && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-name">Name</Label>
                  <Input
                    id="edit-name"
                    value={editingStudent.name}
                    onChange={(e) => setEditingStudent({ ...editingStudent, name: e.target.value })}
                    placeholder="Enter student name"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-grade">Grade</Label>
                  <Input
                    id="edit-grade"
                    value={editingStudent.grade}
                    onChange={(e) => setEditingStudent({ ...editingStudent, grade: e.target.value })}
                    placeholder="Enter grade"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-date">Date</Label>
                  <Input
                    id="edit-date"
                    value={editingStudent.date}
                    onChange={(e) => setEditingStudent({ ...editingStudent, date: e.target.value })}
                    placeholder="Enter date"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-duration">Duration</Label>
                  <Input
                    id="edit-duration"
                    value={editingStudent.duration}
                    onChange={(e) => setEditingStudent({ ...editingStudent, duration: e.target.value })}
                    placeholder="Enter duration"
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="edit-programName">Name of Program</Label>
                  <Input
                    id="edit-programName"
                    value={editingStudent.programName}
                    onChange={(e) => setEditingStudent({ ...editingStudent, programName: e.target.value })}
                    placeholder="Enter program name"
                  />
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditStudentDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleUpdateStudent}>
                Update Student
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}

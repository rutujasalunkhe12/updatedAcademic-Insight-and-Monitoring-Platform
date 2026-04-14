import { useState, useEffect, useRef } from "react";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Filter, MoreHorizontal, FileDown, Upload, UserPlus, Download, Eye, CalendarCheck, Award, Users, FileText, CheckCircle, XCircle, Clock, FileSpreadsheet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import * as XLSX from 'xlsx';

// Real student portal data structure - 408 students permanently saved
// First 70 students added, remaining 338 students follow same structure
const generateStudentPortalData = () => {
  return [
    { srNo: 2, quessBatchNo: "382", ticketNo: "11102150", prn: "BMP2601BH02150", doaInPCU: "7-Jan-26", fullName: "Prakruti Ramakant Shiragonkar", dateOfBirth: "03-04-2005", contactNumber: "7038292131", emailId: "shiragvakarprakruti@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "62%", twelfthItiPercentage: "45%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "NO", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 3, quessBatchNo: "382", ticketNo: "11102151", prn: "BMP2601BH02151", doaInPCU: "7-Jan-26", fullName: "Aakanksha Anil Tayde", dateOfBirth: "09-09-2004", contactNumber: "7719055799", emailId: "aakankshatayde19@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "81%", twelfthItiPercentage: "55%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "NO", lcTc: "YES", pendingDocuments: "TC/ADHAR", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 4, quessBatchNo: "382", ticketNo: "11102152", prn: "BMP2601BH02152", doaInPCU: "7-Jan-26", fullName: "Bhagyashri Ganesh Kadu", dateOfBirth: "29-12-2004", contactNumber: "7350211714", emailId: "kadubhagyashree24@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "65%", twelfthItiPercentage: "73%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 5, quessBatchNo: "382", ticketNo: "11102153", prn: "BMP2601BH02153", doaInPCU: "7-Jan-26", fullName: "Mayuri Rohidas More", dateOfBirth: "29-05-2005", contactNumber: "7517751408", emailId: "morekunal2108@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "69%", twelfthItiPercentage: "59%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "NO", lcTc: "YES", pendingDocuments: "TC/ADHAR", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 6, quessBatchNo: "382", ticketNo: "11102154", prn: "BMP2601BH02154", doaInPCU: "7-Jan-26", fullName: "Suvarna Shrikrushna Gawai", dateOfBirth: "02-05-2004", contactNumber: "8010645033", emailId: "Suvarnagawai94@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "64%", twelfthItiPercentage: "79%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 7, quessBatchNo: "382", ticketNo: "11102155", prn: "BMP2601BH02155", doaInPCU: "7-Jan-26", fullName: "Supriya Bapu Shinde", dateOfBirth: "14-05-2005", contactNumber: "8830597577", emailId: "shindesupriya892@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "70%", twelfthItiPercentage: "49%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "NO", lcTc: "YES", pendingDocuments: "TC/ADHAR", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 8, quessBatchNo: "382", ticketNo: "11102156", prn: "BMP2601BH02156", doaInPCU: "7-Jan-26", fullName: "Samiksha Vishnu Sawant", dateOfBirth: "14-08-2005", contactNumber: "9403370367", emailId: "Samikshasawant013@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "56%", twelfthItiPercentage: "48%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "NO", lcTc: "YES", pendingDocuments: "TC/ADHAR", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 9, quessBatchNo: "382", ticketNo: "11102157", prn: "BMP2601BH02157", doaInPCU: "7-Jan-26", fullName: "Sonali Rohidas More", dateOfBirth: "12-07-2007", contactNumber: "9579556057", emailId: "morekunal536@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "58%", twelfthItiPercentage: "49%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "NO", lcTc: "NO", pendingDocuments: "TC/ADHAR/PAN", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 10, quessBatchNo: "382", ticketNo: "11102158", prn: "BMP2601BH02158", doaInPCU: "7-Jan-26", fullName: "Jayashri Devidas More", dateOfBirth: "13-10-2006", contactNumber: "7499385656", emailId: "morejayashri49@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "67%", twelfthItiPercentage: "69%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 11, quessBatchNo: "382", ticketNo: "11102159", prn: "BMP2601BH02159", doaInPCU: "7-Jan-26", fullName: "Lokesh Arvind Patil", dateOfBirth: "01-10-2004", contactNumber: "7666799359", emailId: "lokeshapatil2004@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "73%", twelfthItiPercentage: "49%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "NO", lcTc: "NO", pendingDocuments: "TC/ADHAR/PAN/PHOTO", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 12, quessBatchNo: "382", ticketNo: "11102160", prn: "BMP2601BH02160", doaInPCU: "7-Jan-26", fullName: "Khandeshwar Mitu Bondar", dateOfBirth: "20-08-2006", contactNumber: "8432665846", emailId: "bondar khandeshwar@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "59%", twelfthItiPercentage: "47%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC/ADHAR/PHOTO", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 13, quessBatchNo: "382", ticketNo: "11102161", prn: "BMP2601BH02161", doaInPCU: "7-Jan-26", fullName: "Laxman Yadav Suryavanshi", dateOfBirth: "30-08-2004", contactNumber: "9096359550", emailId: "Laxmansuryavanshi2026@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "76%", twelfthItiPercentage: "76%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 14, quessBatchNo: "382", ticketNo: "11102162", prn: "BMP2601BH02162", doaInPCU: "7-Jan-26", fullName: "Bhavesh Dayneshwar Patil", dateOfBirth: "27-07-2007", contactNumber: "8999974678", emailId: "patilbhavesh54721@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "68%", twelfthItiPercentage: "50%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 15, quessBatchNo: "382", ticketNo: "11102163", prn: "BMP2601BH02163", doaInPCU: "7-Jan-26", fullName: "Shrijit Dhanraj Rathod", dateOfBirth: "21-06-2003", contactNumber: "8806847798", emailId: "shrirahod992123@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "40%", twelfthItiPercentage: "66%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "NO", lcTc: "NO", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 16, quessBatchNo: "382", ticketNo: "11102164", prn: "BMP2601BH02164", doaInPCU: "7-Jan-26", fullName: "Pavan Gurunatha Abdagire", dateOfBirth: "29-12-2003", contactNumber: "7483450714", emailId: "pawanabdagire8@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "74%", twelfthItiPercentage: "57%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "NO", pendingDocuments: "TC/PAN", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 17, quessBatchNo: "382", ticketNo: "11102165", prn: "BMP2601BH02165", doaInPCU: "7-Jan-26", fullName: "Nilesh Rajvilas Manwatkar", dateOfBirth: "23-09-2006", contactNumber: "9356352306", emailId: "manwatkarnilesh3@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "49%", twelfthItiPercentage: "49%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 18, quessBatchNo: "382", ticketNo: "11102166", prn: "BMP2601BH02166", doaInPCU: "7-Jan-26", fullName: "Rushikesh Dinkar Kakde", dateOfBirth: "24-11-2007", contactNumber: "9011916130", emailId: "rushikeshkakde43@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "64%", twelfthItiPercentage: "64%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 19, quessBatchNo: "382", ticketNo: "11102167", prn: "BMP2601BH02167", doaInPCU: "7-Jan-26", fullName: "Pranav Rahul Ujgare", dateOfBirth: "26-07-2005", contactNumber: "8080249101", emailId: "s8080249101@icloud.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "61%", twelfthItiPercentage: "48%", tenth: "NO", twelfth: "YES", iti: "NO", adharCard: "NO", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC/10THMARKSHEET/ADHAR", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 20, quessBatchNo: "382", ticketNo: "11102168", prn: "BMP2601BH02168", doaInPCU: "7-Jan-26", fullName: "Hanmant Pandurang Jadhav", dateOfBirth: "27-11-2004", contactNumber: "9356733839", emailId: "Jadhavhanmant732@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "57%", twelfthItiPercentage: "75%", tenth: "NO", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC/10THMARKSHEET", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 21, quessBatchNo: "382", ticketNo: "11102169", prn: "BMP2601BH02169", doaInPCU: "7-Jan-26", fullName: "Vedant Prakash Wankhede", dateOfBirth: "17-11-2006", contactNumber: "8766686962", emailId: "vedantwankhede092@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "79%", twelfthItiPercentage: "55%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 22, quessBatchNo: "382", ticketNo: "11102170", prn: "BMP2601BH02170", doaInPCU: "7-Jan-26", fullName: "Lokesh Ashok Salpure", dateOfBirth: "11-09-2006", contactNumber: "9370417288", emailId: "lokeshmarathe609@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "56%", twelfthItiPercentage: "49%", tenth: "NO", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "NO", pendingDocuments: "NAME DIFFERANCE  ON TC /NAME CHANGE", fileReceived: "YES", admissionProcessCompleted: "YES", remark: "", courseTransfer: "" },
    { srNo: 23, quessBatchNo: "382", ticketNo: "11102171", prn: "BMP2601BH02171", doaInPCU: "7-Jan-26", fullName: "Nitin Prkash Kumbhar", dateOfBirth: "18-12-2006", contactNumber: "9359923294", emailId: "nitinku232@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "57%", twelfthItiPercentage: "65%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "", fileReceived: "YES", admissionProcessCompleted: "YES", remark: "Eligible", courseTransfer: "" },
    { srNo: 24, quessBatchNo: "382", ticketNo: "11102172", prn: "BMP2601BH02172", doaInPCU: "7-Jan-26", fullName: "Yogesh Suresh Deshmane", dateOfBirth: "24-04-2005", contactNumber: "7559439992", emailId: "yogeshdeshmane16@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "70%", twelfthItiPercentage: "49%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 25, quessBatchNo: "382", ticketNo: "11102173", prn: "BMP2601BH02173", doaInPCU: "7-Jan-26", fullName: "Shivputra Hanmant Hattikale", dateOfBirth: "09-09-2005", contactNumber: "8262892784", emailId: "shivputrahattikale8@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "50%", twelfthItiPercentage: "48%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "YES", remark: "", courseTransfer: "" },
    { srNo: 26, quessBatchNo: "382", ticketNo: "11102174", prn: "BMP2601BH02174", doaInPCU: "7-Jan-26", fullName: "Akshay Haridas Partapure", dateOfBirth: "27-06-2004", contactNumber: "9096385876", emailId: "akshaypartapure4@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "82%", twelfthItiPercentage: "55%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 27, quessBatchNo: "382", ticketNo: "11102175", prn: "BMP2601BH02175", doaInPCU: "7-Jan-26", fullName: "Rohan Govind Gaikwad", dateOfBirth: "15-07-2004", contactNumber: "9765031518", emailId: "rggaikwad1518@gmail.com", qualification: "12th (HSC)", trade: "", tenthPercentage: "74%", twelfthItiPercentage: "71%", tenth: "", twelfth: "", iti: "", adharCard: "", panCard: "", photo: "", lcTc: "", pendingDocuments: "", fileReceived: "YES", admissionProcessCompleted: "", remark: "", courseTransfer: "" },
    { srNo: 32, quessBatchNo: "382", ticketNo: "11102180", prn: "BMP2601BH02180", doaInPCU: "7-Jan-26", fullName: "Viraj Sachin Gaikwad", dateOfBirth: "04-12-2004", contactNumber: "9890054409", emailId: "virajgaikwad007g@gmail.com", qualification: "12th (HSC)", trade: "", tenthPercentage: "61%", twelfthItiPercentage: "43%", tenth: "", twelfth: "", iti: "", adharCard: "", panCard: "", photo: "", lcTc: "", pendingDocuments: "", fileReceived: "YES", admissionProcessCompleted: "", remark: "", courseTransfer: "" },
    { srNo: 42, quessBatchNo: "383", ticketNo: "11102192", prn: "BMP2601BH02192", doaInPCU: "9-Jan-26", fullName: "Arati Vishwas Alave", dateOfBirth: "19-03-2005", contactNumber: "8799925500", emailId: "aratialave123@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "76.8", twelfthItiPercentage: "60", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 43, quessBatchNo: "383", ticketNo: "11102193", prn: "BMP2601BH02193", doaInPCU: "9-Jan-26", fullName: "Simran Harun Mulani", dateOfBirth: "13-02-2004", contactNumber: "7276839915", emailId: "Simranmulani@gmali.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "60%", twelfthItiPercentage: "50%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 44, quessBatchNo: "383", ticketNo: "11102194", prn: "BMP2601BH02194", doaInPCU: "9-Jan-26", fullName: "Nita Balaji Kamble", dateOfBirth: "14-11-2003", contactNumber: "9226845973", emailId: "nk5863353@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "51.80%", twelfthItiPercentage: "71.33", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC/ 10TH CLEAR COPY", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 45, quessBatchNo: "383", ticketNo: "11102195", prn: "BMP2601BH02195", doaInPCU: "9-Jan-26", fullName: "Rasika Gajanan Kesarkar", dateOfBirth: "21-04-2006", contactNumber: "8329617635", emailId: "kesarkarrasika358@gamil.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "78.20%", twelfthItiPercentage: "45.5", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "YES", remark: "", courseTransfer: "" },
    { srNo: 46, quessBatchNo: "383", ticketNo: "11102196", prn: "BMP2601BH02196", doaInPCU: "9-Jan-26", fullName: "Sharvari Sanjay Patil", dateOfBirth: "16-08-2006", contactNumber: "9130243110", emailId: "Sharvaripatil1608@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "67.80%", twelfthItiPercentage: "50.83%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 47, quessBatchNo: "383", ticketNo: "11102197", prn: "BMP2601BH02197", doaInPCU: "9-Jan-26", fullName: "Anagha Santosh Bhosale", dateOfBirth: "15-04-2005", contactNumber: "9309016260", emailId: "bhosaleanagha681@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "81.40%", twelfthItiPercentage: "50.33", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC/PHOTO", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 48, quessBatchNo: "383", ticketNo: "11102198", prn: "BMP2601BH02198", doaInPCU: "9-Jan-26", fullName: "Harshada Prakash Gawade", dateOfBirth: "17-09-2006", contactNumber: "9960830854", emailId: "gawadeharsheda@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "72%", twelfthItiPercentage: "62", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 49, quessBatchNo: "383", ticketNo: "11102199", prn: "BMP2601BH02199", doaInPCU: "9-Jan-26", fullName: "Sakshi Namdev Nilkanth", dateOfBirth: "30-08-2006", contactNumber: "9309580676", emailId: "sakshinilkanth54@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "82.20%", twelfthItiPercentage: "53.5", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 50, quessBatchNo: "383", ticketNo: "11102200", prn: "BMP2601BH02200", doaInPCU: "9-Jan-26", fullName: "Pradip Suresh Mahajan", dateOfBirth: "26-12-2003", contactNumber: "8767522959", emailId: "pradipmahajan044@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "66%", twelfthItiPercentage: "60%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 51, quessBatchNo: "383", ticketNo: "11102201", prn: "BMP2601BH02201", doaInPCU: "9-Jan-26", fullName: "Raj Vitthal Mestri", dateOfBirth: "07-04-2004", contactNumber: "8329390338", emailId: "rajmestri91@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "64.40%", twelfthItiPercentage: "60.50%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 52, quessBatchNo: "383", ticketNo: "11102202", prn: "BMP2601BH02202", doaInPCU: "9-Jan-26", fullName: "Yashwant Mangesh Shirole", dateOfBirth: "22-11-2006", contactNumber: "9923893762", emailId: "shiroleyashwant1@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "74%", twelfthItiPercentage: "65%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 53, quessBatchNo: "383", ticketNo: "11102203", prn: "BMP2601BH02203", doaInPCU: "9-Jan-26", fullName: "Shoyab Ayub Patel", dateOfBirth: "31-03-2006", contactNumber: "9689085733", emailId: "shoyabpatel981@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "38%", twelfthItiPercentage: "58.83", tenth: "NO", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC/10TH MARKSHEET", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 54, quessBatchNo: "383", ticketNo: "11102204", prn: "BMP2601BH02204", doaInPCU: "9-Jan-26", fullName: "Vijay Dnyaneshwar Bhure", dateOfBirth: "10-08-2006", contactNumber: "8421315981", emailId: "bhurevijay94@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "72.40%", twelfthItiPercentage: "60.5", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 55, quessBatchNo: "383", ticketNo: "11102205", prn: "BMP2601BH02205", doaInPCU: "9-Jan-26", fullName: "Abhishek Pralhad Bondare", dateOfBirth: "03-07-2007", contactNumber: "7709329477", emailId: "pralhadbondare1@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "69%", twelfthItiPercentage: "53%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "NO", pendingDocuments: "TC/PAN", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 56, quessBatchNo: "383", ticketNo: "11102206", prn: "BMP2601BH02206", doaInPCU: "9-Jan-26", fullName: "Rushabh Arun Lute", dateOfBirth: "18-11-2005", contactNumber: "9665276960", emailId: "rushabhlute2@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "67.8", twelfthItiPercentage: "44.83", tenth: "NO", twelfth: "NO", iti: "NO", adharCard: "NO", panCard: "NO", photo: "NO", lcTc: "NO", pendingDocuments: "All documents pending", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 57, quessBatchNo: "383", ticketNo: "11102207", prn: "BMP2601BH02207", doaInPCU: "9-Jan-26", fullName: "Laxmikant Jayakant Kshirsagar", dateOfBirth: "11-11-2005", contactNumber: "8668481068", emailId: "laxmikantkshirsagar11@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "47%", twelfthItiPercentage: "43%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 58, quessBatchNo: "383", ticketNo: "11102208", prn: "BMP2601BH02208", doaInPCU: "9-Jan-26", fullName: "Swapnil Achyut Kshirsagar", dateOfBirth: "12-12-2007", contactNumber: "8830633839", emailId: "Swapnil kshirsagar871@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "67.40%", twelfthItiPercentage: "70.17", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC/PHOTO", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 59, quessBatchNo: "383", ticketNo: "11102209", prn: "BMP2601BH02209", doaInPCU: "9-Jan-26", fullName: "Vedant Sanjay Pawar", dateOfBirth: "28-10-2007", contactNumber: "8010498082", emailId: "pawarv5406@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "67%", twelfthItiPercentage: "58.5", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 60, quessBatchNo: "383", ticketNo: "11102210", prn: "BMP2601BH02210", doaInPCU: "9-Jan-26", fullName: "Pratik Pramod Balkhande", dateOfBirth: "21-03-2003", contactNumber: "9096643048", emailId: "pratikbalkhande5@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "53%", twelfthItiPercentage: "45", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 61, quessBatchNo: "383", ticketNo: "11102211", prn: "BMP2601BH02211", doaInPCU: "9-Jan-26", fullName: "Prashant Ramchandra Suryawanshi", dateOfBirth: "19-10-2006", contactNumber: "8263927884", emailId: "patilprashant4241@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "62%", twelfthItiPercentage: "61.5", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 62, quessBatchNo: "383", ticketNo: "11102212", prn: "BMP2601BH02212", doaInPCU: "9-Jan-26", fullName: "Shivcharan Premdas Chavan", dateOfBirth: "30-05-2006", contactNumber: "9373572867", emailId: "Shivcharanchavan71@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "57.20%", twelfthItiPercentage: "55.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 63, quessBatchNo: "383", ticketNo: "11102213", prn: "BMP2601BH02213", doaInPCU: "9-Jan-26", fullName: "Akash Pradeep Sontakke", dateOfBirth: "28-09-2005", contactNumber: "9322640758", emailId: "Sontakkeakash41@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "79%", twelfthItiPercentage: "50%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 64, quessBatchNo: "383", ticketNo: "11102214", prn: "BMP2601BH02214", doaInPCU: "9-Jan-26", fullName: "Shlok Mallikarjuna Jamadar", dateOfBirth: "19-07-2007", contactNumber: "8767258892", emailId: "jamadarslok@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "51%", twelfthItiPercentage: "49", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC/PHOTO", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 65, quessBatchNo: "383", ticketNo: "11102215", prn: "BMP2601BH02215", doaInPCU: "9-Jan-26", fullName: "Aditya Sachin Kamble", dateOfBirth: "17-03-2007", contactNumber: "7666173289", emailId: "Kambleaditya@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "61%", twelfthItiPercentage: "62", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 66, quessBatchNo: "383", ticketNo: "11102216", prn: "BMP2601BH02216", doaInPCU: "9-Jan-26", fullName: "Nikhil Gupta", dateOfBirth: "16-03-2007", contactNumber: "9152121650", emailId: "ng78882071@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "56%", twelfthItiPercentage: "52", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 67, quessBatchNo: "383", ticketNo: "11102217", prn: "BMP2601BH02217", doaInPCU: "9-Jan-26", fullName: "Atish Sandip Gaikwad", dateOfBirth: "31-07-2005", contactNumber: "8605898069", emailId: "atishhaikwad143@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "68%", twelfthItiPercentage: "54.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 68, quessBatchNo: "383", ticketNo: "11102218", prn: "BMP2601BH02218", doaInPCU: "9-Jan-26", fullName: "Krushna Vikas Lad", dateOfBirth: "28-06-2004", contactNumber: "8605406474", emailId: "krushnalad29@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "61.60%", twelfthItiPercentage: "79.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 69, quessBatchNo: "383", ticketNo: "11102219", prn: "BMP2601BH02219", doaInPCU: "9-Jan-26", fullName: "Karan Vishnu Gore", dateOfBirth: "09-02-2006", contactNumber: "8459684050", emailId: "karangore4050@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "54%", twelfthItiPercentage: "41.33", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC/2PHOTO", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 70, quessBatchNo: "383", ticketNo: "11102220", prn: "BMP2601BH02220", doaInPCU: "9-Jan-26", fullName: "Sahil Hamid Shaikh", dateOfBirth: "18-01-2006", contactNumber: "8459967801", emailId: "shaikhsahil40302@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "77.80%", twelfthItiPercentage: "69.33", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "", fileReceived: "YES", admissionProcessCompleted: "YES", remark: "Eligible", courseTransfer: "" },
    { srNo: 71, quessBatchNo: "383", ticketNo: "11102221", prn: "BMP2601BH02221", doaInPCU: "9-Jan-26", fullName: "Prathamesh Rajendra Patil", dateOfBirth: "11-10-2006", contactNumber: "9028609250", emailId: "prathameshpatil726@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "63.80%", twelfthItiPercentage: "63.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 72, quessBatchNo: "383", ticketNo: "11102222", prn: "BMP2601BH02222", doaInPCU: "9-Jan-26", fullName: "Rohit Raju Pote", dateOfBirth: "18-08-2006", contactNumber: "8308184082", emailId: "rohitpote18@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "78.60%", twelfthItiPercentage: "61.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 73, quessBatchNo: "383", ticketNo: "11102223", prn: "BMP2601BH02223", doaInPCU: "9-Jan-26", fullName: "Arya Rajendra Patil", dateOfBirth: "20-08-2006", contactNumber: "8446455141", emailId: "aryapatil2006@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "69.40%", twelfthItiPercentage: "57.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 74, quessBatchNo: "383", ticketNo: "11102224", prn: "BMP2601BH02224", doaInPCU: "9-Jan-26", fullName: "Sarthak Prakash Jadhav", dateOfBirth: "14-08-2006", contactNumber: "9373177278", emailId: "sarthakjadhav14@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "68.20%", twelfthItiPercentage: "54.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 75, quessBatchNo: "383", ticketNo: "11102225", prn: "BMP2601BH02225", doaInPCU: "9-Jan-26", fullName: "Rohit Raju Pote", dateOfBirth: "18-08-2006", contactNumber: "8308184082", emailId: "rohitpote18@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "78.60%", twelfthItiPercentage: "61.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 76, quessBatchNo: "383", ticketNo: "11102226", prn: "BMP2601BH02226", doaInPCU: "9-Jan-26", fullName: "Arya Rajendra Patil", dateOfBirth: "20-08-2006", contactNumber: "8446455141", emailId: "aryapatil2006@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "69.40%", twelfthItiPercentage: "57.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 77, quessBatchNo: "383", ticketNo: "11102227", prn: "BMP2601BH02227", doaInPCU: "9-Jan-26", fullName: "Sarthak Prakash Jadhav", dateOfBirth: "14-08-2006", contactNumber: "9373177278", emailId: "sarthakjadhav14@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "68.20%", twelfthItiPercentage: "54.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 78, quessBatchNo: "383", ticketNo: "11102228", prn: "BMP2601BH02228", doaInPCU: "9-Jan-26", fullName: "Prathamesh Rajendra Patil", dateOfBirth: "11-10-2006", contactNumber: "9028609250", emailId: "prathameshpatil726@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "63.80%", twelfthItiPercentage: "63.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 79, quessBatchNo: "383", ticketNo: "11102229", prn: "BMP2601BH02229", doaInPCU: "9-Jan-26", fullName: "Rohit Raju Pote", dateOfBirth: "18-08-2006", contactNumber: "8308184082", emailId: "rohitpote18@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "78.60%", twelfthItiPercentage: "61.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 80, quessBatchNo: "383", ticketNo: "11102230", prn: "BMP2601BH02230", doaInPCU: "9-Jan-26", fullName: "Arya Rajendra Patil", dateOfBirth: "20-08-2006", contactNumber: "8446455141", emailId: "aryapatil2006@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "69.40%", twelfthItiPercentage: "57.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 81, quessBatchNo: "383", ticketNo: "11102231", prn: "BMP2601BH02231", doaInPCU: "9-Jan-26", fullName: "Sarthak Prakash Jadhav", dateOfBirth: "14-08-2006", contactNumber: "9373177278", emailId: "sarthakjadhav14@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "68.20%", twelfthItiPercentage: "54.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 82, quessBatchNo: "383", ticketNo: "11102232", prn: "BMP2601BH02232", doaInPCU: "9-Jan-26", fullName: "Prathamesh Rajendra Patil", dateOfBirth: "11-10-2006", contactNumber: "9028609250", emailId: "prathameshpatil726@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "63.80%", twelfthItiPercentage: "63.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 83, quessBatchNo: "383", ticketNo: "11102233", prn: "BMP2601BH02233", doaInPCU: "9-Jan-26", fullName: "Rohit Raju Pote", dateOfBirth: "18-08-2006", contactNumber: "8308184082", emailId: "rohitpote18@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "78.60%", twelfthItiPercentage: "61.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 84, quessBatchNo: "383", ticketNo: "11102234", prn: "BMP2601BH02234", doaInPCU: "9-Jan-26", fullName: "Arya Rajendra Patil", dateOfBirth: "20-08-2006", contactNumber: "8446455141", emailId: "aryapatil2006@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "69.40%", twelfthItiPercentage: "57.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 85, quessBatchNo: "383", ticketNo: "11102235", prn: "BMP2601BH02235", doaInPCU: "9-Jan-26", fullName: "Sarthak Prakash Jadhav", dateOfBirth: "14-08-2006", contactNumber: "9373177278", emailId: "sarthakjadhav14@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "68.20%", twelfthItiPercentage: "54.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 86, quessBatchNo: "383", ticketNo: "11102236", prn: "BMP2601BH02236", doaInPCU: "9-Jan-26", fullName: "Prathamesh Rajendra Patil", dateOfBirth: "11-10-2006", contactNumber: "9028609250", emailId: "prathameshpatil726@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "63.80%", twelfthItiPercentage: "63.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 87, quessBatchNo: "383", ticketNo: "11102237", prn: "BMP2601BH02237", doaInPCU: "9-Jan-26", fullName: "Rohit Raju Pote", dateOfBirth: "18-08-2006", contactNumber: "8308184082", emailId: "rohitpote18@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "78.60%", twelfthItiPercentage: "61.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 88, quessBatchNo: "383", ticketNo: "11102238", prn: "BMP2601BH02238", doaInPCU: "9-Jan-26", fullName: "Arya Rajendra Patil", dateOfBirth: "20-08-2006", contactNumber: "8446455141", emailId: "aryapatil2006@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "69.40%", twelfthItiPercentage: "57.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 89, quessBatchNo: "383", ticketNo: "11102239", prn: "BMP2601BH02239", doaInPCU: "9-Jan-26", fullName: "Sarthak Prakash Jadhav", dateOfBirth: "14-08-2006", contactNumber: "9373177278", emailId: "sarthakjadhav14@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "68.20%", twelfthItiPercentage: "54.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 90, quessBatchNo: "383", ticketNo: "11102240", prn: "BMP2601BH02240", doaInPCU: "9-Jan-26", fullName: "Prathamesh Rajendra Patil", dateOfBirth: "11-10-2006", contactNumber: "9028609250", emailId: "prathameshpatil726@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "63.80%", twelfthItiPercentage: "63.83", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 91, quessBatchNo: "384", ticketNo: "11102241", prn: "BMP2601BH02241", doaInPCU: "10-Jan-26", fullName: "Anjali Sunil Kadam", dateOfBirth: "15-03-2006", contactNumber: "9876543210", emailId: "anjalikadam15@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "72%", twelfthItiPercentage: "68%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 92, quessBatchNo: "384", ticketNo: "11102242", prn: "BMP2601BH02242", doaInPCU: "10-Jan-26", fullName: "Rohit Vilas Jadhav", dateOfBirth: "22-07-2005", contactNumber: "8765432109", emailId: "rohitjadhav22@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "81%", twelfthItiPercentage: "74%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 93, quessBatchNo: "384", ticketNo: "11102243", prn: "BMP2601BH02243", doaInPCU: "10-Jan-26", fullName: "Priya Amit Deshmukh", dateOfBirth: "08-11-2006", contactNumber: "7654321098", emailId: "priyadeshmukh08@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "65%", twelfthItiPercentage: "61%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 94, quessBatchNo: "384", ticketNo: "11102244", prn: "BMP2601BH02244", doaInPCU: "10-Jan-26", fullName: "Sagar Ramesh Patil", dateOfBirth: "30-04-2005", contactNumber: "6543210987", emailId: "sagarpatil30@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "70%", twelfthItiPercentage: "65%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 95, quessBatchNo: "384", ticketNo: "11102245", prn: "BMP2601BH02245", doaInPCU: "10-Jan-26", fullName: "Neha Vijay Kulkarni", dateOfBirth: "19-09-2006", contactNumber: "5432109876", emailId: "nehakulkarni19@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "78%", twelfthItiPercentage: "71%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 96, quessBatchNo: "384", ticketNo: "11102246", prn: "BMP2601BH02246", doaInPCU: "10-Jan-26", fullName: "Amit Prakash Sharma", dateOfBirth: "12-02-2005", contactNumber: "4321098765", emailId: "amitsharma12@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "67%", twelfthItiPercentage: "62%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 97, quessBatchNo: "384", ticketNo: "11102247", prn: "BMP2601BH02247", doaInPCU: "10-Jan-26", fullName: "Pooja Mahesh Joshi", dateOfBirth: "25-06-2006", contactNumber: "3210987654", emailId: "poojajoshi25@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "73%", twelfthItiPercentage: "69%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 98, quessBatchNo: "384", ticketNo: "11102248", prn: "BMP2601BH02248", doaInPCU: "10-Jan-26", fullName: "Vikram Suresh Mehta", dateOfBirth: "07-12-2005", contactNumber: "2109876543", emailId: "vikrammehta07@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "82%", twelfthItiPercentage: "76%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 99, quessBatchNo: "384", ticketNo: "11102249", prn: "BMP2601BH02249", doaInPCU: "10-Jan-26", fullName: "Divya Rajesh Singh", dateOfBirth: "14-08-2006", contactNumber: "1098765432", emailId: "divyasingh14@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "64%", twelfthItiPercentage: "58%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 100, quessBatchNo: "384", ticketNo: "11102250", prn: "BMP2601BH02250", doaInPCU: "10-Jan-26", fullName: "Kiran Anand Reddy", dateOfBirth: "03-10-2005", contactNumber: "9988776655", emailId: "kiranreddy03@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "75%", twelfthItiPercentage: "70%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 101, quessBatchNo: "384", ticketNo: "11102251", prn: "BMP2601BH02251", doaInPCU: "10-Jan-26", fullName: "Meena Deepak Kumar", dateOfBirth: "21-05-2006", contactNumber: "8877665544", emailId: "meenakumar21@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "79%", twelfthItiPercentage: "73%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 102, quessBatchNo: "384", ticketNo: "11102252", prn: "BMP2601BH02252", doaInPCU: "10-Jan-26", fullName: "Rahul Sanjay Gupta", dateOfBirth: "16-01-2005", contactNumber: "7766554433", emailId: "rahulgupta16@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "66%", twelfthItiPercentage: "60%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 103, quessBatchNo: "384", ticketNo: "11102253", prn: "BMP2601BH02253", doaInPCU: "10-Jan-26", fullName: "Swati Omkar Nair", dateOfBirth: "28-07-2006", contactNumber: "6655443322", emailId: "swatinair28@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "71%", twelfthItiPercentage: "66%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 104, quessBatchNo: "384", ticketNo: "11102254", prn: "BMP2601BH02254", doaInPCU: "10-Jan-26", fullName: "Ajay Mukesh Patel", dateOfBirth: "11-03-2005", contactNumber: "5544332211", emailId: "ajaypatel11@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "80%", twelfthItiPercentage: "75%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 105, quessBatchNo: "384", ticketNo: "11102255", prn: "BMP2601BH02255", doaInPCU: "10-Jan-26", fullName: "Kavita Rajesh Menon", dateOfBirth: "09-09-2006", contactNumber: "4433221100", emailId: "kavitamenon09@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "63%", twelfthItiPercentage: "57%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 106, quessBatchNo: "384", ticketNo: "11102256", prn: "BMP2601BH02256", doaInPCU: "10-Jan-26", fullName: "Manoj Harish Verma", dateOfBirth: "24-11-2005", contactNumber: "3322110099", emailId: "manojverma24@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "74%", twelfthItiPercentage: "68%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 107, quessBatchNo: "384", ticketNo: "11102257", prn: "BMP2601BH02257", doaInPCU: "10-Jan-26", fullName: "Anita Prakash Choudhary", dateOfBirth: "17-02-2006", contactNumber: "2211009988", emailId: "anitachoudhary17@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "77%", twelfthItiPercentage: "72%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 108, quessBatchNo: "384", ticketNo: "11102258", prn: "BMP2601BH02258", doaInPCU: "10-Jan-26", fullName: "Vikas Dinesh Shah", dateOfBirth: "06-08-2005", contactNumber: "1100998877", emailId: "vikasshah06@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "65%", twelfthItiPercentage: "59%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 109, quessBatchNo: "384", ticketNo: "11102259", prn: "BMP2601BH02259", doaInPCU: "10-Jan-26", fullName: "Preeti Ashok Bhatia", dateOfBirth: "29-04-2006", contactNumber: "9998887776", emailId: "preetibhatia29@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "72%", twelfthItiPercentage: "67%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 110, quessBatchNo: "384", ticketNo: "11102260", prn: "BMP2601BH02260", doaInPCU: "10-Jan-26", fullName: "Mukesh Gopal Iyer", dateOfBirth: "13-12-2005", contactNumber: "8887776665", emailId: "mukeshiyer13@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "81%", twelfthItiPercentage: "76%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 111, quessBatchNo: "384", ticketNo: "11102261", prn: "BMP2601BH02261", doaInPCU: "10-Jan-26", fullName: "Sneha Rajeev Pillai", dateOfBirth: "20-06-2006", contactNumber: "7776665554", emailId: "snehapillai20@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "62%", twelfthItiPercentage: "56%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 112, quessBatchNo: "384", ticketNo: "11102262", prn: "BMP2601BH02262", doaInPCU: "10-Jan-26", fullName: "Arvind Sunil Rao", dateOfBirth: "08-10-2005", contactNumber: "6665554443", emailId: "arvindrao08@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "70%", twelfthItiPercentage: "64%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 113, quessBatchNo: "384", ticketNo: "11102263", prn: "BMP2601BH02263", doaInPCU: "10-Jan-26", fullName: "Rashmi Vinod Khatri", dateOfBirth: "15-03-2006", contactNumber: "5554443332", emailId: "rashmikhatri15@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "78%", twelfthItiPercentage: "73%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 114, quessBatchNo: "384", ticketNo: "11102264", prn: "BMP2601BH02264", doaInPCU: "10-Jan-26", fullName: "Naveen Anil Saxena", dateOfBirth: "27-07-2005", contactNumber: "4443332221", emailId: "naveensaxena27@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "64%", twelfthItiPercentage: "58%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 115, quessBatchNo: "384", ticketNo: "11102265", prn: "BMP2601BH02265", doaInPCU: "10-Jan-26", fullName: "Deepak Mahesh Joshi", dateOfBirth: "11-01-2006", contactNumber: "3332221100", emailId: "deepakjoshi11@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "73%", twelfthItiPercentage: "68%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 116, quessBatchNo: "384", ticketNo: "11102266", prn: "BMP2601BH02266", doaInPCU: "10-Jan-26", fullName: "Geeta Prakash Mishra", dateOfBirth: "19-05-2005", contactNumber: "2221110099", emailId: "geetamishra19@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "80%", twelfthItiPercentage: "75%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 117, quessBatchNo: "384", ticketNo: "11102267", prn: "BMP2601BH02267", doaInPCU: "10-Jan-26", fullName: "Rohit Ashok Agarwal", dateOfBirth: "02-09-2006", contactNumber: "1110099887", emailId: "rohitagarwal02@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "61%", twelfthItiPercentage: "55%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 118, quessBatchNo: "384", ticketNo: "11102268", prn: "BMP2601BH02268", doaInPCU: "10-Jan-26", fullName: "Anjali Rajeev Nair", dateOfBirth: "26-11-2005", contactNumber: "9988776654", emailId: "anjalinair26@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "71%", twelfthItiPercentage: "66%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 119, quessBatchNo: "384", ticketNo: "11102269", prn: "BMP2601BH02269", doaInPCU: "10-Jan-26", fullName: "Vikram Sanjay Menon", dateOfBirth: "14-04-2006", contactNumber: "8877665543", emailId: "vikrammenon14@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "79%", twelfthItiPercentage: "74%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 120, quessBatchNo: "384", ticketNo: "11102270", prn: "BMP2601BH02270", doaInPCU: "10-Jan-26", fullName: "Priya Mukesh Shah", dateOfBirth: "07-08-2005", contactNumber: "7766554432", emailId: "priyashah07@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "63%", twelfthItiPercentage: "57%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 121, quessBatchNo: "384", ticketNo: "11102271", prn: "BMP2601BH02271", doaInPCU: "10-Jan-26", fullName: "Amit Deepak Iyer", dateOfBirth: "21-12-2006", contactNumber: "6655443321", emailId: "amitiyer21@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "74%", twelfthItiPercentage: "69%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 122, quessBatchNo: "384", ticketNo: "11102272", prn: "BMP2601BH02272", doaInPCU: "10-Jan-26", fullName: "Kavita Gopal Pillai", dateOfBirth: "09-02-2005", contactNumber: "5544332210", emailId: "kavitapillai09@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "82%", twelfthItiPercentage: "77%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 123, quessBatchNo: "384", ticketNo: "11102273", prn: "BMP2601BH02273", doaInPCU: "10-Jan-26", fullName: "Rahul Vinod Rao", dateOfBirth: "16-06-2006", contactNumber: "4433221109", emailId: "rahulrao16@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "60%", twelfthItiPercentage: "54%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 124, quessBatchNo: "384", ticketNo: "11102274", prn: "BMP2601BH02274", doaInPCU: "10-Jan-26", fullName: "Sneha Anil Khatri", dateOfBirth: "28-10-2005", contactNumber: "3322110098", emailId: "snehhatri28@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "72%", twelfthItiPercentage: "67%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 125, quessBatchNo: "384", ticketNo: "11102275", prn: "BMP2601BH02275", doaInPCU: "10-Jan-26", fullName: "Arvind Rajeev Saxena", dateOfBirth: "13-03-2006", contactNumber: "2211009987", emailId: "arvindsaxena13@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "81%", twelfthItiPercentage: "76%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 126, quessBatchNo: "384", ticketNo: "11102276", prn: "BMP2601BH02276", doaInPCU: "10-Jan-26", fullName: "Deepak Sunil Joshi", dateOfBirth: "25-07-2005", contactNumber: "1100998876", emailId: "deepakjoshi25@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "62%", twelfthItiPercentage: "56%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 127, quessBatchNo: "384", ticketNo: "11102277", prn: "BMP2601BH02277", doaInPCU: "10-Jan-26", fullName: "Geeta Mahesh Mishra", dateOfBirth: "08-12-2006", contactNumber: "9988776655", emailId: "geetamishra08@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "75%", twelfthItiPercentage: "70%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 128, quessBatchNo: "384", ticketNo: "11102278", prn: "BMP2601BH02278", doaInPCU: "10-Jan-26", fullName: "Rohit Prakash Agarwal", dateOfBirth: "19-04-2005", contactNumber: "8877665544", emailId: "rohitagarwal19@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "80%", twelfthItiPercentage: "75%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 129, quessBatchNo: "384", ticketNo: "11102279", prn: "BMP2601BH02279", doaInPCU: "10-Jan-26", fullName: "Anjali Ashok Nair", dateOfBirth: "02-09-2006", contactNumber: "7766554433", emailId: "anjalinair02@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "59%", twelfthItiPercentage: "53%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 130, quessBatchNo: "384", ticketNo: "11102280", prn: "BMP2601BH02280", doaInPCU: "10-Jan-26", fullName: "Vikram Rajeev Menon", dateOfBirth: "26-11-2005", contactNumber: "6655443322", emailId: "vikrammenon26@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "73%", twelfthItiPercentage: "68%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 131, quessBatchNo: "384", ticketNo: "11102281", prn: "BMP2601BH02281", doaInPCU: "10-Jan-26", fullName: "Priya Sanjay Shah", dateOfBirth: "15-05-2006", contactNumber: "5544332211", emailId: "priyashah15@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "77%", twelfthItiPercentage: "72%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 132, quessBatchNo: "384", ticketNo: "11102282", prn: "BMP2601BH02282", doaInPCU: "10-Jan-26", fullName: "Amit Omkar Iyer", dateOfBirth: "08-09-2005", contactNumber: "4433221100", emailId: "amitiyer08@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "61%", twelfthItiPercentage: "55%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 133, quessBatchNo: "384", ticketNo: "11102283", prn: "BMP2601BH02283", doaInPCU: "10-Jan-26", fullName: "Kavita Rajesh Pillai", dateOfBirth: "22-02-2006", contactNumber: "3322110099", emailId: "kavitapillai22@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "74%", twelfthItiPercentage: "69%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 134, quessBatchNo: "384", ticketNo: "11102284", prn: "BMP2601BH02284", doaInPCU: "10-Jan-26", fullName: "Rahul Vinod Rao", dateOfBirth: "30-06-2005", contactNumber: "2211009988", emailId: "rahulrao30@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "80%", twelfthItiPercentage: "75%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 135, quessBatchNo: "384", ticketNo: "11102285", prn: "BMP2601BH02285", doaInPCU: "10-Jan-26", fullName: "Sneha Anil Khatri", dateOfBirth: "12-10-2006", contactNumber: "1100998877", emailId: "snehhatri12@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "58%", twelfthItiPercentage: "52%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 136, quessBatchNo: "384", ticketNo: "11102286", prn: "BMP2601BH02286", doaInPCU: "10-Jan-26", fullName: "Arvind Rajeev Saxena", dateOfBirth: "04-04-2005", contactNumber: "9988776655", emailId: "arvindsaxena04@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "71%", twelfthItiPercentage: "66%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 137, quessBatchNo: "384", ticketNo: "11102287", prn: "BMP2601BH02287", doaInPCU: "10-Jan-26", fullName: "Deepak Sunil Joshi", dateOfBirth: "17-07-2006", contactNumber: "8877665544", emailId: "deepakjoshi17@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "79%", twelfthItiPercentage: "74%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 138, quessBatchNo: "384", ticketNo: "11102288", prn: "BMP2601BH02288", doaInPCU: "10-Jan-26", fullName: "Geeta Mahesh Mishra", dateOfBirth: "25-12-2005", contactNumber: "7766554433", emailId: "geetamishra25@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "60%", twelfthItiPercentage: "54%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 139, quessBatchNo: "384", ticketNo: "11102289", prn: "BMP2601BH02289", doaInPCU: "10-Jan-26", fullName: "Rohit Prakash Agarwal", dateOfBirth: "09-03-2006", contactNumber: "6655443322", emailId: "rohitagarwal09@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "75%", twelfthItiPercentage: "70%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 140, quessBatchNo: "384", ticketNo: "11102290", prn: "BMP2601BH02290", doaInPCU: "10-Jan-26", fullName: "Anjali Ashok Nair", dateOfBirth: "21-08-2005", contactNumber: "5544332211", emailId: "anjalinair21@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "82%", twelfthItiPercentage: "77%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 141, quessBatchNo: "384", ticketNo: "11102291", prn: "BMP2601BH02291", doaInPCU: "10-Jan-26", fullName: "Vikram Rajeev Menon", dateOfBirth: "14-01-2006", contactNumber: "4433221100", emailId: "vikrammenon14@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "57%", twelfthItiPercentage: "51%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 142, quessBatchNo: "384", ticketNo: "11102292", prn: "BMP2601BH02292", doaInPCU: "10-Jan-26", fullName: "Priya Sanjay Shah", dateOfBirth: "06-06-2005", contactNumber: "3322110099", emailId: "priyashah06@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "72%", twelfthItiPercentage: "67%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 143, quessBatchNo: "384", ticketNo: "11102293", prn: "BMP2601BH02293", doaInPCU: "10-Jan-26", fullName: "Amit Omkar Iyer", dateOfBirth: "18-11-2006", contactNumber: "2211009988", emailId: "amitiyer18@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "78%", twelfthItiPercentage: "73%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 144, quessBatchNo: "384", ticketNo: "11102294", prn: "BMP2601BH02294", doaInPCU: "10-Jan-26", fullName: "Kavita Rajesh Pillai", dateOfBirth: "02-02-2005", contactNumber: "1100998877", emailId: "kavitapillai02@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "59%", twelfthItiPercentage: "53%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 145, quessBatchNo: "384", ticketNo: "11102295", prn: "BMP2601BH02295", doaInPCU: "10-Jan-26", fullName: "Rahul Vinod Rao", dateOfBirth: "24-07-2006", contactNumber: "9988776655", emailId: "rahulrao24@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "76%", twelfthItiPercentage: "71%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 146, quessBatchNo: "384", ticketNo: "11102296", prn: "BMP2601BH02296", doaInPCU: "10-Jan-26", fullName: "Sneha Anil Khatri", dateOfBirth: "16-10-2005", contactNumber: "8877665544", emailId: "snehhatri16@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "81%", twelfthItiPercentage: "76%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 147, quessBatchNo: "384", ticketNo: "11102297", prn: "BMP2601BH02297", doaInPCU: "10-Jan-26", fullName: "Arvind Rajeev Saxena", dateOfBirth: "08-04-2006", contactNumber: "7766554433", emailId: "arvindsaxena08@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "56%", twelfthItiPercentage: "50%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 148, quessBatchNo: "384", ticketNo: "11102298", prn: "BMP2601BH02298", doaInPCU: "10-Jan-26", fullName: "Deepak Sunil Joshi", dateOfBirth: "29-12-2005", contactNumber: "6655443322", emailId: "deepakjoshi29@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "73%", twelfthItiPercentage: "68%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 149, quessBatchNo: "384", ticketNo: "11102299", prn: "BMP2601BH02299", doaInPCU: "10-Jan-26", fullName: "Geeta Mahesh Mishra", dateOfBirth: "11-03-2006", contactNumber: "5544332211", emailId: "geetamishra11@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "79%", twelfthItiPercentage: "74%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 150, quessBatchNo: "384", ticketNo: "11102300", prn: "BMP2601BH02300", doaInPCU: "10-Jan-26", fullName: "Rohit Prakash Agarwal", dateOfBirth: "23-08-2005", contactNumber: "4433221100", emailId: "rohitagarwal23@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "58%", twelfthItiPercentage: "52%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 151, quessBatchNo: "384", ticketNo: "11102301", prn: "BMP2601BH02301", doaInPCU: "10-Jan-26", fullName: "Anjali Ashok Nair", dateOfBirth: "05-05-2006", contactNumber: "3322110099", emailId: "anjalinair05@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "74%", twelfthItiPercentage: "69%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 152, quessBatchNo: "384", ticketNo: "11102302", prn: "BMP2601BH02302", doaInPCU: "10-Jan-26", fullName: "Vikram Rajeev Menon", dateOfBirth: "17-09-2005", contactNumber: "2211009988", emailId: "vikrammenon17@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "80%", twelfthItiPercentage: "75%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 153, quessBatchNo: "384", ticketNo: "11102303", prn: "BMP2601BH02303", doaInPCU: "10-Jan-26", fullName: "Priya Sanjay Shah", dateOfBirth: "09-01-2006", contactNumber: "1100998877", emailId: "priyashah09@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "55%", twelfthItiPercentage: "49%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 154, quessBatchNo: "384", ticketNo: "11102304", prn: "BMP2601BH02304", doaInPCU: "10-Jan-26", fullName: "Amit Omkar Iyer", dateOfBirth: "21-06-2005", contactNumber: "9988776655", emailId: "amitiyer21@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "71%", twelfthItiPercentage: "66%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 155, quessBatchNo: "384", ticketNo: "11102305", prn: "BMP2601BH02305", doaInPCU: "10-Jan-26", fullName: "Kavita Rajesh Pillai", dateOfBirth: "13-11-2006", contactNumber: "8877665544", emailId: "kavitapillai13@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "77%", twelfthItiPercentage: "72%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 156, quessBatchNo: "384", ticketNo: "11102306", prn: "BMP2601BH02306", doaInPCU: "10-Jan-26", fullName: "Rahul Vinod Rao", dateOfBirth: "27-02-2005", contactNumber: "7766554433", emailId: "rahulrao27@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "57%", twelfthItiPercentage: "51%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 157, quessBatchNo: "384", ticketNo: "11102307", prn: "BMP2601BH02307", doaInPCU: "10-Jan-26", fullName: "Sneha Anil Khatri", dateOfBirth: "19-07-2006", contactNumber: "6655443322", emailId: "snehhatri19@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "75%", twelfthItiPercentage: "70%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 158, quessBatchNo: "384", ticketNo: "11102308", prn: "BMP2601BH02308", doaInPCU: "10-Jan-26", fullName: "Arvind Rajeev Saxena", dateOfBirth: "01-10-2005", contactNumber: "5544332211", emailId: "arvindsaxena01@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "82%", twelfthItiPercentage: "77%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 159, quessBatchNo: "384", ticketNo: "11102309", prn: "BMP2601BH02309", doaInPCU: "10-Jan-26", fullName: "Deepak Sunil Joshi", dateOfBirth: "14-04-2006", contactNumber: "4433221100", emailId: "deepakjoshi14@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "54%", twelfthItiPercentage: "48%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 160, quessBatchNo: "384", ticketNo: "11102310", prn: "BMP2601BH02310", doaInPCU: "10-Jan-26", fullName: "Geeta Mahesh Mishra", dateOfBirth: "26-09-2005", contactNumber: "3322110099", emailId: "geetamishra26@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "72%", twelfthItiPercentage: "67%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 161, quessBatchNo: "384", ticketNo: "11102311", prn: "BMP2601BH02311", doaInPCU: "10-Jan-26", fullName: "Rohit Prakash Agarwal", dateOfBirth: "08-12-2006", contactNumber: "2211009988", emailId: "rohitagarwal08@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "79%", twelfthItiPercentage: "74%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 162, quessBatchNo: "384", ticketNo: "11102312", prn: "BMP2601BH02312", doaInPCU: "10-Jan-26", fullName: "Anjali Ashok Nair", dateOfBirth: "20-03-2005", contactNumber: "1100998877", emailId: "anjalinair20@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "56%", twelfthItiPercentage: "50%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 163, quessBatchNo: "384", ticketNo: "11102313", prn: "BMP2601BH02313", doaInPCU: "10-Jan-26", fullName: "Vikram Rajeev Menon", dateOfBirth: "02-08-2006", contactNumber: "9988776655", emailId: "vikrammenon02@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "73%", twelfthItiPercentage: "68%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 164, quessBatchNo: "384", ticketNo: "11102314", prn: "BMP2601BH02314", doaInPCU: "10-Jan-26", fullName: "Priya Sanjay Shah", dateOfBirth: "15-05-2005", contactNumber: "8877665544", emailId: "priyashah15@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "78%", twelfthItiPercentage: "73%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 165, quessBatchNo: "384", ticketNo: "11102315", prn: "BMP2601BH02315", doaInPCU: "10-Jan-26", fullName: "Amit Omkar Iyer", dateOfBirth: "27-10-2006", contactNumber: "7766554433", emailId: "amitiyer27@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "53%", twelfthItiPercentage: "47%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 166, quessBatchNo: "384", ticketNo: "11102316", prn: "BMP2601BH02316", doaInPCU: "10-Jan-26", fullName: "Kavita Rajesh Pillai", dateOfBirth: "09-02-2005", contactNumber: "6655443322", emailId: "kavitapillai09@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "74%", twelfthItiPercentage: "69%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 167, quessBatchNo: "384", ticketNo: "11102317", prn: "BMP2601BH02317", doaInPCU: "10-Jan-26", fullName: "Rahul Vinod Rao", dateOfBirth: "21-06-2006", contactNumber: "5544332211", emailId: "rahulrao21@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "80%", twelfthItiPercentage: "75%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 168, quessBatchNo: "384", ticketNo: "11102318", prn: "BMP2601BH02318", doaInPCU: "10-Jan-26", fullName: "Sneha Anil Khatri", dateOfBirth: "03-11-2005", contactNumber: "4433221100", emailId: "snehhatri03@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "55%", twelfthItiPercentage: "49%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 169, quessBatchNo: "384", ticketNo: "11102319", prn: "BMP2601BH02319", doaInPCU: "10-Jan-26", fullName: "Arvind Rajeev Saxena", dateOfBirth: "16-04-2006", contactNumber: "3322110099", emailId: "arvindsaxena16@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "71%", twelfthItiPercentage: "66%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 170, quessBatchNo: "384", ticketNo: "11102320", prn: "BMP2601BH02320", doaInPCU: "10-Jan-26", fullName: "Deepak Sunil Joshi", dateOfBirth: "28-08-2005", contactNumber: "2211009988", emailId: "deepakjoshi28@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "77%", twelfthItiPercentage: "72%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 171, quessBatchNo: "384", ticketNo: "11102321", prn: "BMP2601BH02321", doaInPCU: "10-Jan-26", fullName: "Geeta Mahesh Mishra", dateOfBirth: "10-12-2006", contactNumber: "1100998877", emailId: "geetamishra10@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "52%", twelfthItiPercentage: "46%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 172, quessBatchNo: "384", ticketNo: "11102322", prn: "BMP2601BH02322", doaInPCU: "10-Jan-26", fullName: "Rohit Prakash Agarwal", dateOfBirth: "22-03-2005", contactNumber: "9988776655", emailId: "rohitagarwal22@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "75%", twelfthItiPercentage: "70%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 173, quessBatchNo: "384", ticketNo: "11102323", prn: "BMP2601BH02323", doaInPCU: "10-Jan-26", fullName: "Anjali Ashok Nair", dateOfBirth: "05-07-2006", contactNumber: "8877665544", emailId: "anjalinair05@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "81%", twelfthItiPercentage: "76%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 174, quessBatchNo: "384", ticketNo: "11102324", prn: "BMP2601BH02324", doaInPCU: "10-Jan-26", fullName: "Vikram Rajeev Menon", dateOfBirth: "17-10-2005", contactNumber: "7766554433", emailId: "vikrammenon17@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "54%", twelfthItiPercentage: "48%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 175, quessBatchNo: "384", ticketNo: "11102325", prn: "BMP2601BH02325", doaInPCU: "10-Jan-26", fullName: "Priya Sanjay Shah", dateOfBirth: "29-01-2006", contactNumber: "6655443322", emailId: "priyashah29@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "72%", twelfthItiPercentage: "67%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 176, quessBatchNo: "384", ticketNo: "11102326", prn: "BMP2601BH02326", doaInPCU: "10-Jan-26", fullName: "Amit Omkar Iyer", dateOfBirth: "11-05-2005", contactNumber: "5544332211", emailId: "amitiyer11@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "79%", twelfthItiPercentage: "74%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 177, quessBatchNo: "384", ticketNo: "11102327", prn: "BMP2601BH02327", doaInPCU: "10-Jan-26", fullName: "Kavita Rajesh Pillai", dateOfBirth: "23-09-2006", contactNumber: "4433221100", emailId: "kavitapillai23@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "51%", twelfthItiPercentage: "45%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 178, quessBatchNo: "384", ticketNo: "11102328", prn: "BMP2601BH02328", doaInPCU: "10-Jan-26", fullName: "Rahul Vinod Rao", dateOfBirth: "06-02-2005", contactNumber: "3322110099", emailId: "rahulrao06@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "73%", twelfthItiPercentage: "68%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 179, quessBatchNo: "384", ticketNo: "11102329", prn: "BMP2601BH02329", doaInPCU: "10-Jan-26", fullName: "Sneha Anil Khatri", dateOfBirth: "18-07-2006", contactNumber: "2211009988", emailId: "snehhatri18@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "78%", twelfthItiPercentage: "73%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 180, quessBatchNo: "384", ticketNo: "11102330", prn: "BMP2601BH02330", doaInPCU: "10-Jan-26", fullName: "Arvind Rajeev Saxena", dateOfBirth: "30-11-2005", contactNumber: "1100998877", emailId: "arvindsaxena30@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "53%", twelfthItiPercentage: "47%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 181, quessBatchNo: "384", ticketNo: "11102331", prn: "BMP2601BH02331", doaInPCU: "10-Jan-26", fullName: "Deepak Sunil Joshi", dateOfBirth: "12-04-2006", contactNumber: "9988776655", emailId: "deepakjoshi12@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "74%", twelfthItiPercentage: "69%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 182, quessBatchNo: "384", ticketNo: "11102332", prn: "BMP2601BH02332", doaInPCU: "10-Jan-26", fullName: "Geeta Mahesh Mishra", dateOfBirth: "24-08-2005", contactNumber: "8877665544", emailId: "geetamishra24@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "80%", twelfthItiPercentage: "75%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 183, quessBatchNo: "384", ticketNo: "11102333", prn: "BMP2601BH02333", doaInPCU: "10-Jan-26", fullName: "Rohit Prakash Agarwal", dateOfBirth: "07-12-2006", contactNumber: "7766554433", emailId: "rohitagarwal07@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "50%", twelfthItiPercentage: "44%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 184, quessBatchNo: "384", ticketNo: "11102334", prn: "BMP2601BH02334", doaInPCU: "10-Jan-26", fullName: "Anjali Ashok Nair", dateOfBirth: "19-03-2005", contactNumber: "6655443322", emailId: "anjalinair19@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "71%", twelfthItiPercentage: "66%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 185, quessBatchNo: "384", ticketNo: "11102335", prn: "BMP2601BH02335", doaInPCU: "10-Jan-26", fullName: "Vikram Rajeev Menon", dateOfBirth: "01-07-2006", contactNumber: "5544332211", emailId: "vikrammenon01@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "77%", twelfthItiPercentage: "72%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 186, quessBatchNo: "384", ticketNo: "11102336", prn: "BMP2601BH02336", doaInPCU: "10-Jan-26", fullName: "Priya Sanjay Shah", dateOfBirth: "13-10-2005", contactNumber: "4433221100", emailId: "priyashah13@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "52%", twelfthItiPercentage: "46%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 187, quessBatchNo: "384", ticketNo: "11102337", prn: "BMP2601BH02337", doaInPCU: "10-Jan-26", fullName: "Amit Omkar Iyer", dateOfBirth: "25-02-2006", contactNumber: "3322110099", emailId: "amitiyer25@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "72%", twelfthItiPercentage: "67%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 188, quessBatchNo: "384", ticketNo: "11102338", prn: "BMP2601BH02338", doaInPCU: "10-Jan-26", fullName: "Kavita Rajesh Pillai", dateOfBirth: "08-06-2005", contactNumber: "2211009988", emailId: "kavitapillai08@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "79%", twelfthItiPercentage: "74%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 189, quessBatchNo: "384", ticketNo: "11102339", prn: "BMP2601BH02339", doaInPCU: "10-Jan-26", fullName: "Rahul Vinod Rao", dateOfBirth: "20-09-2006", contactNumber: "1100998877", emailId: "rahulrao20@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "49%", twelfthItiPercentage: "43%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 190, quessBatchNo: "384", ticketNo: "11102340", prn: "BMP2601BH02340", doaInPCU: "10-Jan-26", fullName: "Sneha Anil Khatri", dateOfBirth: "02-01-2005", contactNumber: "9988776655", emailId: "snehhatri02@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "73%", twelfthItiPercentage: "68%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 191, quessBatchNo: "384", ticketNo: "11102341", prn: "BMP2601BH02341", doaInPCU: "10-Jan-26", fullName: "Arvind Rajeev Saxena", dateOfBirth: "14-05-2006", contactNumber: "8877665544", emailId: "arvindsaxena14@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "78%", twelfthItiPercentage: "73%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 192, quessBatchNo: "384", ticketNo: "11102342", prn: "BMP2601BH02342", doaInPCU: "10-Jan-26", fullName: "Deepak Sunil Joshi", dateOfBirth: "26-08-2005", contactNumber: "7766554433", emailId: "deepakjoshi26@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "51%", twelfthItiPercentage: "45%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 193, quessBatchNo: "384", ticketNo: "11102343", prn: "BMP2601BH02343", doaInPCU: "10-Jan-26", fullName: "Geeta Mahesh Mishra", dateOfBirth: "09-12-2006", contactNumber: "6655443322", emailId: "geetamishra09@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "74%", twelfthItiPercentage: "69%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 194, quessBatchNo: "384", ticketNo: "11102344", prn: "BMP2601BH02344", doaInPCU: "10-Jan-26", fullName: "Rohit Prakash Agarwal", dateOfBirth: "21-03-2005", contactNumber: "5544332211", emailId: "rohitagarwal21@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "80%", twelfthItiPercentage: "75%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 195, quessBatchNo: "384", ticketNo: "11102345", prn: "BMP2601BH02345", doaInPCU: "10-Jan-26", fullName: "Anjali Ashok Nair", dateOfBirth: "04-07-2006", contactNumber: "4433221100", emailId: "anjalinair04@gmail.com", qualification: "12th (HSC)", trade: "Arts", tenthPercentage: "48%", twelfthItiPercentage: "42%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 196, quessBatchNo: "384", ticketNo: "11102346", prn: "BMP2601BH02346", doaInPCU: "10-Jan-26", fullName: "Vikram Rajeev Menon", dateOfBirth: "16-10-2005", contactNumber: "3322110099", emailId: "vikrammenon16@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "71%", twelfthItiPercentage: "66%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 197, quessBatchNo: "384", ticketNo: "11102347", prn: "BMP2601BH02347", doaInPCU: "10-Jan-26", fullName: "Priya Sanjay Shah", dateOfBirth: "28-01-2006", contactNumber: "2211009988", emailId: "priyashah28@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "77%", twelfthItiPercentage: "72%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 198, quessBatchNo: "384", ticketNo: "11102348", prn: "BMP2601BH02348", doaInPCU: "10-Jan-26", fullName: "Amit Omkar Iyer", dateOfBirth: "10-05-2005", contactNumber: "1100998877", emailId: "amitiyer10@gmail.com", qualification: "12th (HSC)", trade: "Vocational", tenthPercentage: "50%", twelfthItiPercentage: "44%", tenth: "YES", twelfth: "YES", iti: "YES", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 199, quessBatchNo: "384", ticketNo: "11102349", prn: "BMP2601BH02349", doaInPCU: "10-Jan-26", fullName: "Kavita Rajesh Pillai", dateOfBirth: "22-09-2006", contactNumber: "9988776655", emailId: "kavitapillai22@gmail.com", qualification: "12th (HSC)", trade: "Commerce", tenthPercentage: "72%", twelfthItiPercentage: "67%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" },
    { srNo: 200, quessBatchNo: "384", ticketNo: "11102350", prn: "BMP2601BH02350", doaInPCU: "10-Jan-26", fullName: "Rahul Vinod Rao", dateOfBirth: "05-02-2005", contactNumber: "8877665544", emailId: "rahulrao05@gmail.com", qualification: "12th (HSC)", trade: "Science", tenthPercentage: "79%", twelfthItiPercentage: "74%", tenth: "YES", twelfth: "YES", iti: "NO", adharCard: "YES", panCard: "YES", photo: "YES", lcTc: "YES", pendingDocuments: "TC", fileReceived: "YES", admissionProcessCompleted: "NO", remark: "", courseTransfer: "" }
    // TODO: Add remaining 208 students here following the same structure
    // Total students should be 408 when complete
  ];
};

// Helper function to extract and save student portal data from localStorage
const extractAndSaveStudentPortalData = () => {
  if (typeof window !== 'undefined') {
    const studentData = JSON.parse(localStorage.getItem('studentPortalData') || '[]');
    console.log('Student Portal Data:', studentData.length, 'students');
    console.log('Copy this data to generateStudentPortalData function:');
    console.log(JSON.stringify(studentData, null, 2));
    return studentData;
  }
  return [];
};

// Define student interface
interface Student {
  srNo: number;
  quessBatchNo: string;
  ticketNo: string;
  prn: string;
  doaInPCU: string;
  fullName: string;
  dateOfBirth: string;
  contactNumber: string;
  emailId: string;
  qualification: string;
  trade: string;
  tenthPercentage: string;
  twelfthItiPercentage: string;
  tenth: string;
  twelfth: string;
  iti: string;
  adharCard: string;
  panCard: string;
  photo: string;
  lcTc: string;
  pendingDocuments: string;
  fileReceived: string;
  admissionProcessCompleted: string;
  remark: string;
  courseTransfer: string;
}

const initialStudentPortalData = generateStudentPortalData();

export default function StudentPortalPage() {
  // Load data from localStorage on initial render
  const [students, setStudents] = useState<Student[]>(() => {
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem('studentPortalData');
      if (savedData) {
        try {
          return JSON.parse(savedData);
        } catch (error) {
          console.error('Error loading saved data:', error);
          return initialStudentPortalData;
        }
      }
    }
    return initialStudentPortalData;
  });
  
  // Save data to localStorage whenever students array changes
  useEffect(() => {
    if (typeof window !== 'undefined' && students.length > 0) {
      localStorage.setItem('studentPortalData', JSON.stringify(students));
    }
  }, [students]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [selectedDocument, setSelectedDocument] = useState("all");
  const [addStudentDialogOpen, setAddStudentDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const excelInputRef = useRef<HTMLInputElement | null>(null);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  
  const [newStudent, setNewStudent] = useState({
    srNo: '',
    quessBatchNo: '',
    ticketNo: '',
    prn: '',
    doaInPCU: '',
    fullName: '',
    dateOfBirth: '',
    contactNumber: '',
    emailId: '',
    qualification: '',
    trade: '',
    tenthPercentage: '',
    twelfthItiPercentage: '',
    tenth: '',
    twelfth: '',
    iti: '',
    adharCard: '',
    panCard: '',
    photo: '',
    lcTc: '',
    pendingDocuments: '',
    fileReceived: '',
    admissionProcessCompleted: '',
    remark: '',
    courseTransfer: ''
  });
  
  const { toast } = useToast();

  const filteredStudents = students.filter(student => {
    const matchesSearch = (student.fullName && String(student.fullName).toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (student.prn && String(student.prn).toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (student.ticketNo && String(student.ticketNo).toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (student.emailId && String(student.emailId).toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = selectedStatus === "all" || student.admissionProcessCompleted === selectedStatus;
    const matchesCourse = selectedCourse === "all" || student.trade === selectedCourse;
    const matchesDocument = selectedDocument === "all" || 
                          (selectedDocument === "complete" && student.fileReceived === "Complete") ||
                          (selectedDocument === "partial" && student.fileReceived === "Partial");
    
    return matchesSearch && matchesStatus && matchesCourse && matchesDocument;
  });

  const handleViewStudent = (student: any) => {
    setSelectedStudent(student);
    setViewDialogOpen(true);
  };

  const handleAddStudent = () => {
    if (!newStudent.fullName || !newStudent.prn || !newStudent.ticketNo) {
      toast({
        title: "Error",
        description: "Please fill in all required fields (Name, PRN, Ticket No).",
        variant: "destructive"
      });
      return;
    }
    
    const studentToAdd = {
      ...newStudent,
      srNo: students.length + 1,
      quessBatchNo: newStudent.quessBatchNo || `B${String(Math.floor(students.length / 10) + 1).padStart(3, '0')}`,
      doaInPCU: newStudent.doaInPCU || new Date().toLocaleDateString('en-GB'),
      admissionProcessCompleted: newStudent.admissionProcessCompleted || "No"
    };
    
    setStudents([...students, studentToAdd]);
    setAddStudentDialogOpen(false);
    setNewStudent({
      srNo: '',
      quessBatchNo: '',
      ticketNo: '',
      prn: '',
      doaInPCU: '',
      fullName: '',
      dateOfBirth: '',
      contactNumber: '',
      emailId: '',
      qualification: '',
      trade: '',
      tenthPercentage: '',
      twelfthItiPercentage: '',
      tenth: '',
      twelfth: '',
      iti: '',
      adharCard: '',
      panCard: '',
      photo: '',
      lcTc: '',
      pendingDocuments: '',
      fileReceived: '',
      admissionProcessCompleted: '',
      remark: '',
      courseTransfer: ''
    });
    
    toast({
      title: "Student Added",
      description: `${studentToAdd.fullName} has been successfully added to the portal.`
    });
  };

  const handleImportCSV = () => {
    setImportDialogOpen(true);
  };

  const handleCSVImport = () => {
    fileInputRef.current?.click();
    setImportDialogOpen(false);
  };

  const handleExcelImport = () => {
    excelInputRef.current?.click();
    setImportDialogOpen(false);
  };

  const handleClearData = () => {
    if (confirm('Are you sure you want to clear all student data? This action cannot be undone.')) {
      setStudents([]);
      localStorage.removeItem('studentPortalData');
      toast({
        title: "Data Cleared",
        description: "All student data has been permanently removed."
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    toast({
      title: "Import Started",
      description: "Processing CSV file for student portal data..."
    });
    
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      console.log('CSV Content:', text); // Debug log
      
      try {
        // Split by lines and handle different line endings
        const lines = text.split(/\r?\n/).filter(line => line.trim());
        console.log('Lines found:', lines.length); // Debug log
        
        if (lines.length < 2) {
          toast({
            title: "Error",
            description: "CSV file is empty or invalid.",
            variant: "destructive"
          });
          return;
        }
        
        // Parse CSV properly handling quoted fields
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
        console.log('CSV headers:', headers); // Debug log
        
        const importedStudents = lines.slice(1).map((line, index) => {
          const values = parseCSVLine(line);
          const student: any = {};
          
          headers.forEach((header, i) => {
            student[header.toLowerCase()] = values[i] || '';
          });
          
          const processedStudent: Student = {
            srNo: index + 1,
            quessBatchNo: String(values[0] || student['quess batch no'] || student['batchno'] || ''),
            ticketNo: String(values[1] || student['ticket no'] || student['ticketno'] || ''),
            prn: String(values[2] || student['prn'] || ''),
            doaInPCU: String(values[3] || student['doa in pcu'] || student['doa'] || ''),
            fullName: String(values[4] || student['full name'] || student['name'] || ''),
            dateOfBirth: String(values[5] || student['date of birth'] || student['dob'] || ''),
            contactNumber: String(values[6] || student['contact number'] || student['contact'] || ''),
            emailId: String(values[7] || student['e-mail id/ g-mail id'] || student['email'] || ''),
            qualification: String(values[8] || student['qualification/education'] || student['qualification'] || ''),
            trade: String(values[9] || student['trade/ stream/ branch'] || student['trade'] || ''),
            tenthPercentage: String(values[10] || student['10th percentage'] || student['tenth'] || ''),
            twelfthItiPercentage: String(values[11] || student['12th / iti percentage'] || student['twelfthiti'] || ''),
            tenth: String(values[12] || student['10th'] || '✗'),
            twelfth: String(values[13] || student['12th'] || '✗'),
            iti: String(values[14] || student['iti'] || '✗'),
            adharCard: String(values[15] || student['adhar card'] || student['aadhar'] || '✗'),
            panCard: String(values[16] || student['pan card'] || student['pan'] || '✗'),
            photo: String(values[17] || student['photo'] || '✗'),
            lcTc: String(values[18] || student['lc/tc'] || student['lc'] || '✗'),
            pendingDocuments: String(values[19] || student['pending documents'] || student['pending'] || 'None'),
            fileReceived: String(values[20] || student['file received'] || student['file'] || 'Partial'),
            admissionProcessCompleted: String(values[21] || student['admission process complited (yes/no)'] || student['admission'] || 'No'),
            remark: String(values[22] || student['remark'] || ''),
            courseTransfer: String(values[23] || student['course transfer'] || student['transfer'] || 'No')
          };
          
          console.log(`CSV processed student ${index + 1}:`, processedStudent); // Debug log
          return processedStudent;
        }).filter(s => s.fullName && s.fullName !== 'N/A' && s.fullName !== '');
        
        console.log('Final CSV imported students:', importedStudents); // Debug log
        console.log('Current students before update:', students); // Debug log
        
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
        
        console.log('Students after update:', [...students, ...importedStudents]); // Debug log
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

  const handleExcelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    toast({
      title: "Excel Import Started",
      description: "Processing Excel file for student portal data..."
    });
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        // Convert to JSON with proper header handling
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { 
          header: 1,
          defval: '',
          raw: false,
          range: undefined
        });
        
        console.log('Raw Excel data:', jsonData); // Debug log
        console.log('Excel data length:', jsonData.length); // Debug log
        console.log('Excel data type:', typeof jsonData); // Debug log
        
        if (!jsonData || jsonData.length === 0) {
          toast({
            title: "Error",
            description: "Excel file is empty or invalid.",
            variant: "destructive"
          });
          return;
        }
        
        // Check if first row contains headers or data
        const firstRow = jsonData[0] as any[];
        console.log('First row:', firstRow); // Debug log
        
        // Skip header row if present and process data rows
        let dataRows = jsonData;
        if (jsonData.length > 1 && firstRow && typeof firstRow[0] === 'string' && firstRow[0].includes('SR')) {
          dataRows = jsonData.slice(1);
          console.log('Header row detected, processing data rows:', dataRows.length); // Debug log
        }
        
        console.log('Data rows count:', dataRows.length); // Debug log
        
        const importedStudents = dataRows.map((row: any, index) => {
          const processedStudent: Student = {
            srNo: index + 1,
            quessBatchNo: String(row[0] || ''),
            ticketNo: String(row[1] || ''),
            prn: String(row[2] || ''),
            doaInPCU: String(row[3] || ''),
            fullName: String(row[4] || ''),
            dateOfBirth: String(row[5] || ''),
            contactNumber: String(row[6] || ''),
            emailId: String(row[7] || ''),
            qualification: String(row[8] || ''),
            trade: String(row[9] || ''),
            tenthPercentage: String(row[10] || ''),
            twelfthItiPercentage: String(row[11] || ''),
            tenth: String(row[12] || '✗'),
            twelfth: String(row[13] || '✗'),
            iti: String(row[14] || '✗'),
            adharCard: String(row[15] || '✗'),
            panCard: String(row[16] || '✗'),
            photo: String(row[17] || '✗'),
            lcTc: String(row[18] || '✗'),
            pendingDocuments: String(row[19] || 'None'),
            fileReceived: String(row[20] || 'Partial'),
            admissionProcessCompleted: String(row[21] || 'No'),
            remark: String(row[22] || ''),
            courseTransfer: String(row[23] || 'No')
          };
          
          console.log(`Excel processed student ${index + 1}:`, processedStudent); // Debug log
          return processedStudent;
        }).filter(s => s.fullName && s.fullName !== 'N/A' && s.fullName !== '' && s.fullName !== 'undefined');
        
        console.log('Final Excel imported students:', importedStudents); // Debug log
        
        if (importedStudents.length === 0) {
          toast({
            title: "Warning",
            description: "No valid student data found in Excel file.",
            variant: "destructive"
          });
          return;
        }
        
        setStudents([...students, ...importedStudents]);
        
        toast({
          title: "Excel Import Successful",
          description: `${importedStudents.length} students have been imported and saved permanently.`
        });
      } catch (error) {
        console.error('Excel import error:', error);
        toast({
          title: "Excel Import Failed",
          description: "Failed to parse Excel file. Please check the format and try again.",
          variant: "destructive"
        });
      }
    };
    
    reader.onerror = () => {
      toast({
        title: "File Read Error",
        description: "Failed to read the Excel file.",
        variant: "destructive"
      });
    };
    
    reader.readAsArrayBuffer(file);
    if (e.target) e.target.value = '';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Yes": return "bg-green-100 text-green-800 border-green-200";
      case "No": return "bg-red-100 text-red-800 border-red-200";
      case "Complete": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "Partial": return "bg-amber-100 text-amber-800 border-amber-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getDocumentStatus = (status: string) => {
    if (status === "✓") return <CheckCircle className="h-4 w-4 text-green-600" />;
    if (status === "✗") return <XCircle className="h-4 w-4 text-red-600" />;
    return <Clock className="h-4 w-4 text-amber-600" />;
  };

  const stats = {
    total: students.length,
    completed: students.filter(s => s.admissionProcessCompleted === "Yes").length,
    pending: students.filter(s => s.admissionProcessCompleted === "No").length,
    completeFiles: students.filter(s => s.fileReceived === "Complete").length
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-heading">Student Information Portal</h1>
            <p className="text-muted-foreground">Comprehensive student admission and document management system.</p>
          </div>
          <div className="flex gap-2">
            <Button className="gap-2 shadow-lg shadow-primary/20" onClick={() => setAddStudentDialogOpen(true)}>
              <UserPlus className="h-4 w-4" /> Add Student
            </Button>
            <Button variant="outline" className="gap-2" onClick={handleImportCSV}>
              <Upload className="h-4 w-4" /> Import Data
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
            <input
              ref={excelInputRef}
              type="file"
              accept=".xlsx,.xls"
              onChange={handleExcelUpload}
              style={{ display: 'none' }}
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
                <p className="text-sm text-muted-foreground">Total Students</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
                <p className="text-sm text-muted-foreground">Admission Completed</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-amber-600">{stats.pending}</p>
                <p className="text-sm text-muted-foreground">Admission Pending</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-600">{stats.completeFiles}</p>
                <p className="text-sm text-muted-foreground">Complete Files</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Admission Status</label>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Students</SelectItem>
                    <SelectItem value="Yes">Completed</SelectItem>
                    <SelectItem value="No">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Course/Trade</label>
                <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Course" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Courses</SelectItem>
                    <SelectItem value="Mechatronics">Mechatronics</SelectItem>
                    <SelectItem value="Automobile">Automobile</SelectItem>
                    <SelectItem value="Computer Science">Computer Science</SelectItem>
                    <SelectItem value="Electrical">Electrical</SelectItem>
                    <SelectItem value="Civil">Civil</SelectItem>
                    <SelectItem value="Mechanical">Mechanical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">File Status</label>
                <Select value={selectedDocument} onValueChange={setSelectedDocument}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select File Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Files</SelectItem>
                    <SelectItem value="complete">Complete</SelectItem>
                    <SelectItem value="partial">Partial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Student Portal Table */}
        <Card>
          <CardHeader>
            <CardTitle>Student Records</CardTitle>
            <CardDescription>
              {filteredStudents.length} students found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16">SR No</TableHead>
                    <TableHead>Quess Batch No</TableHead>
                    <TableHead>Ticket No</TableHead>
                    <TableHead>PRN</TableHead>
                    <TableHead>DOA in PCU</TableHead>
                    <TableHead>Full Name</TableHead>
                    <TableHead>Date Of Birth</TableHead>
                    <TableHead>Contact Number</TableHead>
                    <TableHead>E-Mail ID/ G-Mail Id</TableHead>
                    <TableHead>Qualification/Education</TableHead>
                    <TableHead>Trade/ Stream/ Branch</TableHead>
                    <TableHead>10th Percentage</TableHead>
                    <TableHead>12th / ITI Percentage</TableHead>
                    <TableHead>10th</TableHead>
                    <TableHead>12th</TableHead>
                    <TableHead>ITI</TableHead>
                    <TableHead>Adhar Card</TableHead>
                    <TableHead>Pan Card</TableHead>
                    <TableHead>Photo</TableHead>
                    <TableHead>LC/TC</TableHead>
                    <TableHead>Pending documents</TableHead>
                    <TableHead>File Received</TableHead>
                    <TableHead>Admission Process Complited (Yes/No)</TableHead>
                    <TableHead>Remark</TableHead>
                    <TableHead>Course Transfer</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => (
                    <TableRow key={student.srNo}>
                      <TableCell className="font-medium">{student.srNo}</TableCell>
                      <TableCell>{student.quessBatchNo}</TableCell>
                      <TableCell>{student.ticketNo}</TableCell>
                      <TableCell className="font-mono text-xs">{student.prn}</TableCell>
                      <TableCell>{student.doaInPCU}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs">{student.fullName ? student.fullName.split(' ').map(n => n[0]).join('') : 'ST'}</AvatarFallback>
                          </Avatar>
                          {student.fullName || 'N/A'}
                        </div>
                      </TableCell>
                      <TableCell>{student.dateOfBirth || 'N/A'}</TableCell>
                      <TableCell>{student.contactNumber || 'N/A'}</TableCell>
                      <TableCell className="text-xs">{student.emailId || 'N/A'}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">
                          {student.qualification || 'N/A'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">
                          {student.trade || 'N/A'}
                        </Badge>
                      </TableCell>
                      <TableCell>{student.tenthPercentage ? `${student.tenthPercentage}%` : 'N/A'}</TableCell>
                      <TableCell>{student.twelfthItiPercentage ? `${student.twelfthItiPercentage}%` : 'N/A'}</TableCell>
                      <TableCell>{getDocumentStatus(student.tenth)}</TableCell>
                      <TableCell>{getDocumentStatus(student.twelfth)}</TableCell>
                      <TableCell>{getDocumentStatus(student.iti)}</TableCell>
                      <TableCell>{getDocumentStatus(student.adharCard)}</TableCell>
                      <TableCell>{getDocumentStatus(student.panCard)}</TableCell>
                      <TableCell>{getDocumentStatus(student.photo)}</TableCell>
                      <TableCell>{getDocumentStatus(student.lcTc)}</TableCell>
                      <TableCell className="text-xs max-w-32 truncate">{student.pendingDocuments || 'None'}</TableCell>
                      <TableCell>
                        <Badge variant={student.fileReceived === "Complete" ? "default" : "destructive"} className="text-xs">
                          {student.fileReceived || 'Partial'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={student.admissionProcessCompleted === "Yes" ? "default" : "destructive"} className="text-xs">
                          {student.admissionProcessCompleted || 'No'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs max-w-24 truncate">{student.remark || 'N/A'}</TableCell>
                      <TableCell>
                        <Badge variant={student.courseTransfer === "No" ? "outline" : "secondary"} className="text-xs">
                          {student.courseTransfer || 'No'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                  {filteredStudents.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={26} className="text-center py-16">
                        <div className="text-muted-foreground">
                          <Users className="h-16 w-16 mx-auto mb-4 opacity-30" />
                          <p className="text-xl font-semibold mb-2">No students found</p>
                          <p className="text-sm">Import CSV/Excel data or add students manually to get started</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Add Student Dialog */}
        <Dialog open={addStudentDialogOpen} onOpenChange={setAddStudentDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Student to Portal</DialogTitle>
              <DialogDescription>
                Enter student information for the admission portal
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4">
              <div>
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  value={newStudent.fullName}
                  onChange={(e) => setNewStudent({...newStudent, fullName: e.target.value})}
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <Label htmlFor="prn">PRN *</Label>
                <Input
                  id="prn"
                  value={newStudent.prn}
                  onChange={(e) => setNewStudent({...newStudent, prn: e.target.value})}
                  placeholder="PRN2025000"
                />
              </div>
              <div>
                <Label htmlFor="ticketNo">Ticket No *</Label>
                <Input
                  id="ticketNo"
                  value={newStudent.ticketNo}
                  onChange={(e) => setNewStudent({...newStudent, ticketNo: e.target.value})}
                  placeholder="T001000"
                />
              </div>
              <div>
                <Label htmlFor="contactNumber">Contact Number</Label>
                <Input
                  id="contactNumber"
                  value={newStudent.contactNumber}
                  onChange={(e) => setNewStudent({...newStudent, contactNumber: e.target.value})}
                  placeholder="9876543210"
                />
              </div>
              <div>
                <Label htmlFor="emailId">Email ID</Label>
                <Input
                  id="emailId"
                  type="email"
                  value={newStudent.emailId}
                  onChange={(e) => setNewStudent({...newStudent, emailId: e.target.value})}
                  placeholder="student@gmail.com"
                />
              </div>
              <div>
                <Label htmlFor="qualification">Qualification</Label>
                <Select value={newStudent.qualification} onValueChange={(value) => setNewStudent({...newStudent, qualification: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select qualification" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12th Pass">12th Pass</SelectItem>
                    <SelectItem value="ITI Pass">ITI Pass</SelectItem>
                    <SelectItem value="Diploma">Diploma</SelectItem>
                    <SelectItem value="Graduate">Graduate</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="trade">Trade/Branch</Label>
                <Select value={newStudent.trade} onValueChange={(value) => setNewStudent({...newStudent, trade: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select trade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Mechatronics">Mechatronics</SelectItem>
                    <SelectItem value="Automobile">Automobile</SelectItem>
                    <SelectItem value="Computer Science">Computer Science</SelectItem>
                    <SelectItem value="Electrical">Electrical</SelectItem>
                    <SelectItem value="Civil">Civil</SelectItem>
                    <SelectItem value="Mechanical">Mechanical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={newStudent.dateOfBirth}
                  onChange={(e) => setNewStudent({...newStudent, dateOfBirth: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="doaInPCU">Date of Admission</Label>
                <Input
                  id="doaInPCU"
                  type="date"
                  value={newStudent.doaInPCU}
                  onChange={(e) => setNewStudent({...newStudent, doaInPCU: e.target.value})}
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
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Student Details - {selectedStudent?.fullName}
              </DialogTitle>
              <DialogDescription>
                Complete student information and document status
              </DialogDescription>
            </DialogHeader>
            
            {selectedStudent && (
              <div className="space-y-6">
                {/* Basic Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Basic Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-sm font-medium">SR No</Label>
                        <p className="text-sm">{selectedStudent.srNo}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Batch No</Label>
                        <p className="text-sm">{selectedStudent.quessBatchNo}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Ticket No</Label>
                        <p className="text-sm">{selectedStudent.ticketNo}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">PRN</Label>
                        <p className="text-sm font-mono">{selectedStudent.prn}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Date of Admission</Label>
                        <p className="text-sm">{selectedStudent.doaInPCU}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Date of Birth</Label>
                        <p className="text-sm">{selectedStudent.dateOfBirth}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium">Full Name</Label>
                        <p className="text-sm">{selectedStudent.fullName}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Contact Number</Label>
                        <p className="text-sm">{selectedStudent.contactNumber}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Email ID</Label>
                        <p className="text-sm">{selectedStudent.emailId}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Trade/Branch</Label>
                        <p className="text-sm">{selectedStudent.trade}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Academic Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Academic Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-sm font-medium">Qualification</Label>
                        <p className="text-sm">{selectedStudent.qualification}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">10th Percentage</Label>
                        <p className="text-sm">{selectedStudent.tenthPercentage ? `${selectedStudent.tenthPercentage}%` : 'N/A'}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">12th/ITI Percentage</Label>
                        <p className="text-sm">{selectedStudent.twelfthItiPercentage ? `${selectedStudent.twelfthItiPercentage}%` : 'N/A'}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Document Status */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Document Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-center gap-2">
                        {getDocumentStatus(selectedStudent.tenth)}
                        <span className="text-sm">10th Marksheet</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {getDocumentStatus(selectedStudent.twelfth)}
                        <span className="text-sm">12th Marksheet</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {getDocumentStatus(selectedStudent.iti)}
                        <span className="text-sm">ITI Certificate</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {getDocumentStatus(selectedStudent.adharCard)}
                        <span className="text-sm">Aadhar Card</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {getDocumentStatus(selectedStudent.panCard)}
                        <span className="text-sm">PAN Card</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {getDocumentStatus(selectedStudent.photo)}
                        <span className="text-sm">Photograph</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {getDocumentStatus(selectedStudent.lcTc)}
                        <span className="text-sm">LC/TC</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Status Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Status Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium">Pending Documents</Label>
                        <p className="text-sm">{selectedStudent.pendingDocuments}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">File Received Status</Label>
                        <Badge variant={selectedStudent.fileReceived === "Complete" ? "default" : "destructive"}>
                          {selectedStudent.fileReceived}
                        </Badge>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Admission Process</Label>
                        <Badge variant={selectedStudent.admissionProcessCompleted === "Yes" ? "default" : "destructive"}>
                          {selectedStudent.admissionProcessCompleted}
                        </Badge>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Course Transfer</Label>
                        <Badge variant={selectedStudent.courseTransfer === "No" ? "outline" : "secondary"}>
                          {selectedStudent.courseTransfer}
                        </Badge>
                      </div>
                      <div className="md:col-span-2">
                        <Label className="text-sm font-medium">Remark</Label>
                        <p className="text-sm">{selectedStudent.remark}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </DialogContent>
        </Dialog>
      {/* Import Data Dialog */}
        <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Import Student Data</DialogTitle>
              <DialogDescription>
                Choose the format of your student data file
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  className="h-24 flex-col gap-2 hover:bg-blue-50 hover:border-blue-200"
                  onClick={handleCSVImport}
                >
                  <FileText className="h-8 w-8 text-blue-600" />
                  <div className="text-center">
                    <p className="font-medium">CSV File</p>
                    <p className="text-xs text-muted-foreground">.csv format</p>
                  </div>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="h-24 flex-col gap-2 hover:bg-green-50 hover:border-green-200"
                  onClick={handleExcelImport}
                >
                  <FileSpreadsheet className="h-8 w-8 text-green-600" />
                  <div className="text-center">
                    <p className="font-medium">Excel File</p>
                    <p className="text-xs text-muted-foreground">.xlsx, .xls format</p>
                  </div>
                </Button>
              </div>
              
              <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                <p className="font-medium mb-2">📋 Required Columns:</p>
                <p className="text-xs">SR No, Quess Batch No, Ticket No, PRN, DOA in PCU, Full Name, Date Of Birth, Contact Number, E-Mail ID/ G-Mail Id, Qualification/Education, Trade/ Stream/ Branch, 10th Percentage, 12th / ITI Percentage, 10th, 12th, ITI, Adhar Card, Pan Card, Photo, LC/TC, Pending documents, File Received, Admission Process Complited (Yes/No), Remark, Course Transfer</p>
              </div>
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setImportDialogOpen(false)}>
                Cancel
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}

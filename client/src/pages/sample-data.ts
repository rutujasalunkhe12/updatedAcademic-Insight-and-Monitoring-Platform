// Sample student data with PASS/FAIL/ABSENT status
export const sampleStudentData = [
  {
    id: "STU003",
    rollNumber: "2023003", 
    studentName: "Mike Johnson",
    batchName: "Batch A",
    examType: "Semester Exam",
    examDate: "2024-03-15",
    score: 91,
    grade: "A+",
    status: "PASS",
    center: "Main Center",
    // Subject-wise status
    CP35101T: "PASS",
    CP35102T: "PASS",
    CP35103T: "ABSENT",
    CP35104T: "PASS",
    CP35105T: "PASS",
    // Semester 2
    CP35201T: "PASS",
    CP35202T: "PASS",
    CP35203T: "FAIL",
    CP35204T: "ABSENT",
    CP35205T: "PASS",
    // Semester 3
    CP35301T: "PASS",
    CP35302T: "FAIL",
    CP35303T: "PASS",
    CP35304T: "ABSENT",
    CP35305T: "PASS",
    // Semester 4
    CP35401T: "PASS",
    CP35402T: "PASS",
    CP35403T: "FAIL",
    CP35404T: "ABSENT",
    CP35405T: "PASS",
    // Semester 5
    CP35501T: "FAIL",
    CP35502T: "PASS",
    CP35503T: "PASS",
    CP35504T: "ABSENT",
    CP35505T: "PASS",
    // Semester 6
    CP35601T: "PASS",
    CP35602T: "PASS",
    CP35603T: "FAIL",
    CP35604T: "ABSENT"
  }
];

// Helper function to get status color
export const getStatusColor = (status: string) => {
  switch (status) {
    case 'PASS':
      return 'bg-gradient-to-r from-green-400 to-green-600 text-white font-bold shadow-md transform transition-all duration-300 hover:scale-105';
    case 'FAIL':
      return 'bg-gradient-to-r from-red-400 to-red-600 text-white font-bold shadow-md transform transition-all duration-300 hover:scale-105';
    case 'ABSENT':
      return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white font-bold shadow-md transform transition-all duration-300 hover:scale-105';
    default:
      return 'bg-gradient-to-r from-gray-400 to-gray-600 text-white font-bold shadow-md transform transition-all duration-300 hover:scale-105';
  }
};

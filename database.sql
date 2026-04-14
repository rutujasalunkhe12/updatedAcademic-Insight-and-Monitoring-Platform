
CREATE DATABASE IF NOT EXISTS academic_manager;
USE academic_manager;

CREATE TABLE IF NOT EXISTS students (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  batch VARCHAR(50),
  branch VARCHAR(50),
  semester INT,
  attendance VARCHAR(10),
  insurance VARCHAR(10)
);

CREATE TABLE IF NOT EXISTS batches (
  id INT PRIMARY KEY AUTO_INCREMENT,
  batch_name VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS marks (
  id INT PRIMARY KEY AUTO_INCREMENT,
  student_id INT,
  subject VARCHAR(100),
  marks INT
);

CREATE TABLE IF NOT EXISTS exam_schedules (
  id INT PRIMARY KEY AUTO_INCREMENT,
  exam_id VARCHAR(20) UNIQUE,
  name VARCHAR(200),
  type VARCHAR(50),
  date DATE,
  batch VARCHAR(100),
  status VARCHAR(20) DEFAULT 'Scheduled'
);

CREATE TABLE IF NOT EXISTS marks_entries (
  id INT PRIMARY KEY AUTO_INCREMENT,
  student_id VARCHAR(20),
  student_name VARCHAR(100),
  exam_id VARCHAR(20),
  theory_marks INT DEFAULT 0,
  practical_marks INT DEFAULT 0,
  total_marks INT DEFAULT 0,
  grade VARCHAR(5),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS attendance_sessions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  batch VARCHAR(100),
  session_type VARCHAR(50),
  session_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_session (batch, session_type, session_date)
);

CREATE TABLE IF NOT EXISTS attendance_records (
  id INT PRIMARY KEY AUTO_INCREMENT,
  session_id INT,
  student_id VARCHAR(20),
  student_name VARCHAR(100),
  status ENUM('Present', 'Absent', 'Late') DEFAULT 'Present',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (session_id) REFERENCES attendance_sessions(id) ON DELETE CASCADE
);

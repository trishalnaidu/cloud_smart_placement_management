// Types for the Cloud Smart Placement Management System

export type UserRole = 'student' | 'institution' | 'company' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  rollNumber: string;
  branch: string;
  cgpa: number;
  graduationYear: number;
  backlogs: number;
  skills: string[];
  institution: string;
  status: 'active' | 'placed' | 'inactive';
  verified: boolean;
  profileCompletion: number;
  resume?: string;
  linkedin?: string;
  github?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Part-time' | 'Contract';
  package: string;
  description: string;
  requirements: string[];
  skills: string[];
  eligibility: {
    branches: string[];
    minCGPA: number;
    maxBacklogs: number;
    graduationYear: number[];
  };
  postedDate: string;
  deadline: string;
  status: 'active' | 'closed' | 'draft';
  applicants: number;
}

export interface Application {
  id: string;
  studentId: string;
  studentName: string;
  jobId: string;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: 'applied' | 'shortlisted' | 'interviewed' | 'selected' | 'rejected';
  round: string;
}

export interface Institution {
  id: string;
  name: string;
  code: string;
  location: string;
  type: string;
  affiliation: string;
  students: number;
  status: 'active' | 'inactive' | 'pending';
  contactPerson: string;
  email: string;
  phone: string;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  location: string;
  website: string;
  size: string;
  description: string;
  contactPerson: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive' | 'pending';
  jobsPosted: number;
  hiresThisYear: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  date: string;
}

export interface AuditLog {
  id: string;
  user: string;
  role: string;
  action: string;
  resource: string;
  timestamp: string;
  ip: string;
  status: 'success' | 'failure';
}

export interface RecruitmentDrive {
  id: string;
  title: string;
  company: string;
  date: string;
  venue: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  registeredStudents: number;
  selectedStudents: number;
  roles: string[];
}

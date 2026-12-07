import { Student, Job, Application, Institution, Company, Notification, AuditLog, RecruitmentDrive } from '../types';

export const mockStudents: Student[] = [
  {
    id: 's001', name: 'Arjun Sharma', email: 'arjun.sharma@student.edu', phone: '+91 98765 43210',
    rollNumber: 'CS2021001', branch: 'Computer Science', cgpa: 8.7, graduationYear: 2025,
    backlogs: 0, skills: ['React', 'Node.js', 'Python', 'SQL', 'AWS'],
    institution: 'IIT Delhi', status: 'active', verified: true, profileCompletion: 92,
    linkedin: 'linkedin.com/in/arjunsharma', github: 'github.com/arjunsharma',
  },
  {
    id: 's002', name: 'Priya Patel', email: 'priya.patel@student.edu', phone: '+91 87654 32109',
    rollNumber: 'EC2021045', branch: 'Electronics', cgpa: 7.9, graduationYear: 2025,
    backlogs: 1, skills: ['VLSI', 'Embedded Systems', 'C++', 'MATLAB'],
    institution: 'NIT Trichy', status: 'active', verified: true, profileCompletion: 78,
  },
  {
    id: 's003', name: 'Rahul Verma', email: 'rahul.verma@student.edu', phone: '+91 76543 21098',
    rollNumber: 'ME2021023', branch: 'Mechanical', cgpa: 8.2, graduationYear: 2025,
    backlogs: 0, skills: ['AutoCAD', 'SolidWorks', 'ANSYS', 'Python'],
    institution: 'BITS Pilani', status: 'placed', verified: true, profileCompletion: 85,
  },
  {
    id: 's004', name: 'Sneha Reddy', email: 'sneha.reddy@student.edu', phone: '+91 65432 10987',
    rollNumber: 'CS2021067', branch: 'Computer Science', cgpa: 9.1, graduationYear: 2025,
    backlogs: 0, skills: ['Machine Learning', 'Python', 'TensorFlow', 'Data Analysis'],
    institution: 'IIT Bombay', status: 'active', verified: true, profileCompletion: 96,
  },
  {
    id: 's005', name: 'Amit Kumar', email: 'amit.kumar@student.edu', phone: '+91 54321 09876',
    rollNumber: 'IT2021089', branch: 'Information Technology', cgpa: 7.5, graduationYear: 2025,
    backlogs: 2, skills: ['Java', 'Spring Boot', 'MySQL', 'Docker'],
    institution: 'VIT Vellore', status: 'active', verified: false, profileCompletion: 65,
  },
  {
    id: 's006', name: 'Kavya Nair', email: 'kavya.nair@student.edu', phone: '+91 43210 98765',
    rollNumber: 'CS2022001', branch: 'Computer Science', cgpa: 8.5, graduationYear: 2026,
    backlogs: 0, skills: ['Flutter', 'Dart', 'Firebase', 'React Native'],
    institution: 'IIT Madras', status: 'active', verified: true, profileCompletion: 88,
  },
];

export const mockJobs: Job[] = [
  {
    id: 'j001', title: 'Software Development Engineer', company: 'Google India',
    location: 'Bangalore', type: 'Full-time', package: '₹28-40 LPA',
    description: 'Join Google\'s engineering team to build products at scale. Work on challenging technical problems affecting millions of users worldwide.',
    requirements: ['B.Tech/M.Tech in CS or related field', 'Strong DSA skills', 'Experience with large-scale systems'],
    skills: ['Java', 'Python', 'Algorithms', 'System Design', 'Distributed Systems'],
    eligibility: { branches: ['Computer Science', 'Information Technology', 'Electronics'], minCGPA: 8.0, maxBacklogs: 0, graduationYear: [2025] },
    postedDate: '2024-11-01', deadline: '2024-12-15', status: 'active', applicants: 847,
  },
  {
    id: 'j002', title: 'Full Stack Developer', company: 'Microsoft',
    location: 'Hyderabad', type: 'Full-time', package: '₹22-32 LPA',
    description: 'Build enterprise solutions using Microsoft Azure and modern web technologies.',
    requirements: ['Strong web development skills', 'Knowledge of cloud platforms', 'Team player'],
    skills: ['React', 'Node.js', 'Azure', 'TypeScript', 'SQL'],
    eligibility: { branches: ['Computer Science', 'Information Technology'], minCGPA: 7.5, maxBacklogs: 0, graduationYear: [2025] },
    postedDate: '2024-11-05', deadline: '2024-12-20', status: 'active', applicants: 623,
  },
  {
    id: 'j003', title: 'Data Scientist', company: 'Amazon',
    location: 'Bangalore', type: 'Full-time', package: '₹25-38 LPA',
    description: 'Apply machine learning to solve complex business problems at Amazon scale.',
    requirements: ['Strong ML/DL knowledge', 'Statistical analysis expertise', 'Python proficiency'],
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL', 'Statistics'],
    eligibility: { branches: ['Computer Science', 'Electronics', 'Mathematics'], minCGPA: 8.0, maxBacklogs: 0, graduationYear: [2025] },
    postedDate: '2024-11-08', deadline: '2024-12-18', status: 'active', applicants: 512,
  },
  {
    id: 'j004', title: 'Product Manager Intern', company: 'Flipkart',
    location: 'Bangalore', type: 'Internship', package: '₹60K/month',
    description: 'Join Flipkart\'s PM team and drive product strategy for high-impact features.',
    requirements: ['Analytical mindset', 'Communication skills', 'Business acumen'],
    skills: ['Product Strategy', 'Data Analysis', 'SQL', 'Communication'],
    eligibility: { branches: ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical'], minCGPA: 7.0, maxBacklogs: 1, graduationYear: [2025, 2026] },
    postedDate: '2024-11-10', deadline: '2024-12-10', status: 'active', applicants: 384,
  },
  {
    id: 'j005', title: 'DevOps Engineer', company: 'Infosys',
    location: 'Pune', type: 'Full-time', package: '₹8-12 LPA',
    description: 'Build and maintain CI/CD pipelines and cloud infrastructure.',
    requirements: ['Cloud certifications preferred', 'Linux expertise', 'Automation skills'],
    skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins', 'Python'],
    eligibility: { branches: ['Computer Science', 'Information Technology', 'Electronics'], minCGPA: 6.5, maxBacklogs: 2, graduationYear: [2025] },
    postedDate: '2024-11-12', deadline: '2024-12-25', status: 'active', applicants: 267,
  },
  {
    id: 'j006', title: 'VLSI Design Engineer', company: 'Intel India',
    location: 'Bangalore', type: 'Full-time', package: '₹18-25 LPA',
    description: 'Design and verify complex semiconductor circuits for Intel\'s next-gen processors.',
    requirements: ['VLSI design knowledge', 'RTL/synthesis experience', 'Verilog/VHDL skills'],
    skills: ['VLSI', 'Verilog', 'VHDL', 'Cadence', 'Synopsis'],
    eligibility: { branches: ['Electronics', 'Electrical'], minCGPA: 7.5, maxBacklogs: 0, graduationYear: [2025] },
    postedDate: '2024-11-15', deadline: '2025-01-05', status: 'active', applicants: 189,
  },
];

export const mockApplications: Application[] = [
  { id: 'a001', studentId: 's001', studentName: 'Arjun Sharma', jobId: 'j001', jobTitle: 'Software Development Engineer', company: 'Google India', appliedDate: '2024-11-10', status: 'shortlisted', round: 'Technical Round 1' },
  { id: 'a002', studentId: 's001', studentName: 'Arjun Sharma', jobId: 'j002', jobTitle: 'Full Stack Developer', company: 'Microsoft', appliedDate: '2024-11-12', status: 'interviewed', round: 'HR Round' },
  { id: 'a003', studentId: 's001', studentName: 'Arjun Sharma', jobId: 'j005', jobTitle: 'DevOps Engineer', company: 'Infosys', appliedDate: '2024-11-15', status: 'applied', round: 'Application Review' },
  { id: 'a004', studentId: 's002', studentName: 'Priya Patel', jobId: 'j006', jobTitle: 'VLSI Design Engineer', company: 'Intel India', appliedDate: '2024-11-18', status: 'shortlisted', round: 'Technical Round 1' },
  { id: 'a005', studentId: 's004', studentName: 'Sneha Reddy', jobId: 'j003', jobTitle: 'Data Scientist', company: 'Amazon', appliedDate: '2024-11-11', status: 'selected', round: 'Offer Released' },
  { id: 'a006', studentId: 's005', studentName: 'Amit Kumar', jobId: 'j005', jobTitle: 'DevOps Engineer', company: 'Infosys', appliedDate: '2024-11-20', status: 'rejected', round: 'Resume Screening' },
];

export const mockInstitutions: Institution[] = [
  { id: 'i001', name: 'IIT Delhi', code: 'IITD', location: 'New Delhi', type: 'Central Institute', affiliation: 'UGC', students: 8500, status: 'active', contactPerson: 'Dr. R.K. Sharma', email: 'tpo@iitd.ac.in', phone: '+91 11 2659 1000' },
  { id: 'i002', name: 'NIT Trichy', code: 'NITT', location: 'Trichy, Tamil Nadu', type: 'National Institute', affiliation: 'UGC', students: 6200, status: 'active', contactPerson: 'Dr. P. Krishnan', email: 'placement@nitt.edu', phone: '+91 431 250 3000' },
  { id: 'i003', name: 'BITS Pilani', code: 'BITS', location: 'Pilani, Rajasthan', type: 'Deemed University', affiliation: 'BITS', students: 7100, status: 'active', contactPerson: 'Dr. A. Verma', email: 'placement@bits-pilani.ac.in', phone: '+91 1596 242 192' },
  { id: 'i004', name: 'VIT Vellore', code: 'VIT', location: 'Vellore, Tamil Nadu', type: 'Deemed University', affiliation: 'UGC', students: 25000, status: 'active', contactPerson: 'Mr. S. Kumar', email: 'placement@vit.ac.in', phone: '+91 416 220 2020' },
  { id: 'i005', name: 'Amrita University', code: 'AMRITA', location: 'Coimbatore, Tamil Nadu', type: 'Deemed University', affiliation: 'UGC', students: 12000, status: 'pending', contactPerson: 'Dr. L. Nair', email: 'placement@amrita.edu', phone: '+91 422 265 6422' },
];

export const mockCompanies: Company[] = [
  { id: 'c001', name: 'Google India', industry: 'Technology', location: 'Bangalore', website: 'google.com', size: '10000+', description: 'Leading technology company', contactPerson: 'HR Manager', email: 'campus@google.com', phone: '+91 80 6705 1000', status: 'active', jobsPosted: 12, hiresThisYear: 145 },
  { id: 'c002', name: 'Microsoft', industry: 'Technology', location: 'Hyderabad', website: 'microsoft.com', size: '10000+', description: 'Leading software company', contactPerson: 'Talent Acquisition', email: 'campus@microsoft.com', phone: '+91 40 6714 2000', status: 'active', jobsPosted: 8, hiresThisYear: 98 },
  { id: 'c003', name: 'Amazon', industry: 'E-Commerce / Technology', location: 'Bangalore', website: 'amazon.in', size: '10000+', description: 'Leading e-commerce and cloud company', contactPerson: 'University Recruiter', email: 'campus@amazon.com', phone: '+91 80 4303 4000', status: 'active', jobsPosted: 15, hiresThisYear: 212 },
  { id: 'c004', name: 'Infosys', industry: 'IT Services', location: 'Bangalore', website: 'infosys.com', size: '10000+', description: 'Leading IT services company', contactPerson: 'Campus Recruitment Head', email: 'campus@infosys.com', phone: '+91 80 2852 0261', status: 'active', jobsPosted: 20, hiresThisYear: 1250 },
  { id: 'c005', name: 'Flipkart', industry: 'E-Commerce', location: 'Bangalore', website: 'flipkart.com', size: '5000-10000', description: 'India\'s leading e-commerce platform', contactPerson: 'HR Team', email: 'campus@flipkart.com', phone: '+91 80 4953 5555', status: 'active', jobsPosted: 6, hiresThisYear: 87 },
  { id: 'c006', name: 'Startup Nexus', industry: 'Technology Startup', location: 'Mumbai', website: 'startupnexus.io', size: '100-500', description: 'Growing tech startup', contactPerson: 'CTO Office', email: 'hr@startupnexus.io', phone: '+91 22 4000 1234', status: 'pending', jobsPosted: 0, hiresThisYear: 0 },
];

export const mockNotifications: Notification[] = [
  { id: 'n001', title: 'Application Shortlisted', message: 'Congratulations! You have been shortlisted for Google India SDE role. Next round: Technical Interview on Dec 5.', type: 'success', read: false, date: '2024-11-20' },
  { id: 'n002', title: 'New Job Posted', message: 'Amazon has posted a new Data Scientist position matching your profile. Deadline: Dec 18.', type: 'info', read: false, date: '2024-11-19' },
  { id: 'n003', title: 'Profile Incomplete', message: 'Complete your profile to increase job match accuracy. Add your resume and skills section.', type: 'warning', read: true, date: '2024-11-18' },
  { id: 'n004', title: 'Drive Scheduled', message: 'Microsoft Campus Drive scheduled for Dec 10, 2024 at College Auditorium. Register by Dec 7.', type: 'info', read: true, date: '2024-11-17' },
];

export const mockAuditLogs: AuditLog[] = [
  { id: 'al001', user: 'admin@platform.com', role: 'Super Admin', action: 'APPROVED_INSTITUTION', resource: 'Institution: Amrita University', timestamp: '2024-11-20 14:35:22', ip: '192.168.1.100', status: 'success' },
  { id: 'al002', user: 'tpo@iitd.ac.in', role: 'Institution', action: 'VERIFIED_STUDENT', resource: 'Student: Arjun Sharma (s001)', timestamp: '2024-11-20 13:22:10', ip: '10.0.0.45', status: 'success' },
  { id: 'al003', user: 'hr@google.com', role: 'Company', action: 'POSTED_JOB', resource: 'Job: Software Development Engineer', timestamp: '2024-11-20 11:15:33', ip: '203.45.67.89', status: 'success' },
  { id: 'al004', user: 'arjun@student.edu', role: 'Student', action: 'APPLIED_JOB', resource: 'Job: SDE at Google India', timestamp: '2024-11-20 10:05:44', ip: '10.0.0.78', status: 'success' },
  { id: 'al005', user: 'unknown@hacker.com', role: 'Unknown', action: 'LOGIN_ATTEMPT', resource: 'Admin Portal', timestamp: '2024-11-20 09:30:11', ip: '45.67.89.123', status: 'failure' },
];

export const mockRecruitmentDrives: RecruitmentDrive[] = [
  { id: 'rd001', title: 'Google Campus Drive 2025', company: 'Google India', date: '2024-12-05', venue: 'Main Auditorium, IIT Delhi', status: 'upcoming', registeredStudents: 342, selectedStudents: 0, roles: ['SDE', 'Data Analyst', 'PM'] },
  { id: 'rd002', title: 'Microsoft Hackathon + Hiring', company: 'Microsoft', date: '2024-12-10', venue: 'Tech Block, NIT Trichy', status: 'upcoming', registeredStudents: 218, selectedStudents: 0, roles: ['Full Stack Developer', 'Cloud Engineer'] },
  { id: 'rd003', title: 'Amazon SDE Drive', company: 'Amazon', date: '2024-11-15', venue: 'CSE Department, BITS Pilani', status: 'completed', registeredStudents: 456, selectedStudents: 24, roles: ['SDE-1', 'SDE-2'] },
  { id: 'rd004', title: 'Infosys Mass Hiring 2025', company: 'Infosys', date: '2024-11-25', venue: 'Multi-purpose Hall, VIT Vellore', status: 'ongoing', registeredStudents: 892, selectedStudents: 234, roles: ['Systems Engineer', 'Digital Specialist'] },
];

export const analyticsData = {
  placementTrend: [
    { month: 'Jul', placed: 12, applications: 145 },
    { month: 'Aug', placed: 24, applications: 289 },
    { month: 'Sep', placed: 45, applications: 412 },
    { month: 'Oct', placed: 68, applications: 567 },
    { month: 'Nov', placed: 92, applications: 723 },
    { month: 'Dec', placed: 134, applications: 891 },
  ],
  branchPlacement: [
    { branch: 'CS', placed: 145, total: 180 },
    { branch: 'IT', placed: 98, total: 120 },
    { branch: 'EC', placed: 67, total: 95 },
    { branch: 'ME', placed: 45, total: 80 },
    { branch: 'CE', placed: 32, total: 60 },
    { branch: 'EE', placed: 28, total: 50 },
  ],
  packageDistribution: [
    { range: '<5 LPA', count: 45 },
    { range: '5-10 LPA', count: 123 },
    { range: '10-15 LPA', count: 89 },
    { range: '15-25 LPA', count: 67 },
    { range: '25-40 LPA', count: 34 },
    { range: '>40 LPA', count: 12 },
  ],
  companyWiseHires: [
    { company: 'Infosys', hires: 145 },
    { company: 'TCS', hires: 112 },
    { company: 'Wipro', hires: 89 },
    { company: 'Amazon', hires: 56 },
    { company: 'Microsoft', hires: 34 },
    { company: 'Google', hires: 18 },
  ],
};

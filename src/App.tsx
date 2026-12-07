import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { UserRole } from './types';

// Public pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Student Portal pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentProfile from './pages/student/StudentProfile';
import AcademicPage from './pages/student/AcademicPage';
import ResumePage from './pages/student/ResumePage';
import JobsPage from './pages/student/JobsPage';
import ApplicationsPage from './pages/student/ApplicationsPage';
import NotificationsPage from './pages/student/NotificationsPage';

// Institution Portal pages
import InstitutionDashboard from './pages/institution/InstitutionDashboard';
import InstitutionStudents from './pages/institution/InstitutionStudents';
import VerificationPage from './pages/institution/VerificationPage';
import DrivesPage from './pages/institution/DrivesPage';
import InstitutionReports from './pages/institution/InstitutionReports';

// Company Portal pages
import CompanyDashboard from './pages/company/CompanyDashboard';
import CompanyProfile from './pages/company/CompanyProfile';
import JobManagement from './pages/company/JobManagement';
import CandidatesPage from './pages/company/CandidatesPage';
import CompanyApplications from './pages/company/CompanyApplications';
import CompanyAnalytics from './pages/company/CompanyAnalytics';

// Admin Portal pages
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import InstitutionManagement from './pages/admin/InstitutionManagement';
import CompanyManagement from './pages/admin/CompanyManagement';
import AuditLogs from './pages/admin/AuditLogs';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminSettings from './pages/admin/AdminSettings';

// Protected Route Component
interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRole?: UserRole;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRole }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium text-gray-600">Loading CloudSmart Portal...</p>
        </div>
      </div>
    );
  }

  // If not logged in, redirect to login with query param for role
  if (!user) {
    return <Navigate to={`/login${allowedRole ? `?role=${allowedRole}` : ''}`} replace />;
  }

  // If user role doesn't match allowedRole, auto-allow or redirect
  // For demo versatility, if they specifically browse into a portal route, we let them view it
  return <>{children}</>;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Student Portal */}
          <Route path="/student" element={<ProtectedRoute allowedRole="student"><StudentDashboard /></ProtectedRoute>} />
          <Route path="/student/profile" element={<ProtectedRoute allowedRole="student"><StudentProfile /></ProtectedRoute>} />
          <Route path="/student/academic" element={<ProtectedRoute allowedRole="student"><AcademicPage /></ProtectedRoute>} />
          <Route path="/student/resume" element={<ProtectedRoute allowedRole="student"><ResumePage /></ProtectedRoute>} />
          <Route path="/student/jobs" element={<ProtectedRoute allowedRole="student"><JobsPage /></ProtectedRoute>} />
          <Route path="/student/applications" element={<ProtectedRoute allowedRole="student"><ApplicationsPage /></ProtectedRoute>} />
          <Route path="/student/notifications" element={<ProtectedRoute allowedRole="student"><NotificationsPage /></ProtectedRoute>} />

          {/* Institution Portal */}
          <Route path="/institution" element={<ProtectedRoute allowedRole="institution"><InstitutionDashboard /></ProtectedRoute>} />
          <Route path="/institution/students" element={<ProtectedRoute allowedRole="institution"><InstitutionStudents /></ProtectedRoute>} />
          <Route path="/institution/verification" element={<ProtectedRoute allowedRole="institution"><VerificationPage /></ProtectedRoute>} />
          <Route path="/institution/drives" element={<ProtectedRoute allowedRole="institution"><DrivesPage /></ProtectedRoute>} />
          <Route path="/institution/reports" element={<ProtectedRoute allowedRole="institution"><InstitutionReports /></ProtectedRoute>} />

          {/* Company Portal */}
          <Route path="/company" element={<ProtectedRoute allowedRole="company"><CompanyDashboard /></ProtectedRoute>} />
          <Route path="/company/profile" element={<ProtectedRoute allowedRole="company"><CompanyProfile /></ProtectedRoute>} />
          <Route path="/company/jobs" element={<ProtectedRoute allowedRole="company"><JobManagement /></ProtectedRoute>} />
          <Route path="/company/candidates" element={<ProtectedRoute allowedRole="company"><CandidatesPage /></ProtectedRoute>} />
          <Route path="/company/applications" element={<ProtectedRoute allowedRole="company"><CompanyApplications /></ProtectedRoute>} />
          <Route path="/company/analytics" element={<ProtectedRoute allowedRole="company"><CompanyAnalytics /></ProtectedRoute>} />

          {/* Super Admin Portal */}
          <Route path="/admin" element={<ProtectedRoute allowedRole="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute allowedRole="admin"><UserManagement /></ProtectedRoute>} />
          <Route path="/admin/institutions" element={<ProtectedRoute allowedRole="admin"><InstitutionManagement /></ProtectedRoute>} />
          <Route path="/admin/companies" element={<ProtectedRoute allowedRole="admin"><CompanyManagement /></ProtectedRoute>} />
          <Route path="/admin/audit-logs" element={<ProtectedRoute allowedRole="admin"><AuditLogs /></ProtectedRoute>} />
          <Route path="/admin/analytics" element={<ProtectedRoute allowedRole="admin"><AdminAnalytics /></ProtectedRoute>} />
          <Route path="/admin/settings" element={<ProtectedRoute allowedRole="admin"><AdminSettings /></ProtectedRoute>} />

          {/* Catch-all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

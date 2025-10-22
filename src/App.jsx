import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import ForgotPasswordPage from '@/pages/ForgotPasswordPage';

// Student Pages
import StudentDashboardPage from '@/pages/student/StudentDashboardPage';
import MyExamsPage from '@/pages/student/MyExamsPage';
import ExamInProgressPage from '@/pages/student/ExamInProgressPage';
import MyAssignmentsPage from '@/pages/student/MyAssignmentsPage';
import ResultsPage from '@/pages/student/ResultsPage';
import ResultDetailsPage from '@/pages/student/ResultDetailsPage';
import CertificatesPage from '@/pages/student/CertificatesPage';
import PaymentsPage from '@/pages/student/PaymentsPage';
import InvoiceDetailsPage from '@/pages/student/InvoiceDetailsPage';
import ProfilePage from '@/pages/student/ProfilePage';
import SubscriptionsPage from '@/pages/student/SubscriptionsPage';
import StudentNotificationsPage from '@/pages/student/NotificationsPage';
import PerformanceAnalysisPage from '@/pages/student/PerformanceAnalysisPage';

// Lecturer Pages
import LecturerDashboardPage from '@/pages/lecturer/LecturerDashboardPage';
import ManageContentPage from '@/pages/lecturer/ManageContentPage';
import CreateExamPage from '@/pages/lecturer/CreateExamPage';
import CreateAssignmentPage from '@/pages/lecturer/CreateAssignmentPage';
import GradesPage from '@/pages/lecturer/GradesPage';
import StudentsPage from '@/pages/lecturer/StudentsPage';
import StudentDetailsPage from '@/pages/lecturer/StudentDetailsPage';
import LecturerProfilePage from '@/pages/lecturer/LecturerProfilePage';
import LecturerNotificationsPage from '@/pages/lecturer/NotificationsPage';
import ResultAppealsPage from '@/pages/lecturer/ResultAppealsPage';
import MyRatingsPage from '@/pages/lecturer/MyRatingsPage';

// Super Admin Pages
import SuperAdminDashboardPage from '@/pages/superadmin/SuperAdminDashboardPage';
import AdminManageExamsPage from '@/pages/superadmin/AdminManageExamsPage';
import AdminManageAssignmentsPage from '@/pages/superadmin/AdminManageAssignmentsPage';
import AdminReportsPage from '@/pages/superadmin/AdminReportsPage';
import ManageLecturersPage from '@/pages/superadmin/ManageLecturersPage';
import ManageStudentsPage from '@/pages/superadmin/ManageStudentsPage';
import PaymentSettingsPage from '@/pages/superadmin/PaymentSettingsPage';
import PermissionsPage from '@/pages/superadmin/PermissionsPage';
import GeneralSettingsPage from '@/pages/superadmin/GeneralSettingsPage';
import BackupSettingsPage from '@/pages/superadmin/BackupSettingsPage';
import PlatformPaymentsPage from '@/pages/superadmin/PlatformPaymentsPage';
import ManageSubscriptionsPage from '@/pages/superadmin/ManageSubscriptionsPage';
import FinalizeAppealsPage from '@/pages/superadmin/FinalizeAppealsPage';
import SuperAdminNotificationsPage from '@/pages/superadmin/NotificationsPage';
import SuperAdminProfilePage from '@/pages/superadmin/SuperAdminProfilePage';

import { useI18n } from '@/context/I18nContext';
import { useAuth } from '@/context/AuthContext';

const adminRoles = ['superadmin', 'financial_admin', 'registrar_admin'];

const PrivateRoute = ({ children, roles }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div>Loading...</div>; // Or a spinner component
    }

    const userRole = user?.user_metadata?.user_type;

    if (!user || !roles.includes(userRole)) {
        return <Navigate to="/" replace />;
    }
    return children;
};

function App() {
  const { language, direction } = useI18n();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    document.body.className = `${language === 'ar' ? 'font-cairo' : 'font-sans'} bg-background text-foreground antialiased`;
  }, [language, direction]);

  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      
      {/* Student Routes */}
      <Route path="/student/dashboard" element={<PrivateRoute roles={['student']}><StudentDashboardPage /></PrivateRoute>} />
      <Route path="/student/my-exams" element={<PrivateRoute roles={['student']}><MyExamsPage /></PrivateRoute>} />
      <Route path="/student/exam/:examId/progress" element={<PrivateRoute roles={['student']}><ExamInProgressPage /></PrivateRoute>} />
      <Route path="/student/assignments" element={<PrivateRoute roles={['student']}><MyAssignmentsPage/></PrivateRoute>} />
      <Route path="/student/results" element={<PrivateRoute roles={['student']}><ResultsPage /></PrivateRoute>} />
      <Route path="/student/results/:resultId" element={<PrivateRoute roles={['student']}><ResultDetailsPage /></PrivateRoute>} />
      <Route path="/student/performance" element={<PrivateRoute roles={['student']}><PerformanceAnalysisPage/></PrivateRoute>} />
      <Route path="/student/certificates" element={<PrivateRoute roles={['student']}><CertificatesPage /></PrivateRoute>} />
      <Route path="/student/payments" element={<PrivateRoute roles={['student']}><PaymentsPage /></PrivateRoute>} />
      <Route path="/student/invoice/:invoiceId" element={<PrivateRoute roles={['student']}><InvoiceDetailsPage /></PrivateRoute>} />
      <Route path="/student/profile" element={<PrivateRoute roles={['student']}><ProfilePage /></PrivateRoute>} />
      <Route path="/student/subscriptions" element={<PrivateRoute roles={['student']}><SubscriptionsPage /></PrivateRoute>} />
      <Route path="/student/notifications" element={<PrivateRoute roles={['student']}><StudentNotificationsPage /></PrivateRoute>} />

      {/* Lecturer Routes */}
      <Route path="/lecturer/dashboard" element={<PrivateRoute roles={['lecturer']}><LecturerDashboardPage /></PrivateRoute>} />
      <Route path="/lecturer/manage-content" element={<PrivateRoute roles={['lecturer']}><ManageContentPage /></PrivateRoute>} />
      <Route path="/lecturer/manage-content/create-exam" element={<PrivateRoute roles={['lecturer']}><CreateExamPage /></PrivateRoute>} />
      <Route path="/lecturer/manage-content/edit-exam/:examId" element={<PrivateRoute roles={['lecturer']}><CreateExamPage /></PrivateRoute>} />
      <Route path="/lecturer/manage-content/create-assignment" element={<PrivateRoute roles={['lecturer']}><CreateAssignmentPage /></PrivateRoute>} />
      <Route path="/lecturer/manage-content/edit-assignment/:assignmentId" element={<PrivateRoute roles={['lecturer']}><CreateAssignmentPage /></PrivateRoute>} />
      <Route path="/lecturer/grades" element={<PrivateRoute roles={['lecturer']}><GradesPage /></PrivateRoute>} />
      <Route path="/lecturer/students" element={<PrivateRoute roles={['lecturer']}><StudentsPage /></PrivateRoute>} />
      <Route path="/lecturer/students/:studentId" element={<PrivateRoute roles={['lecturer']}><StudentDetailsPage /></PrivateRoute>} />
      <Route path="/lecturer/profile" element={<PrivateRoute roles={['lecturer']}><LecturerProfilePage /></PrivateRoute>} />
      <Route path="/lecturer/notifications" element={<PrivateRoute roles={['lecturer']}><LecturerNotificationsPage /></PrivateRoute>} />
      <Route path="/lecturer/result-appeals" element={<PrivateRoute roles={['lecturer']}><ResultAppealsPage /></PrivateRoute>} />
      <Route path="/lecturer/ratings" element={<PrivateRoute roles={['lecturer']}><MyRatingsPage /></PrivateRoute>} />
      

      {/* Super Admin Routes */}
      <Route path="/superadmin/dashboard" element={<PrivateRoute roles={adminRoles}><SuperAdminDashboardPage /></PrivateRoute>} />
      <Route path="/superadmin/exams" element={<PrivateRoute roles={adminRoles}><AdminManageExamsPage /></PrivateRoute>} />
      <Route path="/superadmin/assignments" element={<PrivateRoute roles={adminRoles}><AdminManageAssignmentsPage/></PrivateRoute>} />
      <Route path="/superadmin/reports" element={<PrivateRoute roles={['superadmin']}><AdminReportsPage /></PrivateRoute>} />
      <Route path="/superadmin/lecturers" element={<PrivateRoute roles={['superadmin', 'registrar_admin']}><ManageLecturersPage /></PrivateRoute>} />
      <Route path="/superadmin/students" element={<PrivateRoute roles={['superadmin', 'registrar_admin']}><ManageStudentsPage /></PrivateRoute>} />
      <Route path="/superadmin/platform-payments" element={<PrivateRoute roles={['superadmin', 'financial_admin']}><PlatformPaymentsPage /></PrivateRoute>} />
      <Route path="/superadmin/payment-settings" element={<PrivateRoute roles={['superadmin', 'financial_admin']}><PaymentSettingsPage /></PrivateRoute>} />
      <Route path="/superadmin/subscriptions" element={<PrivateRoute roles={['superadmin', 'financial_admin']}><ManageSubscriptionsPage /></PrivateRoute>} />
      <Route path="/superadmin/finalize-appeals" element={<PrivateRoute roles={['superadmin']}><FinalizeAppealsPage /></PrivateRoute>} />
      <Route path="/superadmin/permissions" element={<PrivateRoute roles={['superadmin']}><PermissionsPage /></PrivateRoute>} />
      <Route path="/superadmin/settings" element={<PrivateRoute roles={['superadmin']}><GeneralSettingsPage /></PrivateRoute>} />
      <Route path="/superadmin/backups" element={<PrivateRoute roles={['superadmin']}><BackupSettingsPage /></PrivateRoute>} />
      <Route path="/superadmin/notifications" element={<PrivateRoute roles={adminRoles}><SuperAdminNotificationsPage /></PrivateRoute>} />
      <Route path="/superadmin/profile" element={<PrivateRoute roles={adminRoles}><SuperAdminProfilePage /></PrivateRoute>} />

      {/* Fallback route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
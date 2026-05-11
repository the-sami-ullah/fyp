import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PrivateRoute } from './PrivateRoute';
import { PublicRoute } from './PublicRoute';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { PatientDashboard } from '../pages/dashboard/PatientDashboard';
import { ClinicianDashboard } from '../pages/dashboard/ClinicianDashboard';
import { ResearcherDashboard } from '../pages/dashboard/ResearcherDashboard';
import { AdminDashboard } from '../pages/admin/AdminDashboard';
import { useAuth } from '../contexts/AuthContext';
import { AnalysisPage } from '../pages/analysis/AnalysisPage';
import { AnalysisHistory } from '../pages/analysis/AnalysisHistory';
import { ResultsPage } from '../pages/analysis/ResultsPage';
import { XrayUploadPage } from '../pages/upload/XrayUploadPage';
import { SyntheticGenerationPage } from '../pages/synthetic/SyntheticGenerationPage';
import { ExercisePlanPage } from '../pages/exercise/ExercisePlanPage';
import { UserManagement } from '../pages/admin/UserManagement';
import { AuditLogs } from '../pages/admin/AuditLogs';
import { ModelManagement } from '../pages/admin/ModelManagement';
import { SystemMetrics } from '../pages/admin/SystemMetrics';
import { SettingsPage } from '../pages/settings/SettingsPage';
import { HomePage } from '../pages/HomePage';
import { AboutPage } from '../pages/AboutPage';
import { ContactPage } from '../pages/ContactPage';
import { ReportsPage } from '../pages/reports/ReportsPage';
import { MyProfile } from '../pages/profile/MyProfile';
import { HelpSupport } from '../pages/help/HelpSupport';
import { NotificationsPage } from '../pages/notifications/NotificationsPage';
import { NotificationProvider } from '../contexts/NotificationContext';

import { Toaster } from 'react-hot-toast';

// Role-based dashboard selector
const DashboardRouter: React.FC = () => {
    const { user } = useAuth();

    if (!user) return <Navigate to="/login" replace />;

    switch (user.role) {
        case 'Patient': return <PatientDashboard />;
        case 'Clinician': return <ClinicianDashboard />;
        case 'Researcher': return <ResearcherDashboard />;
        case 'Admin': return <AdminDashboard />;
        default: return <Navigate to="/login" replace />;
    }
};

export const AppRoutes: React.FC = () => {
    return (
        <NotificationProvider>
            <Toaster position="top-right" />
            <BrowserRouter>
                <Routes>
                    {/* ========== PUBLIC ROUTES (No Authentication Required) ========== */}
                    {/* Landing Pages */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    
                    {/* Authentication Routes - Redirect to dashboard if already logged in */}
                    <Route path="/login" element={
                        <PublicRoute>
                            <LoginPage />
                        </PublicRoute>
                    } />
                    <Route path="/register" element={
                        <PublicRoute>
                            <RegisterPage />
                        </PublicRoute>
                    } />

                    {/* ========== PROTECTED ROUTES (Authentication Required) ========== */}
                    <Route element={<PrivateRoute />}>
                        {/* Main Dashboard */}
                        <Route path="/dashboard" element={<DashboardRouter />} />
                        
                        {/* Medical Imaging (Phase 2) */}
                        <Route path="/upload" element={<XrayUploadPage />} />
                        <Route path="/analysis" element={<AnalysisHistory />} />
                        <Route path="/analysis/:id" element={<AnalysisPage />} />
                        <Route path="/results/:id" element={<ResultsPage />} />
                        
                        {/* Synthetic Generation (Phase 3) */}
                        <Route path="/synthetic" element={<SyntheticGenerationPage />} />
                        
                        {/* Exercise & Wellness (Phase 3) */}
                        <Route path="/exercise" element={<ExercisePlanPage />} />
                        
                        {/* Reports (Phase 4) */}
                        <Route path="/reports" element={<ReportsPage />} />
                        
                        {/* User Management */}
                        <Route path="/profile" element={<MyProfile />} />
                        <Route path="/settings" element={<SettingsPage />} />
                        <Route path="/notifications" element={<NotificationsPage />} />
                        <Route path="/help" element={<HelpSupport />} />
                        
                        {/* Admin Routes (Role-based access) */}
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="/admin/users" element={<UserManagement />} />
                        <Route path="/admin/models" element={<ModelManagement />} />
                        <Route path="/admin/audit" element={<AuditLogs />} />
                        <Route path="/admin/metrics" element={<SystemMetrics />} />
                    </Route>

                    {/* ========== 404 NOT FOUND - Redirect to Home ========== */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </NotificationProvider>
    );
};
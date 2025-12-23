import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from '../pages/admin/Login';
import AdminLayout from '../layouts/AdminLayout';
import Dashboard from '../pages/admin/Dashboard';
import Startups from '../pages/admin/Startups';
import Internships from '../pages/admin/Internships';
import Students from '../pages/admin/Students';
import Applications from '../pages/admin/Applications';
import Analytics from '../pages/admin/Analytics';
import Reports from '../pages/admin/Reports';
import Settings from '../pages/admin/Settings';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="startups" element={<Startups />} />
                <Route path="internships" element={<Internships />} />
                <Route path="students" element={<Students />} />
                <Route path="applications" element={<Applications />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="reports" element={<Reports />} />
                <Route path="settings" element={<Settings />} />
                {/* Other routes will be added here */}
                <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;

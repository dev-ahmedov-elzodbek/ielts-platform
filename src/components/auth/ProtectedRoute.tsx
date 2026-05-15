import React, { type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../lib/AuthContext';
interface Props {
  children: ReactNode;
  requireRole?: 'user' | 'admin' | 'superadmin';
}
export function ProtectedRoute({ children, requireRole }: Props) {
  const { user, role, loading, configured } = useAuth();
  const location = useLocation();
  if (!configured) return <>{children}</>;
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="w-8 h-8 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (requireRole === 'admin' && role !== 'admin' && role !== 'superadmin') {
    return <Navigate to="/dashboard" replace />;
  }
  if (requireRole === 'superadmin' && role !== 'superadmin') {
    return <Navigate to="/dashboard" replace />;
  }
  return <>{children}</>;
}

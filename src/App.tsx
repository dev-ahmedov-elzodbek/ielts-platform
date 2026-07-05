import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { Dashboard } from './components/dashboard/Dashboard'
import { PracticeHub } from './components/practice/PracticeHub'
import { ReadingTest } from './components/practice/ReadingTest'
import { WritingTest } from './components/practice/WritingTest'
import { SpeakingTest } from './components/practice/SpeakingTest'
import { ListeningTest } from './components/practice/ListeningTest'
import { MockExamEntry } from './components/mock/MockExamEntry'
import { Results } from './components/results/Results'
import { Profile } from './components/profile/Profile'
import { LandingPage } from './components/landing/LandingPage'
import { SubscribeLayout } from './components/subscribe/SubscribeLayout'
import { PlanSelection } from './components/subscribe/PlanSelection'
import { Checkout } from './components/subscribe/Checkout'
import { SubscriptionSuccess } from './components/subscribe/SubscriptionSuccess'
import { AdminLayout } from './components/admin/AdminLayout'
import { AdminDashboard } from './components/admin/AdminDashboard'
import { UserManagement } from './components/admin/UserManagement'
import { UserDetail } from './components/admin/UserDetail'
import { ContentLibrary } from './components/admin/ContentLibrary'
import { TestBuilder } from './components/admin/TestBuilder'
import { SubscriptionsAdmin } from './components/admin/SubscriptionsAdmin'
import { SupportTickets } from './components/admin/SupportTickets'
import { SuperAdminLayout } from './components/superadmin/SuperAdminLayout'
import { SuperAdminDashboard } from './components/superadmin/SuperAdminDashboard'
import { PlatformSettings } from './components/superadmin/PlatformSettings'
import { AuditLog } from './components/superadmin/AuditLog'
import { Login } from './components/auth/Login'
import { Signup } from './components/auth/Signup'
import { SuperAdminLogin } from './components/auth/SuperAdminLogin'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { AuthProvider } from './lib/AuthContext'

const Placeholder = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-center">
    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">{title}</h1>
    <p className="text-slate-500 dark:text-slate-400">Bu sahifa hali qurilmoqda.</p>
  </div>
)

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/superadmin/login" element={<SuperAdminLogin />} />

          {/* Subscription */}
          <Route element={<SubscribeLayout />}>
            <Route path="/subscribe" element={<ProtectedRoute><PlanSelection /></ProtectedRoute>} />
            <Route path="/subscribe/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
            <Route path="/subscribe/success" element={<ProtectedRoute><SubscriptionSuccess /></ProtectedRoute>} />
          </Route>

          {/* Admin */}
          <Route element={<ProtectedRoute requireRole="admin"><AdminLayout /></ProtectedRoute>}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/users/:id" element={<UserDetail />} />
            <Route path="/admin/content" element={<ContentLibrary />} />
            <Route path="/admin/content/new" element={<TestBuilder />} />
            <Route path="/admin/content/:id/edit" element={<TestBuilder />} />
            <Route path="/admin/subscriptions" element={<SubscriptionsAdmin />} />
            <Route path="/admin/support" element={<SupportTickets />} />
          </Route>

          {/* SuperAdmin */}
          <Route element={<ProtectedRoute requireRole="superadmin"><SuperAdminLayout /></ProtectedRoute>}>
            <Route path="/superadmin" element={<SuperAdminDashboard />} />
            <Route path="/superadmin/admins" element={<Placeholder title="Admin Management" />} />
            <Route path="/superadmin/financials" element={<Placeholder title="Financials" />} />
            <Route path="/superadmin/settings" element={<PlatformSettings />} />
            <Route path="/superadmin/audit" element={<AuditLog />} />
          </Route>

          {/* Authenticated user */}
          <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/practice" element={<PracticeHub />} />
            <Route path="/practice/listening/:id" element={<ListeningTest />} />
            <Route path="/practice/reading/:id" element={<ReadingTest />} />
            <Route path="/practice/writing/:id" element={<WritingTest />} />
            <Route path="/practice/speaking/:id" element={<SpeakingTest />} />
            <Route path="/mock" element={<MockExamEntry />} />
            <Route path="/results/:id" element={<Results />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

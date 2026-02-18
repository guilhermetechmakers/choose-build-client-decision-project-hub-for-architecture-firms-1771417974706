import { createBrowserRouter, Navigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { LandingPage } from '@/pages/landing'
import { LoginPage } from '@/pages/login'
import { SignupPage } from '@/pages/signup'
import { ForgotPasswordPage } from '@/pages/forgot-password'
import { VerifyEmailPage } from '@/pages/verify-email'
import { DashboardOverview } from '@/pages/dashboard/overview'
import { ProjectsPage } from '@/pages/dashboard/projects'
import { DecisionsPage } from '@/pages/dashboard/decisions'
import { DecisionDetailPage } from '@/pages/dashboard/decision-detail'
import { CreateDecisionPage } from '@/pages/dashboard/create-decision'
import { MessagesPage } from '@/pages/dashboard/messages'
import { FilesPage } from '@/pages/dashboard/files'
import { MeetingsPage } from '@/pages/dashboard/meetings'
import { TemplatesPage } from '@/pages/dashboard/templates'
import { ReportsPage } from '@/pages/dashboard/reports'
import { SettingsPage } from '@/pages/dashboard/settings'
import { AdminPage } from '@/pages/dashboard/admin'
import { ProfilePage } from '@/pages/profile'
import { BillingPage } from '@/pages/billing'
import { PrivacyPage, TermsPage, CookiePage } from '@/pages/legal'
import { NotFoundPage } from '@/pages/not-found'
import { ErrorPage } from '@/pages/error-page'
import { HelpPage } from '@/pages/help'
import { useAuth } from '@/contexts/auth-context'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  return <>{children}</>
}

export const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/signup', element: <SignupPage /> },
  { path: '/forgot-password', element: <ForgotPasswordPage /> },
  { path: '/verify-email', element: <VerifyEmailPage /> },
  { path: '/privacy', element: <PrivacyPage /> },
  { path: '/terms', element: <TermsPage /> },
  { path: '/cookies', element: <CookiePage /> },
  { path: '/help', element: <HelpPage /> },
  { path: '/profile', element: <ProfilePage /> },
  { path: '/billing', element: <BillingPage /> },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardOverview /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'decisions', element: <DecisionsPage /> },
      { path: 'decisions/new', element: <CreateDecisionPage /> },
      { path: 'decisions/:id', element: <DecisionDetailPage /> },
      { path: 'messages', element: <MessagesPage /> },
      { path: 'files', element: <FilesPage /> },
      { path: 'meetings', element: <MeetingsPage /> },
      { path: 'templates', element: <TemplatesPage /> },
      { path: 'reports', element: <ReportsPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'admin', element: <AdminPage /> },
    ],
  },
  { path: '/404', element: <NotFoundPage /> },
  { path: '/500', element: <ErrorPage /> },
  { path: '*', element: <NotFoundPage /> },
])

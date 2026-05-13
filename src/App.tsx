import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'
import { ThemeProvider } from '@/components/theme-provider'
import { AuthProvider } from '@/contexts/auth-context'

// Pages
import LandingPage from '@/pages/landing'
import LoginPage from '@/pages/auth/login'
import SignupPage from '@/pages/auth/signup'
import ForgotPasswordPage from '@/pages/auth/forgot-password'
import ResetPasswordPage from '@/pages/auth/reset-password'
import OAuthCallbackPage from '@/pages/auth/oauth-callback'
import OnboardingPage from '@/pages/auth/onboarding'
import DashboardPage from '@/pages/dashboard'
import EvaluationPage from '@/pages/evaluation'
import TrainerDNAPage from '@/pages/trainer-dna'
import ReportsPage from '@/pages/reports'
import SettingsPage from '@/pages/settings'

// Layouts
import { DashboardLayout } from '@/components/layouts/dashboard-layout'
import { ProtectedRoute } from '@/components/auth/protected-route'

// Components
import { NotificationProvider } from '@/contexts/notification-context'
import { AIChatbot } from '@/components/ai-chatbot'

export default function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="lumina-theme">
      <AuthProvider>
        <NotificationProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/auth/callback" element={<OAuthCallbackPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/evaluation" element={<EvaluationPage />} />
                <Route path="/evaluation/:sessionId" element={<EvaluationPage />} />
                <Route path="/trainer-dna" element={<TrainerDNAPage />} />
                <Route path="/trainer-dna/:trainerId" element={<TrainerDNAPage />} />
                <Route path="/reports" element={<ReportsPage />} />
                <Route path="/reports/:reportId" element={<ReportsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Route>
            </Route>
          </Routes>
          
          <AIChatbot />
          <Toaster position="top-right" richColors />
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

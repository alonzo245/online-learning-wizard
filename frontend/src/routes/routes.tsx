import { Routes, Route, Navigate } from 'react-router';
import { useAuth } from '../core/contexts/AuthContext';
import OnboardingRoute from './onboarding';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/onboarding" replace />} />
      <Route path="/login" element={<LoginForm />} />
      <Route path="/register" element={<RegisterForm />} />
      <Route path="/onboarding">
        <Route index element={<ProtectedRoute><OnboardingRoute /></ProtectedRoute>} />
        <Route path="*" element={<ProtectedRoute><OnboardingRoute /></ProtectedRoute>} />
      </Route>
    </Routes>
  );
}

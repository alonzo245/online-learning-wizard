import { ReactNode } from 'react';
import { parseAsString, useQueryState } from 'nuqs';
import { useFlowState } from '../../core/hooks/useFlowState';
import { useAuth } from '../../core/contexts/AuthContext';
import StepIndicator from './StepIndicator';
import { Button } from 'react-aria-components';

interface OnboardingLayoutProps {
  children: ReactNode;
}

export default function OnboardingLayout({ children }: OnboardingLayoutProps) {
  const [flowId] = useQueryState('flowId', parseAsString);
  const [stepId] = useQueryState('stepId', parseAsString);
  const { flowState } = useFlowState();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-900">Online Learning Wizard</h1>
          {user && (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user.email}</span>
              <Button
                onPress={logout}
                className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
              >
                Logout
              </Button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8 lg:gap-12">
          {flowId && stepId && flowState && (
            <aside className="w-48 shrink-0 pt-1">
              <StepIndicator
                flowId={flowId}
                currentStepId={stepId}
                completedSteps={flowState.completedSteps || []}
              />
            </aside>
          )}
          <div className="min-w-0 flex-1">
            {children}
          </div>
        </div>
      </main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-sm text-gray-500 text-center">
            Secure setup • Your information is protected
          </p>
        </div>
      </footer>
    </div>
  );
}

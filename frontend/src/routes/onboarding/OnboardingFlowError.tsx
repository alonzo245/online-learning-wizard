import OnboardingLayout from '../../components/layout/OnboardingLayout';

interface OnboardingFlowErrorProps {
  error: Error | unknown;
  onRetry?: () => void;
}

export default function OnboardingFlowError({ error, onRetry }: OnboardingFlowErrorProps) {
  const message =
    error instanceof Error ? error.message : 'Failed to determine onboarding flow';
  return (
    <OnboardingLayout>
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h2 className="text-lg font-semibold text-red-800 mb-2">Error</h2>
          <p className="text-red-600">{message}</p>
          <button
            type="button"
            onClick={onRetry ?? (() => window.location.reload())}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    </OnboardingLayout>
  );
}

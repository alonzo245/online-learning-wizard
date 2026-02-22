import OnboardingLayout from '../../components/layout/OnboardingLayout';

interface OnboardingLoadingProps {
  message?: string;
}

export default function OnboardingLoading({
  message = 'Determining your onboarding flow...',
}: OnboardingLoadingProps) {
  return (
    <OnboardingLayout>
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto" />
          <p className="mt-4 text-gray-600">{message}</p>
        </div>
      </div>
    </OnboardingLayout>
  );
}

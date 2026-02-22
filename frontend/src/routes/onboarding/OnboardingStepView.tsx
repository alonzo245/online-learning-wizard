import OnboardingLayout from '../../components/layout/OnboardingLayout';
import DynamicForm from '../../components/forms/DynamicForm';
import type { StepDefinition } from '../../core/types/onboarding';

interface OnboardingStepViewProps {
  flowId: string;
  stepDefinition: StepDefinition;
  previousStepId: string | null;
  onStepComplete: (nextStepId: string | null) => void;
  onBack: () => void;
}

export default function OnboardingStepView({
  flowId,
  stepDefinition,
  previousStepId,
  onStepComplete,
  onBack,
}: OnboardingStepViewProps) {
  return (
    <OnboardingLayout>
      <DynamicForm
        flowId={flowId}
        stepDefinition={stepDefinition}
        onStepComplete={onStepComplete}
        previousStepId={previousStepId}
        onBack={onBack}
      />
    </OnboardingLayout>
  );
}

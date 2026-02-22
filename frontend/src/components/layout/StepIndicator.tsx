import clsx from 'clsx';
import { useFlowMetadata } from '../../core/hooks/useOnboardingFlow';

interface StepMetadata {
  stepId: string;
  name: string;
  description: string;
}

interface StepIndicatorProps {
  flowId: string;
  currentStepId: string;
  completedSteps: string[];
}

export default function StepIndicator({
  flowId,
  currentStepId,
  completedSteps,
}: StepIndicatorProps) {
  const { data: flowMetadata, isLoading } = useFlowMetadata(flowId);
  const allSteps = flowMetadata?.steps ?? [];

  const stepCircle = (
    isCompleted: boolean,
    isCurrent: boolean,
    index: number,
    stepName?: string
  ) => (
    <div
      className={clsx(
        'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2',
        isCompleted
          ? 'bg-primary-600 border-primary-600'
          : isCurrent
            ? 'border-primary-600 bg-white'
            : 'border-gray-300 bg-white'
      )}
      aria-current={isCurrent ? 'step' : undefined}
      title={stepName}
    >
      {isCompleted ? (
        <svg
          className="h-6 w-6 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      ) : (
        <span
          className={clsx(
            'text-sm font-medium',
            isCurrent ? 'text-primary-600' : 'text-gray-500'
          )}
        >
          {index + 1}
        </span>
      )}
    </div>
  );

  const verticalConnector = (isCompleted: boolean) => (
    <div
      className={clsx(
        'w-0.5 flex-1 min-h-[12px]',
        isCompleted ? 'bg-primary-600' : 'bg-gray-300'
      )}
      aria-hidden="true"
    />
  );

  if (isLoading) {
    return (
      <nav aria-label="Progress">
        <ol role="list">
          <li className="text-sm text-gray-500">Loading steps...</li>
        </ol>
      </nav>
    );
  }

  if (allSteps.length === 0) {
    const fallbackSteps = [...new Set([...completedSteps, currentStepId])];
    return (
      <nav aria-label="Progress">
        <ol role="list" className="flex flex-col space-y-0">
          {fallbackSteps.map((stepId: string, index: number) => {
            const isCompleted = completedSteps.includes(stepId);
            const isCurrent = stepId === currentStepId;
            return (
              <li key={stepId} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  {stepCircle(isCompleted, isCurrent, index)}
                  {index < fallbackSteps.length - 1 && verticalConnector(isCompleted)}
                </div>
                <span className="sr-only pt-2">
                  {isCompleted
                    ? `Step ${index + 1} completed`
                    : isCurrent
                      ? `Step ${index + 1} current`
                      : `Step ${index + 1} upcoming`}
                </span>
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }

  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex flex-col space-y-0">
        {allSteps.map((step: StepMetadata, index: number) => {
          const isCompleted = completedSteps.includes(step.stepId);
          const isCurrent = step.stepId === currentStepId;
          return (
            <li key={step.stepId} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                {stepCircle(isCompleted, isCurrent, index, step.name)}
                {index < allSteps.length - 1 && verticalConnector(isCompleted)}
              </div>
              <span
                className={clsx(
                  'pt-1.5 text-sm',
                  isCurrent ? 'text-primary-600 font-medium' : 'text-gray-500'
                )}
              >
                {step.name}
              </span>
              <span className="sr-only">
                {isCompleted
                  ? `Step ${index + 1}: ${step.name} completed`
                  : isCurrent
                    ? `Step ${index + 1}: ${step.name} current`
                    : `Step ${index + 1}: ${step.name} upcoming`}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

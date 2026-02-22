import { parseAsString, useQueryState } from 'nuqs';
import { useFlowState as useFlowStateQuery } from './useOnboardingFlow';

export function useFlowState() {
  const [flowId] = useQueryState('flowId', parseAsString);
  const [stepId, setStepId] = useQueryState('stepId', parseAsString);
  const { data: flowState, isLoading, error } = useFlowStateQuery(flowId);

  return {
    flowId,
    stepId,
    setStepId,
    flowState,
    isLoading,
    error,
  };
}

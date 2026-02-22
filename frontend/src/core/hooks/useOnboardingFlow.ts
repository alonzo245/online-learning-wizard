import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { parseAsString, useQueryState } from 'nuqs';
import * as api from '../api/client';
import { CustomerAttributes, FlowResult, StepSubmissionResult } from '../types/onboarding';

export function useDetermineFlow() {
  const queryClient = useQueryClient();
  const [, setFlowId] = useQueryState('flowId', parseAsString);

  return useMutation({
    mutationFn: (attributes: CustomerAttributes) => api.determineFlow(attributes),
    onSuccess: (data: FlowResult) => {
      setFlowId(data.flowId);
      queryClient.setQueryData(['flow', data.flowId], data);
    },
  });
}

export function useFlowState(flowId: string | null) {
  return useQuery({
    queryKey: ['flowState', flowId],
    queryFn: () => api.getFlowState(flowId!),
    enabled: !!flowId,
    retry: false,
    throwOnError: false,
  });
}

export function useFlowMetadata(flowId: string | null) {
  return useQuery({
    queryKey: ['flowMetadata', flowId],
    queryFn: () => api.getFlowMetadata(flowId!),
    enabled: !!flowId,
    retry: false,
    throwOnError: false,
    staleTime: Infinity, // Flow metadata is static for the session; one fetch shared by all consumers
  });
}

export function useStepDefinition(flowId: string | null, stepId: string | null) {
  return useQuery({
    queryKey: ['stepDefinition', flowId, stepId],
    queryFn: () => api.getStepDefinition(flowId!, stepId!),
    enabled: !!flowId && !!stepId,
    retry: false,
    throwOnError: false,
  });
}

export function useSubmitStep() {
  const queryClient = useQueryClient();
  const [flowId] = useQueryState('flowId', parseAsString);
  const [stepId] = useQueryState('stepId', parseAsString);

  return useMutation({
    mutationFn: ({ formData }: { formData: Record<string, any> }) =>
      api.submitStepData(flowId || '', stepId || '', formData),
    onSuccess: (_result: StepSubmissionResult) => {
      queryClient.invalidateQueries({ queryKey: ['flowState', flowId] });
      queryClient.invalidateQueries({ queryKey: ['stepDefinition', flowId, stepId] });
    },
  });
}

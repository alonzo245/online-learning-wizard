import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { parseAsString, useQueryState } from "nuqs";
import {
  useDetermineFlow,
  useStepDefinition,
  useFlowMetadata,
} from "../../core/hooks/useOnboardingFlow";
import { useAuth } from "../../core/contexts/AuthContext";
import * as api from "../../core/api/client";
import { CustomerAttributes } from "../../core/types/onboarding";
import OnboardingLoading from "./OnboardingLoading";
import OnboardingFlowError from "./OnboardingFlowError";
import OnboardingStepLoading from "./OnboardingStepLoading";
import OnboardingStepView from "./OnboardingStepView";

export default function OnboardingRoute() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [flowId, setFlowId] = useQueryState("flowId", parseAsString);
  const [stepId, setStepId] = useQueryState("stepId", parseAsString);
  const [isCheckingExistingFlows, setIsCheckingExistingFlows] = useState(false);
  const determineFlow = useDetermineFlow();
  const {
    data: stepDefinition,
    isLoading: isLoadingStep,
    error: stepError,
  } = useStepDefinition(flowId, stepId);
  const { data: flowMetadata } = useFlowMetadata(flowId);

  const previousStepId =
    flowMetadata?.steps && stepId
      ? (() => {
          const idx = flowMetadata.steps.findIndex(
            (s: { stepId: string }) => s.stepId === stepId,
          );
          return idx > 0 ? flowMetadata.steps[idx - 1].stepId : null;
        })()
      : null;

  const createNewFlow = () => {
    const defaultAttributes: CustomerAttributes = {
      role: "student",
      location: "US",
    };
    determineFlow.mutate(defaultAttributes);
  };

  useEffect(() => {
    if (
      !flowId &&
      user &&
      !isCheckingExistingFlows &&
      !determineFlow.isPending
    ) {
      setIsCheckingExistingFlows(true);
      api
        .getMyFlows()
        .then((flows) => {
          if (flows && flows.length > 0) {
            const mostRecentFlow = flows.sort(
              (a: { updatedAt: string }, b: { updatedAt: string }) =>
                new Date(b.updatedAt).getTime() -
                new Date(a.updatedAt).getTime(),
            )[0];
            setFlowId(mostRecentFlow.flowId);
            if (mostRecentFlow.currentStepId) {
              setStepId(mostRecentFlow.currentStepId);
            }
            localStorage.setItem("current_flow_id", mostRecentFlow.flowId);
          } else {
            const storedFlowId = localStorage.getItem("current_flow_id");
            if (storedFlowId) {
              api
                .getFlowState(storedFlowId)
                .then((state) => {
                  setFlowId(state.flowId);
                  if (state.currentStepId) {
                    setStepId(state.currentStepId);
                  }
                })
                .catch(() => {
                  localStorage.removeItem("current_flow_id");
                  createNewFlow();
                });
            } else {
              createNewFlow();
            }
          }
        })
        .catch(() => {
          const storedFlowId = localStorage.getItem("current_flow_id");
          if (storedFlowId) {
            setFlowId(storedFlowId);
          } else {
            createNewFlow();
          }
        })
        .finally(() => {
          setIsCheckingExistingFlows(false);
        });
    }
  }, [
    flowId,
    user,
    isCheckingExistingFlows,
    determineFlow.isPending,
    determineFlow,
    setFlowId,
    setStepId,
  ]);

  useEffect(() => {
    if (
      !flowId &&
      !determineFlow.isPending &&
      !isCheckingExistingFlows &&
      !user
    ) {
      createNewFlow();
    }
  }, [flowId, determineFlow, isCheckingExistingFlows, user]);

  useEffect(() => {
    if (flowId) {
      localStorage.setItem("current_flow_id", flowId);
    }
  }, [flowId]);

  useEffect(() => {
    if (determineFlow.data && !stepId) {
      setStepId(determineFlow.data.initialStepId);
    }
  }, [determineFlow.data, stepId, setStepId]);

  useEffect(() => {
    if (flowId && !stepId && !isLoadingStep && !determineFlow.isPending) {
      api
        .getFlowState(flowId)
        .then((state) => {
          if (state.currentStepId) {
            setStepId(state.currentStepId);
          }
        })
        .catch(() => {
          setFlowId(null);
        });
    }
  }, [
    flowId,
    stepId,
    setStepId,
    isLoadingStep,
    determineFlow.isPending,
    setFlowId,
  ]);

  useEffect(() => {
    if (stepError && flowId) {
      const errorMessage =
        stepError instanceof Error ? stepError.message : String(stepError);
      if (errorMessage.includes("404") || errorMessage.includes("not found")) {
        setFlowId(null);
      }
    }
  }, [stepError, flowId, setFlowId]);

  if (determineFlow.isPending || !flowId || isCheckingExistingFlows) {
    return (
      <OnboardingLoading
        message={
          isCheckingExistingFlows
            ? "Loading your progress..."
            : "Determining your onboarding flow..."
        }
      />
    );
  }

  if (determineFlow.isError) {
    return (
      <OnboardingFlowError
        error={determineFlow.error}
        onRetry={() => window.location.reload()}
      />
    );
  }

  if (isLoadingStep || !stepDefinition) {
    return <OnboardingStepLoading />;
  }

  return (
    <OnboardingStepView
      flowId={flowId}
      stepDefinition={stepDefinition}
      previousStepId={previousStepId}
      onStepComplete={(nextStepId) => {
        if (nextStepId) {
          setStepId(nextStepId);
          navigate(`/onboarding?flowId=${flowId}&stepId=${nextStepId}`, {
            replace: true,
          });
        } else {
          navigate("/onboarding/complete");
        }
      }}
      onBack={() => {
        if (previousStepId) {
          setStepId(previousStepId);
          navigate(`/onboarding?flowId=${flowId}&stepId=${previousStepId}`, {
            replace: true,
          });
        }
      }}
    />
  );
}

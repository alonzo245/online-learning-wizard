import { getFlowDefinition } from '../config/flows';
import { StepDefinition, StepSubmissionResult } from '../models/step';
import { validateStepData } from './validationService';
import { getFlowState, saveFlowState, FlowState } from '../storage/mockStore';
import { getFlowState as getSQLiteFlowState, saveFlowState as saveSQLiteFlowState } from '../storage/sqliteStore';

// Migration function to update flow states when flow definitions change
function migrateFlowState(flowState: FlowState): FlowState {
  const flowDefinition = getFlowDefinition(flowState.flowTypeId);
  const currentStepIds = flowDefinition.steps.map(s => s.stepId);
  const userCompletedSteps = flowState.completedSteps;
  
  // Find steps that exist in the flow definition but not in user's completed steps
  const missingSteps = currentStepIds.filter(stepId => !userCompletedSteps.includes(stepId));
  
  // Always migrate if there are missing steps OR if current step is not in the flow definition
  const needsMigration = missingSteps.length > 0 || !currentStepIds.includes(flowState.currentStepId);
  
  if (needsMigration) {
    // Build the migrated completed steps list in the correct order
    const migratedCompletedSteps: string[] = [];
    const migratedSubmittedData: Record<string, Record<string, any>> = { ...flowState.submittedData };
    
    // Go through all steps in the current flow definition order
    for (const stepId of currentStepIds) {
      if (userCompletedSteps.includes(stepId)) {
        // User has completed this step - keep it in completed list
        migratedCompletedSteps.push(stepId);
      }
      // If step is missing from user's completed list, don't add it (user needs to complete it)
    }
    
    // Determine the correct current step
    // Find the first step that the user hasn't completed yet
    let newCurrentStepId = flowState.currentStepId;
    
    // Check if user's current step is still valid in the new flow
    if (!currentStepIds.includes(flowState.currentStepId)) {
      // Current step no longer exists - find first incomplete step
      newCurrentStepId = currentStepIds.find(stepId => !migratedCompletedSteps.includes(stepId)) || currentStepIds[0];
    } else {
      const currentStepIndex = currentStepIds.indexOf(flowState.currentStepId);
      const firstIncompleteIndex = currentStepIds.findIndex(stepId => !migratedCompletedSteps.includes(stepId));
      
      // Check if there are incomplete steps before the current step
      if (firstIncompleteIndex !== -1 && firstIncompleteIndex < currentStepIndex) {
        // Redirect to the first incomplete step before current step
        newCurrentStepId = currentStepIds[firstIncompleteIndex];
      } else if (migratedCompletedSteps.includes(flowState.currentStepId)) {
        // Current step is completed - check if there are more steps after it
        const nextStepIndex = currentStepIndex + 1;
        if (nextStepIndex < currentStepIds.length) {
          // There's a next step - move to it (even if it's new)
          newCurrentStepId = currentStepIds[nextStepIndex];
        } else {
          // Current step is the last step and it's completed - find first incomplete step
          if (firstIncompleteIndex !== -1) {
            newCurrentStepId = currentStepIds[firstIncompleteIndex];
          }
        }
      }
    }
    
    return {
      ...flowState,
      completedSteps: migratedCompletedSteps,
      submittedData: migratedSubmittedData,
      currentStepId: newCurrentStepId,
      updatedAt: new Date().toISOString()
    };
  }
  
  return flowState;
}

// Helper to get flow state (try persistent storage first, then in-memory)
function getFlowStateHelper(flowId: string, userId?: number): FlowState | undefined {
  // Try persistent storage first (works even without userId to allow access after logout)
  let state = userId ? getSQLiteFlowState(flowId, userId) : getSQLiteFlowState(flowId);
  if (!state) {
    state = getFlowState(flowId); // Fall back to in-memory
  }
  
  if (state) {
    // Migrate the flow state if needed
    const migratedState = migrateFlowState(state);
    
    // Check if migration changed anything (compare key fields)
    const stateChanged = 
      migratedState.currentStepId !== state.currentStepId ||
      JSON.stringify(migratedState.completedSteps) !== JSON.stringify(state.completedSteps) ||
      migratedState.updatedAt !== state.updatedAt;
    
    // If migration changed the state, save it back
    if (stateChanged) {
      saveFlowStateHelper(flowId, migratedState, userId);
      return migratedState;
    }
    
    return state;
  }
  
  return undefined;
}

// Export migration-aware flow state getter for use in routes
export function getFlowStateWithMigration(flowId: string, userId?: number): FlowState | undefined {
  return getFlowStateHelper(flowId, userId);
}

// Helper to save flow state (try persistent storage first, then in-memory)
function saveFlowStateHelper(flowId: string, state: any, userId?: number) {
  // Always try to save to persistent storage first (works even without userId)
  saveSQLiteFlowState(flowId, state, userId);
  
  // Also save to in-memory as backup
  saveFlowState(flowId, state);
}

export async function getStepDefinition(flowId: string, stepId: string, userId?: number): Promise<StepDefinition> {
  // Get flow state to retrieve flow type ID
  const flowState = getFlowStateHelper(flowId, userId);
    
  if (!flowState) {
    throw new Error(`Flow ${flowId} not found`);
  }

  // Use flow type ID to get flow definition
  const flowDefinition = getFlowDefinition(flowState.flowTypeId);
  const step = flowDefinition.steps.find(s => s.stepId === stepId);
  
  if (!step) {
    throw new Error(`Step ${stepId} not found in flow ${flowId}`);
  }

  // Get existing submitted data to pre-fill
  const submittedData = flowState.submittedData[stepId] || {};

  return {
    ...step,
    submittedData // Include previously submitted data for resume
  };
}

export async function submitStepData(
  flowId: string,
  stepId: string,
  formData: Record<string, any>,
  userId?: number
): Promise<StepSubmissionResult> {
  // Get flow state to retrieve flow type ID
  const flowState = getFlowStateHelper(flowId, userId);
    
  if (!flowState) {
    throw new Error(`Flow ${flowId} not found`);
  }

  // Use flow type ID to get flow definition
  const flowDefinition = getFlowDefinition(flowState.flowTypeId);
  const step = flowDefinition.steps.find(s => s.stepId === stepId);
  
  if (!step) {
    throw new Error(`Step ${stepId} not found in flow ${flowId}`);
  }

  // Validate the submitted data
  const validationResult = validateStepData(step, formData);
  
  if (!validationResult.isValid) {
    return {
      isValid: false,
      errors: validationResult.errors,
      nextStepId: null
    };
  }

  // Update flow state with new submitted data before determining next step
  // This allows next step determination to access all previous step data
  const updatedSubmittedData = { ...flowState.submittedData, [stepId]: formData };

  // Determine next step (pass all submitted data including current step)
  const nextStepId = determineNextStep(flowDefinition, stepId, updatedSubmittedData);

  // Update flow state
  flowState.submittedData[stepId] = formData;
  flowState.currentStepId = nextStepId || stepId;
  
  if (!flowState.completedSteps.includes(stepId)) {
    flowState.completedSteps.push(stepId);
  }

  // Save flow state
  saveFlowStateHelper(flowId, flowState, userId);

  return {
    isValid: true,
    errors: {},
    nextStepId,
    flowState: {
      currentStepId: flowState.currentStepId,
      completedSteps: flowState.completedSteps
    }
  };
}

function determineNextStep(
  flowDefinition: any,
  currentStepId: string,
  allSubmittedData: Record<string, Record<string, any>>
): string | null {
  const currentStepIndex = flowDefinition.steps.findIndex((s: any) => s.stepId === currentStepId);
  
  if (currentStepIndex === -1) {
    return null;
  }

  // Find the next step that should not be skipped
  for (let i = currentStepIndex + 1; i < flowDefinition.steps.length; i++) {
    const nextStep = flowDefinition.steps[i];
    
    // Check if this step should be skipped based on LMS-specific conditional logic
    if (!shouldSkipStep(nextStep.stepId, allSubmittedData, flowDefinition.flowId)) {
      return nextStep.stepId;
    }
  }

  // No more steps - flow complete
  return null;
}

// Helper function to determine if a step should be skipped based on submitted data from all previous steps
function shouldSkipStep(stepId: string, allSubmittedData: Record<string, Record<string, any>>, flowId: string): boolean {
  // Bank account step: skip if teacher selected "free-only" for course intent
  if (stepId === 'bank-account') {
    const courseIntentData = allSubmittedData['course-intent'];
    const courseIntent = courseIntentData?.courseIntent;
    return courseIntent === 'free-only';
  }

  // Payment method step: skip if student hasn't indicated they need paid content
  // This is optional, so we'll show it but make it optional
  // Could be enhanced to check if any courses in catalog are paid
  if (stepId === 'payment-method') {
    // For now, don't skip - let the step handle optional fields
    return false;
  }

  // Payment authorization parent step: only show for minors
  if (stepId === 'payment-authorization-parent' || stepId === 'guardian-payment-authorization') {
    // This step should only appear in minor flows, so don't skip
    return false;
  }

  // Parent consent step: only show for minors (handled by flow selection)
  if (stepId === 'parent-consent' || stepId === 'guardian-consent') {
    // This step should only appear in minor flows, so don't skip
    return false;
  }

  // COPPA acknowledgment: only show if teaching K-12 (handled by field showWhen)
  // Step itself should not be skipped

  return false;
}

import { CustomerAttributes, FlowResult } from '../models/customer';
import { getFlowDefinition } from '../config/flows';
import { generateFlowId, createFlowState as createMockFlowState } from '../storage/mockStore';
import { createFlowState as createSQLiteFlowState } from '../storage/sqliteStore';

export async function determineFlow(attributes: CustomerAttributes, userId?: number): Promise<FlowResult> {
  // Validate required attributes
  if (!attributes.role) {
    throw new Error('role is required');
  }

  // Determine flow based on attributes
  const flowTypeId = getFlowId(attributes);
  const flowDefinition = getFlowDefinition(flowTypeId);
  
  // Generate unique flow instance ID
  const flowInstanceId = generateFlowId();
  const initialStepId = flowDefinition.steps[0].stepId;
  
  // Create flow state: persistent storage for authenticated users, in-memory for unauthenticated
  if (userId) {
    createSQLiteFlowState(flowInstanceId, flowTypeId, initialStepId, userId);
  } else {
    createMockFlowState(flowInstanceId, flowTypeId, initialStepId);
  }
  
  return {
    flowId: flowInstanceId,
    initialStepId,
    flowMetadata: {
      name: flowDefinition.name,
      description: flowDefinition.description,
      totalSteps: flowDefinition.steps.length
    }
  };
}

function getFlowId(attributes: CustomerAttributes): string {
  const { role, location, isMinor } = attributes;

  // Partner flows take precedence (for future SSO/integration support)
  if (attributes.partnerId) {
    // For now, fall through to role-based flows
    // In the future, could return `partner-${attributes.partnerId}` if partner-specific flows exist
  }

  // Teacher flows
  if (role === 'teacher') {
    return location === 'US' ? 'teacher-us' : 'teacher-non-us';
  }

  // Student flows
  if (role === 'student') {
    if (location === 'US') {
      return isMinor ? 'student-us-minor' : 'student-us-adult';
    } else {
      return isMinor ? 'student-non-us-minor' : 'student-non-us-adult';
    }
  }

  // Admin flow
  if (role === 'admin') {
    return 'admin-institution';
  }

  // Guest flow
  if (role === 'guest') {
    return 'guest-trial';
  }

  // Returning user flow (handled separately, but fallback)
  return 'returning-user';
}

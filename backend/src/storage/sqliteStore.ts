import { db } from '../db/database';
import { FlowState } from './mockStore';

export interface FlowStateWithUserId extends FlowState {
  userId?: number;
}

export function createFlowState(flowId: string, flowTypeId: string, initialStepId: string, userId?: number): FlowState {
  const now = new Date().toISOString();
  
  if (userId) {
    // Store in JSON file database
    db.flowSessions.create({
      user_id: userId,
      flow_id: flowId,
      flow_type_id: flowTypeId,
      current_step_id: initialStepId,
      completed_steps: JSON.stringify([]),
      submitted_data: JSON.stringify({}),
      created_at: now,
      updated_at: now,
    });
  }

  return {
    flowId,
    flowTypeId,
    currentStepId: initialStepId,
    completedSteps: [],
    submittedData: {},
    createdAt: now,
    updatedAt: now,
  };
}

export function getFlowState(flowId: string, userId?: number): FlowState | undefined {
  // Try to get from JSON file database (works even without userId to allow access after logout)
  const row = db.flowSessions.findByFlowId(flowId, userId);

  if (row) {
    return {
      flowId: row.flow_id,
      flowTypeId: row.flow_type_id,
      currentStepId: row.current_step_id,
      completedSteps: JSON.parse(row.completed_steps || '[]'),
      submittedData: JSON.parse(row.submitted_data || '{}'),
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }
  return undefined;
}

export function saveFlowState(flowId: string, state: FlowState, userId?: number): void {
  if (userId) {
    // Update in JSON file database (try with userId first, then by flowId only)
    const updated = db.flowSessions.update(flowId, userId, {
      current_step_id: state.currentStepId,
      completed_steps: JSON.stringify(state.completedSteps),
      submitted_data: JSON.stringify(state.submittedData),
    });
    
    // If update failed, try updating by flowId only (for cases where user logged out)
    if (!updated) {
      db.flowSessions.updateByFlowId(flowId, {
        user_id: userId, // Re-associate with current user
        current_step_id: state.currentStepId,
        completed_steps: JSON.stringify(state.completedSteps),
        submitted_data: JSON.stringify(state.submittedData),
      });
    }
  } else {
    // Try to update by flowId only (for cases where flow exists but user logged out)
    db.flowSessions.updateByFlowId(flowId, {
      current_step_id: state.currentStepId,
      completed_steps: JSON.stringify(state.completedSteps),
      submitted_data: JSON.stringify(state.submittedData),
    });
  }
}

export function deleteFlowState(flowId: string, userId?: number): boolean {
  if (userId) {
    return db.flowSessions.delete(flowId, userId);
  }
  return false;
}

export function getAllFlowStates(userId?: number): FlowState[] {
  if (userId) {
    const rows = db.flowSessions.findByUserId(userId);
    return rows.map(row => ({
      flowId: row.flow_id,
      flowTypeId: row.flow_type_id,
      currentStepId: row.current_step_id,
      completedSteps: JSON.parse(row.completed_steps || '[]'),
      submittedData: JSON.parse(row.submitted_data || '{}'),
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  }
  return [];
}

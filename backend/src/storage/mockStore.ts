import { v4 as uuidv4 } from 'uuid';

export interface FlowState {
  flowId: string;
  flowTypeId: string; // Flow type ID (e.g., "individual-us") to look up flow definition
  currentStepId: string;
  completedSteps: string[];
  submittedData: Record<string, Record<string, any>>;
  createdAt: string;
  updatedAt: string;
}

// In-memory store
const flowStates: Map<string, FlowState> = new Map();

export function createFlowState(flowId: string, flowTypeId: string, initialStepId: string): FlowState {
  const state: FlowState = {
    flowId,
    flowTypeId,
    currentStepId: initialStepId,
    completedSteps: [],
    submittedData: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  flowStates.set(flowId, state);
  return state;
}

export function getFlowState(flowId: string): FlowState | undefined {
  return flowStates.get(flowId);
}

export function saveFlowState(flowId: string, state: FlowState): void {
  state.updatedAt = new Date().toISOString();
  flowStates.set(flowId, state);
}

export function deleteFlowState(flowId: string): boolean {
  return flowStates.delete(flowId);
}

export function getAllFlowStates(): FlowState[] {
  return Array.from(flowStates.values());
}

// Generate a unique flow ID
export function generateFlowId(): string {
  return uuidv4();
}

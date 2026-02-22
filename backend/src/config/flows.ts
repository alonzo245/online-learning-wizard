import { FlowDefinition } from '../models/flow';
import { teacherUSFlow } from './flows/teacherUS';
import { teacherNonUSFlow } from './flows/teacherNonUS';
import { studentUSAdultFlow } from './flows/studentUSAdult';
import { studentUSMinorFlow } from './flows/studentUSMinor';
import { studentNonUSAdultFlow } from './flows/studentNonUSAdult';
import { studentNonUSMinorFlow } from './flows/studentNonUSMinor';
import { adminInstitutionFlow } from './flows/adminInstitution';
import { guestTrialFlow } from './flows/guestTrial';
import { returningUserFlow } from './flows/returningUser';

// Flow registry
const flows: Record<string, FlowDefinition> = {
  'teacher-us': teacherUSFlow,
  'teacher-non-us': teacherNonUSFlow,
  'student-us-adult': studentUSAdultFlow,
  'student-us-minor': studentUSMinorFlow,
  'student-non-us-adult': studentNonUSAdultFlow,
  'student-non-us-minor': studentNonUSMinorFlow,
  'admin-institution': adminInstitutionFlow,
  'guest-trial': guestTrialFlow,
  'returning-user': returningUserFlow
};

export function getFlowDefinition(flowId: string): FlowDefinition {
  const flow = flows[flowId];
  if (!flow) {
    throw new Error(`Flow ${flowId} not found`);
  }
  return flow;
}

export function getAllFlowIds(): string[] {
  return Object.keys(flows);
}

// Re-export flows for convenience
export { teacherUSFlow } from './flows/teacherUS';
export { teacherNonUSFlow } from './flows/teacherNonUS';
export { studentUSAdultFlow } from './flows/studentUSAdult';
export { studentUSMinorFlow } from './flows/studentUSMinor';
export { studentNonUSAdultFlow } from './flows/studentNonUSAdult';
export { studentNonUSMinorFlow } from './flows/studentNonUSMinor';
export { adminInstitutionFlow } from './flows/adminInstitution';
export { guestTrialFlow } from './flows/guestTrial';
export { returningUserFlow } from './flows/returningUser';

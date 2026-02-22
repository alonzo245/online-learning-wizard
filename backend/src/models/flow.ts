import { StepDefinition } from './step';

export interface FlowDefinition {
  flowId: string;
  name: string;
  description: string;
  steps: StepDefinition[];
}

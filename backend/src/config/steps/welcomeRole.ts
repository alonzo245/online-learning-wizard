import type { StepDefinition } from '../../models/step';
import { ROLE_OPTIONS } from '../constants';

export const welcomeRoleStep: StepDefinition = {
  stepId: 'welcome-role',
  name: 'Welcome & Role Confirmation',
  description: 'Welcome to the LMS platform and confirm your role',
  requiredFields: [
    {
      fieldId: 'role',
      type: 'select',
      label: 'I am a',
      required: true,
      options: ROLE_OPTIONS,
    },
  ],
};

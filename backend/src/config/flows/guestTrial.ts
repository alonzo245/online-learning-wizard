import { FlowDefinition } from '../../models/flow';
import {
  ROLE_OPTIONS,
  YES_NO_OPTIONS
} from '../constants';

export const guestTrialFlow: FlowDefinition = {
  flowId: 'guest-trial',
  name: 'Guest / Trial User Onboarding',
  description: 'Minimal onboarding flow for guest/trial users',
  steps: [
    {
      stepId: 'minimal-account',
      name: 'Minimal Account Creation',
      description: 'Create a minimal account to get started',
      requiredFields: [
        {
          fieldId: 'email',
          type: 'email',
          label: 'Email Address',
          placeholder: 'guest@example.com',
          required: true
        },
        {
          fieldId: 'password',
          type: 'text',
          label: 'Password',
          placeholder: 'Enter password',
          required: true,
          minLength: 6,
          helpText: 'Password must be at least 6 characters'
        }
      ]
    },
    {
      stepId: 'sample-course-access',
      name: 'Sample Course Access',
      description: 'Access a sample course to explore the platform',
      requiredFields: [
        {
          fieldId: 'sampleCourseAcknowledgment',
          type: 'checkbox',
          label: 'I understand this is a sample course',
          required: true,
          helpText: 'You will have access to a sample course to explore features'
        }
      ]
    },
    {
      stepId: 'feature-limitations',
      name: 'Feature Limitations',
      description: 'Review feature limitations for trial accounts',
      requiredFields: [
        {
          fieldId: 'limitationsAcknowledgment',
          type: 'checkbox',
          label: 'I understand the trial limitations',
          required: true,
          helpText: 'Trial accounts have limited features. Upgrade to unlock full functionality.'
        }
      ]
    },
    {
      stepId: 'upgrade-prompt',
      name: 'Upgrade Prompt',
      description: 'Convert to student or teacher account',
      requiredFields: [
        {
          fieldId: 'convertToRole',
          type: 'select',
          label: 'Convert to',
          required: false,
          options: [
            { value: 'student', label: 'Student Account' },
            { value: 'teacher', label: 'Teacher Account' },
            { value: 'later', label: 'Continue as Guest' }
          ],
          helpText: 'Would you like to convert to a full account now or continue as a guest?'
        }
      ]
    }
  ]
};

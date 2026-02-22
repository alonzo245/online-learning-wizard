import { FlowDefinition } from '../../models/flow';
import {
  LEARNING_CONTEXT_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  YES_NO_OPTIONS
} from '../constants';
import {
  welcomeRoleStep,
  locationConfirmationStep,
  createAgeConfirmationStep,
} from '../steps';

export const studentUSAdultFlow: FlowDefinition = {
  flowId: 'student-us-adult',
  name: 'US Student (18+) Onboarding',
  description: 'Onboarding flow for US students age 18 and older',
  steps: [
    welcomeRoleStep,
    locationConfirmationStep,
    createAgeConfirmationStep({
      description: 'Enter your date of birth (must be 18+)',
      helpText: 'You must be 18 or older to continue',
    }),
    {
      stepId: 'basic-profile',
      name: 'Basic Profile',
      description: 'Tell us about yourself',
      requiredFields: [
        {
          fieldId: 'fullName',
          type: 'text',
          label: 'Full Name',
          placeholder: 'Jane Doe',
          required: true,
          minLength: 2,
          maxLength: 100
        },
        {
          fieldId: 'schoolInstitution',
          type: 'text',
          label: 'School / Institution',
          placeholder: 'Example High School',
          required: false
        },
        {
          fieldId: 'gradeProgram',
          type: 'text',
          label: 'Grade or Program',
          placeholder: '12th Grade or Computer Science',
          required: false
        }
      ]
    },
    {
      stepId: 'learning-context',
      name: 'Learning Context',
      description: 'Tell us about your learning context',
      requiredFields: [
        {
          fieldId: 'learningContext',
          type: 'select',
          label: 'Learning Context',
          required: true,
          options: LEARNING_CONTEXT_OPTIONS
        }
      ]
    },
    {
      stepId: 'course-access',
      name: 'Course Access',
      description: 'How would you like to access courses?',
      requiredFields: [
        {
          fieldId: 'courseAccessMethod',
          type: 'select',
          label: 'Course Access Method',
          required: true,
          options: [
            { value: 'class-code', label: 'Enter Class Code' },
            { value: 'invitation', label: 'Accept Invitation' },
            { value: 'browse', label: 'Browse Catalog' }
          ]
        },
        {
          fieldId: 'classCode',
          type: 'text',
          label: 'Class Code',
          placeholder: 'ABC123',
          required: false,
          showWhen: { field: 'courseAccessMethod', value: 'class-code' }
        }
      ]
    },
    {
      stepId: 'payment-method',
      name: 'Payment Method',
      description: 'Set up payment method (only if paid content exists)',
      requiredFields: [
        {
          fieldId: 'paymentMethod',
          type: 'select',
          label: 'Payment Method',
          required: false,
          options: PAYMENT_METHOD_OPTIONS,
          helpText: 'Optional - only needed if you plan to purchase paid courses'
        },
        {
          fieldId: 'zipCode',
          type: 'text',
          label: 'ZIP Code',
          placeholder: '10001',
          required: false,
          pattern: '^\\d{5}(-\\d{4})?$',
          showWhen: { field: 'paymentMethod', value: 'card' }
        },
        {
          fieldId: 'savePaymentPreference',
          type: 'select',
          label: 'Save Payment Preference',
          required: false,
          options: YES_NO_OPTIONS,
          showWhen: { field: 'paymentMethod', value: 'card' }
        }
      ]
    },
    {
      stepId: 'preferences',
      name: 'Preferences',
      description: 'Set your preferences',
      requiredFields: [
        {
          fieldId: 'notifications',
          type: 'select',
          label: 'Email Notifications',
          required: false,
          options: [
            { value: 'all', label: 'All notifications' },
            { value: 'important', label: 'Important only' },
            { value: 'none', label: 'No notifications' }
          ]
        },
        {
          fieldId: 'accessibilityOptions',
          type: 'checkbox',
          label: 'Enable Accessibility Options',
          required: false,
          helpText: 'Enable screen reader support and keyboard navigation'
        },
        {
          fieldId: 'calendarSync',
          type: 'select',
          label: 'Calendar Sync',
          required: false,
          options: YES_NO_OPTIONS,
          helpText: 'Sync assignments and due dates with your calendar?'
        }
      ]
    },
    {
      stepId: 'student-tour',
      name: 'Student Product Tour',
      description: 'Welcome! Let\'s take a quick tour',
      requiredFields: [
        {
          fieldId: 'tourCompleted',
          type: 'checkbox',
          label: 'I have completed the product tour',
          required: false,
          helpText: 'Take a tour of the dashboard, assignments, and grades'
        }
      ]
    }
  ]
};

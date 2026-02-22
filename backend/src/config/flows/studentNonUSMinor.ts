import { FlowDefinition } from '../../models/flow';
import {
  LEARNING_CONTEXT_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  TIMEZONE_OPTIONS,
  CURRENCY_OPTIONS,
  LANGUAGE_OPTIONS
} from '../constants';
import {
  welcomeRoleStep,
  locationConfirmationStep,
  ageConfirmationStep,
} from '../steps';

export const studentNonUSMinorFlow: FlowDefinition = {
  flowId: 'student-non-us-minor',
  name: 'Non-US Student (Under 18) Onboarding',
  description: 'Onboarding flow for students outside the US under 18 (requires guardian consent)',
  steps: [
    welcomeRoleStep,
    locationConfirmationStep,
    ageConfirmationStep,
    {
      stepId: 'profile',
      name: 'Profile',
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
          fieldId: 'institution',
          type: 'text',
          label: 'Institution',
          placeholder: 'Example School',
          required: false
        }
      ]
    },
    {
      stepId: 'guardian-consent',
      name: 'Guardian Consent',
      description: 'Guardian consent is required for students under 18',
      requiredFields: [
        {
          fieldId: 'guardianEmail',
          type: 'email',
          label: 'Guardian Email',
          placeholder: 'guardian@example.com',
          required: true,
          helpText: 'We will send a consent form to this email address'
        },
        {
          fieldId: 'guardianName',
          type: 'text',
          label: 'Guardian Name',
          placeholder: 'Guardian Name',
          required: true
        },
        {
          fieldId: 'consentConfirmation',
          type: 'checkbox',
          label: 'I confirm that I have obtained guardian consent',
          required: true,
          helpText: 'Guardian will receive an email to complete consent'
        }
      ]
    },
    {
      stepId: 'guardian-payment-authorization',
      name: 'Guardian Payment Authorization',
      description: 'Guardian must set up payment method if needed',
      requiredFields: [
        {
          fieldId: 'guardianPaymentMethod',
          type: 'select',
          label: 'Payment Method',
          required: false,
          options: PAYMENT_METHOD_OPTIONS,
          helpText: 'Guardian payment method (student cannot edit billing)'
        },
        {
          fieldId: 'billingRestrictionAcknowledgment',
          type: 'checkbox',
          label: 'I understand that billing is restricted to guardian',
          required: true,
          helpText: 'Students under 18 cannot modify payment settings'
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
      stepId: 'course-enrollment',
      name: 'Course Enrollment',
      description: 'Join your courses',
      requiredFields: [
        {
          fieldId: 'courseAccessMethod',
          type: 'select',
          label: 'Course Access Method',
          required: true,
          options: [
            { value: 'class-code', label: 'Enter Class Code' },
            { value: 'invitation', label: 'Accept Invitation' }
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

import { FlowDefinition } from '../../models/flow';
import {
  LEARNING_CONTEXT_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  YES_NO_OPTIONS
} from '../constants';
import {
  welcomeRoleStep,
  locationConfirmationStep,
  ageConfirmationStep,
} from '../steps';

export const studentUSMinorFlow: FlowDefinition = {
  flowId: 'student-us-minor',
  name: 'US Student (Under 18) Onboarding',
  description: 'Onboarding flow for US students under 18 (requires parent consent)',
  steps: [
    welcomeRoleStep,
    locationConfirmationStep,
    ageConfirmationStep,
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
          placeholder: 'Example Middle School',
          required: false
        },
        {
          fieldId: 'gradeProgram',
          type: 'text',
          label: 'Grade or Program',
          placeholder: '8th Grade',
          required: false
        }
      ]
    },
    {
      stepId: 'parent-consent',
      name: 'Parent/Guardian Consent',
      description: 'Parent or guardian consent is required for students under 18',
      requiredFields: [
        {
          fieldId: 'parentEmail',
          type: 'email',
          label: 'Parent/Guardian Email',
          placeholder: 'parent@example.com',
          required: true,
          helpText: 'We will send a consent form to this email address'
        },
        {
          fieldId: 'parentName',
          type: 'text',
          label: 'Parent/Guardian Name',
          placeholder: 'Parent Name',
          required: true
        },
        {
          fieldId: 'consentConfirmation',
          type: 'checkbox',
          label: 'I confirm that I have obtained parent/guardian consent',
          required: true,
          helpText: 'Parent/guardian will receive an email to complete consent'
        }
      ]
    },
    {
      stepId: 'payment-authorization-parent',
      name: 'Payment Authorization (Parent)',
      description: 'Parent/guardian must set up payment method',
      requiredFields: [
        {
          fieldId: 'parentPaymentMethod',
          type: 'select',
          label: 'Payment Method',
          required: false,
          options: PAYMENT_METHOD_OPTIONS,
          helpText: 'Parent/guardian payment method (student cannot edit billing)'
        },
        {
          fieldId: 'parentZipCode',
          type: 'text',
          label: 'ZIP Code',
          placeholder: '10001',
          required: false,
          pattern: '^\\d{5}(-\\d{4})?$',
          showWhen: { field: 'parentPaymentMethod', value: 'card' }
        },
        {
          fieldId: 'billingRestrictionAcknowledgment',
          type: 'checkbox',
          label: 'I understand that billing is restricted to parent/guardian',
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

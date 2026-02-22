import { FlowDefinition } from '../../models/flow';
import {
  COUNTRIES,
  LEARNING_CONTEXT_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  TIMEZONE_OPTIONS,
  CURRENCY_OPTIONS,
  LANGUAGE_OPTIONS,
  YES_NO_OPTIONS
} from '../constants';
import {
  welcomeRoleStep,
  locationConfirmationStep,
  createAgeConfirmationStep,
} from '../steps';

export const studentNonUSAdultFlow: FlowDefinition = {
  flowId: 'student-non-us-adult',
  name: 'Non-US Student (18+) Onboarding',
  description: 'Onboarding flow for students outside the US age 18 and older',
  steps: [
    welcomeRoleStep,
    locationConfirmationStep,
    createAgeConfirmationStep({
      description: 'Enter your date of birth (must be 18+)',
      helpText: 'You must be 18 or older to continue',
    }),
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
          placeholder: 'Example University',
          required: false
        }
      ]
    },
    {
      stepId: 'localization',
      name: 'Localization',
      description: 'Set your localization preferences',
      requiredFields: [
        {
          fieldId: 'language',
          type: 'select',
          label: 'Language',
          required: true,
          options: LANGUAGE_OPTIONS
        },
        {
          fieldId: 'timeZone',
          type: 'select',
          label: 'Time Zone',
          required: true,
          options: TIMEZONE_OPTIONS
        },
        {
          fieldId: 'currency',
          type: 'select',
          label: 'Currency',
          required: true,
          options: CURRENCY_OPTIONS
        }
      ]
    },
    {
      stepId: 'gdpr-age-consent',
      name: 'GDPR & Age Consent',
      description: 'Review and acknowledge GDPR and age requirements',
      requiredFields: [
        {
          fieldId: 'gdprConsent',
          type: 'checkbox',
          label: 'GDPR Consent',
          required: true,
          helpText: 'I consent to GDPR (General Data Protection Regulation) requirements'
        },
        {
          fieldId: 'ageConsent',
          type: 'checkbox',
          label: 'Age Confirmation',
          required: true,
          helpText: 'I confirm that I am 18 years or older'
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
            { value: 'self-enroll', label: 'Self-Enroll' }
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
      description: 'Set up payment method (optional)',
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
          fieldId: 'localPaymentMethod',
          type: 'text',
          label: 'Local Payment Method',
          placeholder: 'Bank transfer, etc.',
          required: false,
          showWhen: { field: 'paymentMethod', value: 'other' }
        },
        {
          fieldId: 'billingCountry',
          type: 'select',
          label: 'Billing Country',
          required: false,
          options: COUNTRIES,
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

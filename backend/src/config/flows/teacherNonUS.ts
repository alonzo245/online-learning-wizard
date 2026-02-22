import { FlowDefinition } from '../../models/flow';
import {
  TERMS_ACCEPTANCE_OPTIONS,
  TEACHING_CONTEXT_OPTIONS,
  SUBJECT_OPTIONS,
  GRADE_LEVEL_OPTIONS,
  COMPLIANCE_OPTIONS,
  COURSE_INTENT_OPTIONS,
  GRADING_SYSTEM_OPTIONS,
  PAYOUT_METHOD_OPTIONS_NON_US,
  STUDENT_ACCESS_OPTIONS,
  YES_NO_OPTIONS,
  TIMEZONE_OPTIONS,
  DATE_FORMAT_OPTIONS,
  CURRENCY_OPTIONS,
  LANGUAGE_OPTIONS
} from '../constants';
import {
  welcomeRoleStep,
  locationConfirmationStep,
  createAgeConfirmationStep,
} from '../steps';

export const teacherNonUSFlow: FlowDefinition = {
  flowId: 'teacher-non-us',
  name: 'Non-US Teacher Onboarding',
  description: 'Onboarding flow for teachers outside the United States',
  steps: [
    welcomeRoleStep,
    locationConfirmationStep,
    createAgeConfirmationStep({ helpText: 'You must be 18 or older to teach' }),
    {
      stepId: 'personal-profile',
      name: 'Personal Profile',
      description: 'Tell us about yourself',
      requiredFields: [
        {
          fieldId: 'fullName',
          type: 'text',
          label: 'Full Name',
          placeholder: 'John Doe',
          required: true,
          minLength: 2,
          maxLength: 100
        },
        {
          fieldId: 'institution',
          type: 'text',
          label: 'Institution',
          placeholder: 'Example University',
          required: true
        },
        {
          fieldId: 'teachingLanguage',
          type: 'select',
          label: 'Teaching Language',
          required: true,
          options: LANGUAGE_OPTIONS
        }
      ]
    },
    {
      stepId: 'time-localization',
      name: 'Time & Localization',
      description: 'Set your time zone and localization preferences',
      requiredFields: [
        {
          fieldId: 'timeZone',
          type: 'select',
          label: 'Time Zone',
          required: true,
          options: TIMEZONE_OPTIONS
        },
        {
          fieldId: 'dateFormat',
          type: 'select',
          label: 'Date Format',
          required: true,
          options: DATE_FORMAT_OPTIONS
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
      stepId: 'teaching-context',
      name: 'Teaching Context',
      description: 'Tell us about your teaching context',
      requiredFields: [
        {
          fieldId: 'teachingContext',
          type: 'select',
          label: 'Teaching Context',
          required: true,
          options: TEACHING_CONTEXT_OPTIONS
        },
        {
          fieldId: 'assessmentType',
          type: 'select',
          label: 'Assessment Type',
          required: false,
          options: [
            { value: 'exam-based', label: 'Exam-based' },
            { value: 'continuous', label: 'Continuous Assessment' }
          ]
        }
      ]
    },
    {
      stepId: 'compliance',
      name: 'Compliance',
      description: 'Review and acknowledge compliance requirements',
      requiredFields: [
        {
          fieldId: 'gdprConsent',
          type: 'checkbox',
          label: 'GDPR Consent',
          required: true,
          helpText: 'I consent to GDPR (General Data Protection Regulation) requirements'
        },
        {
          fieldId: 'dataResidencyNotice',
          type: 'checkbox',
          label: 'Data Residency Notice',
          required: true,
          helpText: 'I acknowledge data residency requirements for my region'
        }
      ]
    },
    {
      stepId: 'course-setup',
      name: 'Course Setup',
      description: 'Set up your first course',
      requiredFields: [
        {
          fieldId: 'createFirstCourse',
          type: 'select',
          label: 'Create First Course',
          required: false,
          options: YES_NO_OPTIONS,
          helpText: 'Would you like to create your first course now? (Optional)'
        },
        {
          fieldId: 'gradingSystem',
          type: 'select',
          label: 'Grading System',
          required: false,
          options: GRADING_SYSTEM_OPTIONS,
          showWhen: { field: 'createFirstCourse', value: 'yes' },
          helpText: 'Select your preferred grading system'
        }
      ]
    },
    {
      stepId: 'bank-account',
      name: 'Payout Account Setup',
      description: 'Set up your payout account for paid courses',
      requiredFields: [
        {
          fieldId: 'payoutMethod',
          type: 'select',
          label: 'Payout Method',
          required: true,
          options: PAYOUT_METHOD_OPTIONS_NON_US,
          showWhen: { field: 'courseIntent', value: 'paid-now' },
          helpText: 'How would you like to receive payments?'
        },
        {
          fieldId: 'iban',
          type: 'text',
          label: 'IBAN',
          placeholder: 'GB82 WEST 1234 5698 7654 32',
          required: true,
          showWhen: { field: 'payoutMethod', value: 'iban' }
        },
        {
          fieldId: 'swift',
          type: 'text',
          label: 'SWIFT Code',
          placeholder: 'CHASUS33',
          required: true,
          showWhen: { field: 'payoutMethod', value: 'swift' }
        },
        {
          fieldId: 'accountHolder',
          type: 'text',
          label: 'Account Holder Name',
          placeholder: 'John Doe',
          required: true,
          showWhen: { field: 'courseIntent', value: 'paid-now' }
        },
        {
          fieldId: 'vatNumber',
          type: 'text',
          label: 'VAT Number (Optional)',
          placeholder: 'VAT123456789',
          required: false,
          showWhen: { field: 'courseIntent', value: 'paid-now' }
        },
        {
          fieldId: 'payoutSchedule',
          type: 'select',
          label: 'Payout Schedule',
          required: false,
          options: [
            { value: 'weekly', label: 'Weekly' },
            { value: 'bi-weekly', label: 'Bi-weekly' },
            { value: 'monthly', label: 'Monthly' }
          ],
          showWhen: { field: 'courseIntent', value: 'paid-now' }
        }
      ]
    },
    {
      stepId: 'student-access',
      name: 'Student Access',
      description: 'Configure how students will access your courses',
      requiredFields: [
        {
          fieldId: 'studentAccessMethod',
          type: 'select',
          label: 'Student Access Method',
          required: true,
          options: STUDENT_ACCESS_OPTIONS
        },
        {
          fieldId: 'enrollmentApproval',
          type: 'select',
          label: 'Enrollment Approval Required',
          required: false,
          options: YES_NO_OPTIONS,
          helpText: 'Require approval before students can enroll?'
        }
      ]
    },
    {
      stepId: 'teacher-tour',
      name: 'Teacher Product Tour',
      description: 'Welcome! Let\'s take a quick tour of the platform',
      requiredFields: [
        {
          fieldId: 'tourCompleted',
          type: 'checkbox',
          label: 'I have completed the product tour',
          required: false,
          helpText: 'Take a tour of the dashboard, course editor, gradebook, and earnings tab'
        }
      ]
    }
  ]
};

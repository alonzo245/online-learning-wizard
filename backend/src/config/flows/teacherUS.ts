import { FlowDefinition } from '../../models/flow';
import {
  TERMS_ACCEPTANCE_OPTIONS,
  TEACHING_CONTEXT_OPTIONS,
  SUBJECT_OPTIONS,
  GRADE_LEVEL_OPTIONS,
  COMPLIANCE_OPTIONS,
  COURSE_INTENT_OPTIONS,
  GRADING_SYSTEM_OPTIONS,
  PAYOUT_METHOD_OPTIONS_US,
  STUDENT_ACCESS_OPTIONS,
  YES_NO_OPTIONS
} from '../constants';
import {
  welcomeRoleStep,
  locationConfirmationStep,
  createAgeConfirmationStep,
} from '../steps';

export const teacherUSFlow: FlowDefinition = {
  flowId: 'teacher-us',
  name: 'US Teacher Onboarding',
  description: 'Onboarding flow for US teachers (free or paid courses)',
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
          fieldId: 'schoolOrganization',
          type: 'text',
          label: 'School / Organization',
          placeholder: 'Example High School',
          required: true
        },
        {
          fieldId: 'subjects',
          type: 'select',
          label: 'Subjects You Teach',
          required: true,
          options: SUBJECT_OPTIONS,
          helpText: 'Select your primary subject area'
        },
        {
          fieldId: 'gradeLevels',
          type: 'select',
          label: 'Grade Levels',
          required: true,
          options: GRADE_LEVEL_OPTIONS,
          helpText: 'Select the grade levels you teach'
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
        }
      ]
    },
    {
      stepId: 'compliance-acknowledgments',
      name: 'Compliance Acknowledgments',
      description: 'Review and acknowledge compliance requirements',
      requiredFields: [
        {
          fieldId: 'ferpaAcknowledgment',
          type: 'checkbox',
          label: 'FERPA Compliance',
          required: true,
          helpText: 'I acknowledge FERPA (Family Educational Rights and Privacy Act) requirements'
        },
        {
          fieldId: 'coppaAcknowledgment',
          type: 'checkbox',
          label: 'COPPA Compliance',
          required: false,
          helpText: 'I acknowledge COPPA requirements (required if teaching minors)',
          showWhen: { field: 'teachingContext', value: 'k12' }
        },
        {
          fieldId: 'accessibilityAcknowledgment',
          type: 'checkbox',
          label: 'Accessibility Notice',
          required: true,
          helpText: 'I acknowledge accessibility requirements for educational content'
        }
      ]
    },
    {
      stepId: 'course-intent',
      name: 'Course Intent',
      description: 'Will you offer free or paid courses?',
      requiredFields: [
        {
          fieldId: 'courseIntent',
          type: 'select',
          label: 'Course Intent',
          required: true,
          options: COURSE_INTENT_OPTIONS,
          helpText: 'Choose whether you plan to offer free courses only or paid courses'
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
          fieldId: 'courseTemplate',
          type: 'select',
          label: 'Course Template',
          required: false,
          options: [
            { value: 'blank', label: 'Blank Course' },
            { value: 'standard', label: 'Standard Template' },
            { value: 'flipped', label: 'Flipped Classroom' },
            { value: 'project-based', label: 'Project-Based Learning' }
          ],
          showWhen: { field: 'createFirstCourse', value: 'yes' }
        },
        {
          fieldId: 'gradingScale',
          type: 'select',
          label: 'Grading Scale',
          required: false,
          options: GRADING_SYSTEM_OPTIONS.filter(opt => opt.value === 'a-f' || opt.value === 'percentage'),
          showWhen: { field: 'createFirstCourse', value: 'yes' },
          helpText: 'US grading scale (A-F or Percentage)'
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
          options: PAYOUT_METHOD_OPTIONS_US,
          showWhen: { field: 'courseIntent', value: 'paid-now' },
          helpText: 'How would you like to receive payments?'
        },
        {
          fieldId: 'routingNumber',
          type: 'text',
          label: 'Routing Number',
          placeholder: '123456789',
          required: true,
          pattern: '^\\d{9}$',
          showWhen: { field: 'payoutMethod', value: 'ach' },
          helpText: '9-digit routing number'
        },
        {
          fieldId: 'accountNumber',
          type: 'text',
          label: 'Account Number',
          placeholder: '1234567890',
          required: true,
          showWhen: { field: 'payoutMethod', value: 'ach' }
        },
        {
          fieldId: 'accountHolderName',
          type: 'text',
          label: 'Account Holder Name',
          placeholder: 'John Doe',
          required: true,
          showWhen: { field: 'courseIntent', value: 'paid-now' }
        },
        {
          fieldId: 'w9Acknowledgment',
          type: 'checkbox',
          label: 'W-9 Acknowledgment',
          required: true,
          showWhen: { field: 'courseIntent', value: 'paid-now' },
          helpText: 'I acknowledge that I will need to complete a W-9 form for tax purposes'
        },
        {
          fieldId: 'payoutFrequency',
          type: 'select',
          label: 'Payout Frequency',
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
      stepId: 'student-access-setup',
      name: 'Student Access Setup',
      description: 'Configure how students will access your courses',
      requiredFields: [
        {
          fieldId: 'studentAccessMethod',
          type: 'select',
          label: 'Student Access Method',
          required: true,
          options: STUDENT_ACCESS_OPTIONS,
          helpText: 'How will students join your courses?'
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

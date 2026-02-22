import { FlowDefinition } from '../../models/flow';
import {
  COUNTRIES,
  ROLE_OPTIONS,
  ORGANIZATION_TYPE_OPTIONS,
  BILLING_MODEL_OPTIONS,
  YES_NO_OPTIONS
} from '../constants';

export const adminInstitutionFlow: FlowDefinition = {
  flowId: 'admin-institution',
  name: 'Institution Admin Onboarding',
  description: 'Onboarding flow for institution administrators',
  steps: [
    {
      stepId: 'welcome-role',
      name: 'Welcome & Role Confirmation',
      description: 'Welcome to the LMS platform and confirm your role',
      requiredFields: [
        {
          fieldId: 'role',
          type: 'select',
          label: 'I am a',
          required: true,
          options: ROLE_OPTIONS.filter(opt => opt.value === 'admin')
        }
      ]
    },
    {
      stepId: 'organization-setup',
      name: 'Organization Setup',
      description: 'Set up your organization',
      requiredFields: [
        {
          fieldId: 'organizationName',
          type: 'text',
          label: 'Organization Name',
          placeholder: 'Example School District',
          required: true,
          minLength: 2,
          maxLength: 200
        },
        {
          fieldId: 'organizationType',
          type: 'select',
          label: 'Organization Type',
          required: true,
          options: ORGANIZATION_TYPE_OPTIONS
        },
        {
          fieldId: 'country',
          type: 'select',
          label: 'Country',
          required: true,
          options: COUNTRIES
        }
      ]
    },
    {
      stepId: 'billing-model',
      name: 'Billing Model',
      description: 'Choose your billing model',
      requiredFields: [
        {
          fieldId: 'billingModel',
          type: 'select',
          label: 'Billing Model',
          required: true,
          options: BILLING_MODEL_OPTIONS,
          helpText: 'How will your institution handle billing?'
        }
      ]
    },
    {
      stepId: 'user-provisioning',
      name: 'User Provisioning',
      description: 'Set up user provisioning methods',
      requiredFields: [
        {
          fieldId: 'provisioningMethod',
          type: 'select',
          label: 'User Provisioning Method',
          required: true,
          options: [
            { value: 'bulk-upload', label: 'Bulk Upload' },
            { value: 'sso', label: 'SSO Setup' },
            { value: 'manual', label: 'Manual Creation' }
          ]
        },
        {
          fieldId: 'ssoProvider',
          type: 'select',
          label: 'SSO Provider',
          required: false,
          options: [
            { value: 'saml', label: 'SAML' },
            { value: 'oauth', label: 'OAuth' },
            { value: 'ldap', label: 'LDAP' },
            { value: 'google', label: 'Google Workspace' },
            { value: 'microsoft', label: 'Microsoft Azure AD' }
          ],
          showWhen: { field: 'provisioningMethod', value: 'sso' }
        }
      ]
    },
    {
      stepId: 'permissions',
      name: 'Permissions',
      description: 'Configure role permissions',
      requiredFields: [
        {
          fieldId: 'teacherRoles',
          type: 'select',
          label: 'Teacher Role Permissions',
          required: false,
          options: [
            { value: 'full-access', label: 'Full Access' },
            { value: 'limited-access', label: 'Limited Access' },
            { value: 'course-only', label: 'Course Creation Only' }
          ]
        },
        {
          fieldId: 'studentRoles',
          type: 'select',
          label: 'Student Role Permissions',
          required: false,
          options: [
            { value: 'full-access', label: 'Full Access' },
            { value: 'limited-access', label: 'Limited Access' },
            { value: 'read-only', label: 'Read Only' }
          ]
        }
      ]
    },
    {
      stepId: 'reporting-analytics-setup',
      name: 'Reporting & Analytics Setup',
      description: 'Configure reporting and analytics preferences',
      requiredFields: [
        {
          fieldId: 'reportingFrequency',
          type: 'select',
          label: 'Reporting Frequency',
          required: false,
          options: [
            { value: 'daily', label: 'Daily' },
            { value: 'weekly', label: 'Weekly' },
            { value: 'monthly', label: 'Monthly' },
            { value: 'quarterly', label: 'Quarterly' }
          ]
        },
        {
          fieldId: 'analyticsEnabled',
          type: 'select',
          label: 'Enable Analytics',
          required: false,
          options: YES_NO_OPTIONS,
          helpText: 'Enable advanced analytics and reporting features?'
        }
      ]
    }
  ]
};

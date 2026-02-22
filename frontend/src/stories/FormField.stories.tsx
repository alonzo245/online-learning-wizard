import type { Meta, StoryObj } from '@storybook/react-vite';
import FormField from '../components/forms/FormField';
import type { FieldDefinition } from '../core/types/onboarding';
import { useState } from 'react';

const textField: FieldDefinition = {
  fieldId: 'fullName',
  type: 'text',
  label: 'Full name',
  placeholder: 'Enter your name',
  required: true,
};

const emailField: FieldDefinition = {
  fieldId: 'email',
  type: 'email',
  label: 'Email',
  placeholder: 'you@example.com',
  required: true,
};

const selectField: FieldDefinition = {
  fieldId: 'country',
  type: 'select',
  label: 'Country',
  required: true,
  options: [
    { value: 'US', label: 'United States' },
    { value: 'CA', label: 'Canada' },
    { value: 'GB', label: 'United Kingdom' },
  ],
};

const meta = {
  title: 'Design System/Forms/FormField',
  component: FormField,
  parameters: { layout: 'centered' as const },
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'text' },
    error: { control: 'text' },
  },
  args: {
    field: textField,
    value: '',
    onChange: () => {},
  },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

function FormFieldWrapper(props: {
  field: FieldDefinition;
  initialValue?: any;
  formData?: Record<string, any>;
}) {
  const [value, setValue] = useState(props.initialValue ?? '');
  return (
    <div className="w-[320px]">
      <FormField
        field={props.field}
        value={value}
        onChange={setValue}
        formData={props.formData}
      />
    </div>
  );
}

export const Text: Story = {
  args: { field: textField, value: '', onChange: () => {} },
  render: (args) => (
    <div className="w-[320px]">
      <FormFieldWrapper field={args.field} initialValue={args.value} />
    </div>
  ),
};

export const Email: Story = {
  args: { field: emailField, value: '', onChange: () => {} },
  render: (args) => (
    <div className="w-[320px]">
      <FormFieldWrapper field={args.field} initialValue={args.value} />
    </div>
  ),
};

export const WithError: Story = {
  args: { field: textField, value: '', onChange: () => {}, error: 'This field is required' },
  render: (args) => (
    <div className="w-[320px]">
      <FormField field={args.field} value={args.value} onChange={args.onChange} error={args.error} />
    </div>
  ),
};

export const Select: Story = {
  args: { field: selectField, value: '', onChange: () => {} },
  render: (args) => (
    <div className="w-[320px]">
      <FormFieldWrapper field={args.field} initialValue={args.value} />
    </div>
  ),
};

export const WithHelpText: Story = {
  args: {
    field: { ...textField, helpText: 'Use the name as it appears on your ID.' },
    value: '',
    onChange: () => {},
  },
  render: (args) => (
    <div className="w-[320px]">
      <FormFieldWrapper field={args.field} initialValue={args.value} />
    </div>
  ),
};

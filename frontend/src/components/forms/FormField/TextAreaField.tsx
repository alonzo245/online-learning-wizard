import { TextArea } from 'react-aria-components';
import type { FieldElementProps } from './types';
import { inputClass, ariaProps } from './shared';

export function TextAreaField({ field, value, onChange, error }: FieldElementProps) {
  return (
    <TextArea
      name={field.fieldId}
      placeholder={field.placeholder}
      value={String(value ?? '')}
      onChange={(e) => onChange(e.target.value)}
      required={field.required}
      className={inputClass(error) + ' min-h-[100px]'}
      aria-required={field.required}
      aria-invalid={!!error}
      {...ariaProps(field.fieldId, field.helpText, error)}
    />
  );
}

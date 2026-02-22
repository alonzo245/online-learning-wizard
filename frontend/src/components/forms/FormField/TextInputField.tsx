import { Input, TextField } from 'react-aria-components';
import type { FieldElementProps } from './types';
import { inputClass, ariaProps } from './shared';

export function TextInputField({ field, value, onChange, error }: FieldElementProps) {
  const type = field.type === 'email' ? 'email' : field.type === 'tel' ? 'tel' : 'text';
  return (
    <TextField
      name={field.fieldId}
      isRequired={field.required}
      isInvalid={!!error}
      validationBehavior="aria"
      className="w-full"
    >
      <Input
        type={type}
        placeholder={field.placeholder}
        value={String(value ?? '')}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass(error)}
        {...ariaProps(field.fieldId, field.helpText, error)}
      />
    </TextField>
  );
}

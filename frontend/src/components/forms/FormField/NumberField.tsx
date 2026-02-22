import { Input, TextField } from 'react-aria-components';
import type { FieldElementProps } from './types';
import { inputClass, ariaProps } from './shared';

export function NumberField({ field, value, onChange, error }: FieldElementProps) {
  return (
    <TextField
      name={field.fieldId}
      isRequired={field.required}
      isInvalid={!!error}
      validationBehavior="aria"
      className="w-full"
    >
      <Input
        type="number"
        placeholder={field.placeholder}
        value={value !== undefined && value !== null ? String(value) : ''}
        onChange={(e) => onChange(e.target.value ? Number(e.target.value) : '')}
        min={field.minLength}
        max={field.maxLength}
        className={inputClass(error)}
        {...ariaProps(field.fieldId, field.helpText, error)}
      />
    </TextField>
  );
}

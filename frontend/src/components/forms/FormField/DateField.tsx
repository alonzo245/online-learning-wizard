import { Input, TextField } from 'react-aria-components';
import { formatFieldValue } from '../../../core/utils/flowHelpers';
import type { FieldElementProps } from './types';
import { inputClass, ariaProps } from './shared';

export function DateField({ field, value, onChange, error }: FieldElementProps) {
  return (
    <TextField
      name={field.fieldId}
      isRequired={field.required}
      isInvalid={!!error}
      validationBehavior="aria"
      className="w-full"
    >
      <Input
        type="date"
        value={formatFieldValue(field.fieldId, value, 'date')}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass(error)}
        {...ariaProps(field.fieldId, field.helpText, error)}
      />
    </TextField>
  );
}

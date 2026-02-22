import type { FieldElementProps } from './types';
import clsx from 'clsx';
import { ariaProps } from './shared';

export function CheckboxField({ field, value, onChange, error }: FieldElementProps) {
  const checked = value === true || value === 'yes';
  return (
    <div className="flex items-start">
      <input
        type="checkbox"
        id={field.fieldId}
        name={field.fieldId}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        required={field.required}
        className={clsx(
          'mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded',
          error ? 'border-red-500' : ''
        )}
        aria-required={field.required}
        {...ariaProps(field.fieldId, field.helpText, error)}
      />
      <label htmlFor={field.fieldId} className="ml-2 block text-sm text-gray-700">
        {field.label}
        {field.required && (
          <span className="text-red-500 ml-1" aria-label="required">
            *
          </span>
        )}
      </label>
    </div>
  );
}

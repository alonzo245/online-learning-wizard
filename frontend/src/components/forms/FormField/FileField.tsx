import { Button, FileTrigger } from 'react-aria-components';
import type { FieldElementProps } from './types';
import { buttonClass, ariaProps } from './shared';

export function FileField({ field, value, onChange, error }: FieldElementProps) {
  return (
    <div className="w-full">
      <FileTrigger
        acceptedFileTypes={['image/*', 'application/pdf']}
        onSelect={(files) => {
          if (files && files.length > 0) {
            onChange(files[0].name);
          }
        }}
      >
        <Button
          className={buttonClass(error)}
          {...ariaProps(field.fieldId, field.helpText, error)}
        >
          {value ? String(value) : 'Choose file...'}
        </Button>
      </FileTrigger>
      {value != null && value !== '' && (
        <p className="mt-1 text-sm text-gray-600">Selected: {String(value)}</p>
      )}
    </div>
  );
}

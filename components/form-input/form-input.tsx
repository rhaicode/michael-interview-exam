import { FieldValues } from 'react-hook-form';
import { FormInputProps, TFormInput } from './types';
import { FormInputText } from './form-input-text';
import { FormInputSelect } from './form-input-select';
import { FormInputDate } from './form-input-date';
import { FormInputAutocomplete } from './form-input-autocomplete';

export const FormInput = <T extends FieldValues = FieldValues>(props: FormInputProps<T>) => {
  switch (props.type as TFormInput) {
    case 'text':
      return <FormInputText {...props} />;
    case 'select':
      return <FormInputSelect {...props} />;
    case 'date':
      return <FormInputDate {...props} />;
    case 'autocomplete':
      return <FormInputAutocomplete {...props} />;
    default:
      return null;
  }
};

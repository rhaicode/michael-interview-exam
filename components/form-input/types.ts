import { RegisterOptions, UseFormReturn, FieldValues, Path } from 'react-hook-form';

export type TFormInput = 'text' | 'select' | 'date' | 'autocomplete';

export interface SelectOption {
  label: string;
  value: string | number;
}

export interface FormInputProps<T extends FieldValues = FieldValues> {
  label: string;
  name: Path<T>;
  placeholder?: string;
  form: UseFormReturn<T>;
  rules?: RegisterOptions<T, Path<T>>;
  type?: TFormInput;
  labelClassName?: string;
  inputClassName?: string;
  containerClassName?: string;
  options?: SelectOption[];
}

'use client';

import { FieldValues } from 'react-hook-form';
import { FormInputProps } from './types';

export const FormInputText = <T extends FieldValues = FieldValues>({
  form,
  label,
  name,
  placeholder,
  rules,
  labelClassName,
  inputClassName,
  containerClassName,
}: FormInputProps<T>) => {
  return (
    <div className={`flex flex-col ${containerClassName}`}>
      <label htmlFor={name} className={`font-medium text-[14px] mb-1 ${labelClassName}`}>
        {label}
      </label>
      <input
        id={name}
        type="text"
        {...form.register(name, rules)}
        className={`
          w-full px-[16px] py-[12px] bg-[#F3F4F6] text-[#1F2A37] border border-transparent rounded-[8px] outline-none
          hover:bg-[#E5E7EB] placeholder:text-[#6B7280] focus:border-[#AF72FF] transition-all duration-200
          ${inputClassName}
          `}
        placeholder={placeholder}
      />
      {form.formState.errors[name] && (
        <p className="text-red-500 text-sm">{form.formState.errors[name]?.message as string}</p>
      )}
    </div>
  );
};

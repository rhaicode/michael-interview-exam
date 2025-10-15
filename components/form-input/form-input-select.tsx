'use client';

import { ChevronDown } from 'lucide-react';
import { FieldValues } from 'react-hook-form';
import { FormInputProps } from './types';

export const FormInputSelect = <T extends FieldValues = FieldValues>({
  form,
  label,
  name,
  placeholder,
  rules,
  options = [],
  labelClassName,
  inputClassName,
  containerClassName,
}: FormInputProps<T>) => {
  return (
    <div className={`w-full flex flex-col ${containerClassName}`}>
      <label htmlFor={name} className={`font-medium text-[14px] mb-1 ${labelClassName}`}>
        {label}
      </label>
      <div className="relative">
        <select
          id={name}
          {...form.register(name, rules)}
          className={`
            w-full px-[16px] py-[12px] bg-[#F3F4F6] text-[#1F2A37] border border-transparent rounded-[8px] outline-none appearance-none
            hover:bg-[#E5E7EB]  placeholder:text-[#6B7280] focus:border-[#AF72FF] transition-all duration-200 
            ${inputClassName}
            `}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          size={20}
        />
      </div>
      {form.formState.errors[name] && (
        <p className="text-red-500 text-sm">{form.formState.errors[name]?.message as string}</p>
      )}
    </div>
  );
};

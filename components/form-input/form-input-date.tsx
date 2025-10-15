'use client';

import { FieldValues } from 'react-hook-form';
import { FormInputProps } from './types';

export const FormInputDate = <T extends FieldValues = FieldValues>({
  form,
  label,
  name,
  rules,
  labelClassName,
  inputClassName,
  containerClassName,
  placeholder,
}: FormInputProps<T>) => {
  const handleClick = (e: React.MouseEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    if (input && typeof input.showPicker === 'function') {
      input.showPicker();
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className={`w-full flex flex-col ${containerClassName}`}>
      <label htmlFor={name} className={`font-medium text-[14px] mb-1 ${labelClassName}`}>
        {label}
      </label>
      <input
        placeholder={placeholder}
        id={name}
        type="date"
        min={today}
        onClick={handleClick}
        {...form.register(name, rules)}
        className={`
          px-[16px] py-[12px] bg-[#F3F4F6] text-[#1F2A37] border border-transparent rounded-[8px] outline-none cursor-pointer
          hover:bg-[#E5E7EB] placeholder:text-[#6B7280] focus:border-[#AF72FF] transition-all duration-200
          ${inputClassName}
          `}
      />
      {form.formState.errors[name] && (
        <p className="text-red-500 text-sm">{form.formState.errors[name]?.message as string}</p>
      )}
    </div>
  );
};

'use client';

import { useState } from 'react';
import { FieldValues } from 'react-hook-form';
import { FormInputProps } from './types';

export const FormInputAutocomplete = <T extends FieldValues = FieldValues>({
  form,
  label,
  name,
  placeholder,
  rules,
  labelClassName,
  inputClassName,
  containerClassName,
  options = [],
}: FormInputProps<T>) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const value = form.watch(name);

  const filtered = value ? options.filter((opt) => opt.label.toLowerCase().includes(value.toLowerCase())) : options;

  return (
    <div className={`flex flex-col relative ${containerClassName}`}>
      <label htmlFor={name} className={`font-medium text-[14px] mb-1 ${labelClassName}`}>
        {label}
      </label>
      <input
        id={name}
        type="text"
        {...form.register(name, rules)}
        className={`w-full px-[16px] py-[12px] bg-[#F3F4F6] text-[#1F2A37] border border-transparent rounded-[8px] outline-none hover:bg-[#E5E7EB] placeholder:text-[#6B7280] focus:border-[#AF72FF] transition-all duration-200 ${inputClassName}`}
        placeholder={placeholder}
        onFocus={() => setShowDropdown(true)}
        onBlur={() => setTimeout(() => setShowDropdown(false), 100)}
        autoComplete="off"
      />

      {showDropdown && filtered.length > 0 && (
        <ul className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-[8px] shadow-lg max-h-60 overflow-y-auto z-10">
          {filtered.map((option, idx) => (
            <li
              key={idx}
              onClick={() => {
                form.setValue(name, option.label as any, { shouldValidate: true });
                setShowDropdown(false);
              }}
              className="px-4 py-2 hover:bg-[#F3F4F6] cursor-pointer transition-colors first:rounded-t-[8px] last:rounded-b-[8px]"
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}

      {form.formState.errors[name] && (
        <p className="text-red-500 text-sm mt-1">{form.formState.errors[name]?.message as string}</p>
      )}
    </div>
  );
};

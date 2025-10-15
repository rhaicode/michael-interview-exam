'use client';

import { useForm } from 'react-hook-form';
import { FormInput } from './form-input';
import { useRouter } from 'next/navigation';

type FormData = {
  location: string;
  checkInDate: string;
  checkOutDate: string;
  adults: string;
  children: string;
};

const SELECT_OPTIONS = Array.from({ length: 11 }, (_, i) => ({
  label: String(i),
  value: i,
}));

const LOCATION_OPTIONS = [
  { label: 'New York, USA', value: 'new-york' },
  { label: 'London, UK', value: 'london' },
  { label: 'Paris, France', value: 'paris' },
  { label: 'Tokyo, Japan', value: 'tokyo' },
  { label: 'Sydney, Australia', value: 'sydney' },
  { label: 'Dubai, UAE', value: 'dubai' },
  { label: 'Barcelona, Spain', value: 'barcelona' },
  { label: 'Rome, Italy', value: 'rome' },
  { label: 'Singapore', value: 'singapore' },
  { label: 'Los Angeles, USA', value: 'los-angeles' },
  { label: 'Miami, USA', value: 'miami' },
  { label: 'Berlin, Germany', value: 'berlin' },
  { label: 'Amsterdam, Netherlands', value: 'amsterdam' },
  { label: 'Bangkok, Thailand', value: 'bangkok' },
  { label: 'Istanbul, Turkey', value: 'istanbul' },
];

export const Form = () => {
  const form = useForm<FormData>();
  const router = useRouter();

  const checkInDate = form.watch('checkInDate');

  const onSubmit = (data: FormData) => {
    router.push('/form-submitted');
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-2">
      <FormInput
        form={form}
        type="autocomplete"
        name="location"
        label="Location"
        placeholder="Anywhere"
        options={LOCATION_OPTIONS}
        rules={{ required: 'Location is required' }}
      />
      <div className="flex gap-2">
        <FormInput
          form={form}
          type="date"
          name="checkInDate"
          label="From"
          placeholder="Add date"
          rules={{ required: 'Check in date is required' }}
        />
        <FormInput
          form={form}
          type="date"
          name="checkOutDate"
          label="To"
          placeholder="Add date"
          rules={{
            required: 'Check out date is required',
            validate: (value) => {
              if (!checkInDate) return true;
              return new Date(value) > new Date(checkInDate) || 'Check out date must be after check in date';
            },
          }}
        />
      </div>
      <div className="flex gap-2">
        <FormInput
          form={form}
          type="select"
          name="adults"
          label="Adults"
          options={SELECT_OPTIONS}
          rules={{
            required: 'Number of adults is required',
            validate: (value) => {
              if (Number(value) <= 0) {
                return 'Number of adults must be greater than 0';
              }
            },
          }}
        />
        <FormInput
          form={form}
          type="select"
          name="children"
          label="Children"
          options={SELECT_OPTIONS}
          rules={{
            required: 'Number of children is required',
            validate: (value) => {
              if (Number(value) <= 0) {
                return 'Number of children must be greater than 0';
              }
            },
          }}
        />
      </div>
      <button
        type="submit"
        className="w-full mt-1 cursor-pointer bg-[#7749EF] text-white p-2 rounded-md font-[400] transition-all border-[3px] border-transparent focus:outline-none focus:border-[#AF72FF] active:border-[#AF72FF] hover:bg-[#5C27E5]"
      >
        Search
      </button>
    </form>
  );
};

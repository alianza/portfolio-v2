'use client';

import { capitalize } from '@/lib/utils';

interface FormInputProps {
  id: string;
  type?: string;
  textarea?: boolean;
  className?: string;
  inputClassName?: string;
  required?: boolean;
}

function FormInput({
  id,
  type = 'text',
  textarea = false,
  className = '',
  inputClassName = '',
  required = true,
}: FormInputProps) {
  const placeholder = capitalize(id);
  const sharedProps = {
    className: `w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-950 outline-none transition placeholder:text-neutral-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 ${inputClassName}`,
    name: id,
    placeholder,
    id,
    required,
  };

  return (
    <div className={`relative ${className}`}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-neutral-800 dark:text-neutral-200">
        {placeholder}
      </label>
      {textarea ? <textarea {...sharedProps} /> : <input {...sharedProps} type={type} />}
    </div>
  );
}

export default FormInput;

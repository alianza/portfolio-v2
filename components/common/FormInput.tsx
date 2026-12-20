'use client';

import { capitalize } from '@/lib/utils';
import { useEffect, useRef, useState } from 'react';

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
  const labelRef = useRef<HTMLLabelElement | null>(null);
  const [labelWidth, setLabelWidth] = useState(0);
  const [style, setStyle] = useState({});

  useEffect(() => {
    if (labelRef.current && !labelWidth) setLabelWidth(labelRef.current.offsetWidth + 6); // Determine label width to set textIndent
  }, [labelWidth]);

  const placeholder = capitalize(id);
  const sharedProps = {
    style,
    className: `inputAnimation peer ${inputClassName}`,
    name: id,
    placeholder,
    id,
    required,
    onFocus: () => setStyle({ textIndent: '0' }),
    onBlur: () => setStyle({ textIndent: `${labelWidth}px` }),
  };

  return (
    <div className={`relative ${className}`}>
      {textarea ? <textarea {...sharedProps} /> : <input {...sharedProps} type={type} />}
      <label ref={labelRef} htmlFor={id} className="labelAnimation">
        {placeholder}
      </label>
    </div>
  );
}

export default FormInput;

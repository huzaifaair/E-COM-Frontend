'use client';

import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import Input from './Input';

interface FormInputProps {
  label?: string;
  placeholder?: string;
  type?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  error?: string;
  prefix?: string;
  suffix?: string;
  icon?: React.ReactNode;
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  className = '',
  error,
  prefix,
  suffix,
  icon,
  ...props
}, ref) => {
  return (
    <div className="relative">
      {label && (
        <label className="block text-yellow-400 text-sm font-medium mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-yellow-400">
            {icon}
          </div>
        )}
        <Input
          ref={ref}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${icon ? 'pl-10' : ''} ${prefix ? 'pl-8' : ''} ${suffix ? 'pr-8' : ''} ${className}`}
          error={error}
          prefix={prefix}
          suffix={suffix}
          {...props}
        />
      </div>
      {error && (
        <motion.p
          className="mt-1 text-sm text-red-400"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.p>
      )}
    </div>
  );
});

FormInput.displayName = 'FormInput';

export default FormInput;
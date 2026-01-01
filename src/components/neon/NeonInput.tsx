import React, { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';

interface NeonInputProps {
  label?: string;
  glowOnFocus?: boolean;
  neonColor?: 'yellow';
  placeholder?: string;
  type?: string;
  currencyPrefix?: string;
  step?: string | number;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

const NeonInput = forwardRef<HTMLInputElement, NeonInputProps>(({
  label,
  glowOnFocus = true,
  neonColor = 'yellow',
  placeholder,
  type = 'text',
  currencyPrefix,
  step,
  value,
  onChange,
  className,
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);

  const colorMap = {
    yellow: '#FFD700',
  };

  const baseGlow = `0 0 2px 0px ${colorMap[neonColor]}, 0 0 4px 1px ${colorMap[neonColor]}`;
  const focusGlow = `0 0 3px 1px ${colorMap[neonColor]}, 0 0 5px 2px ${colorMap[neonColor]}`;

  const inputStyle = {
    boxShadow: glowOnFocus && isFocused ? focusGlow : baseGlow,
    borderColor: colorMap[neonColor],
  };

  return (
    <div className="relative">
      {label && <label className="block text-white mb-2">{label}</label>}
      <div className="relative">
        {currencyPrefix && (
          <span className="absolute left-2 md:left-3 top-1/2 transform -translate-y-1/2 text-white">
            {currencyPrefix}
          </span>
        )}
        <motion.input
          ref={ref}
          type={type}
          placeholder={placeholder}
          step={step}
          value={value}
          onChange={onChange}
          className={`w-full bg-surface border-2 rounded-lg px-3 py-2 md:px-4 md:py-3 text-white placeholder-gray-400 focus:outline-none transition-all duration-300 focus-scale active-scale ${currencyPrefix ? 'pl-6 md:pl-8' : ''} ${className || ''}`}
          style={inputStyle}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          whileFocus={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          {...props}
        />
      </div>
    </div>
  );
});

NeonInput.displayName = 'NeonInput';

export default NeonInput;
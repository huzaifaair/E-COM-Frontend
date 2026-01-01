// 'use client';

// import { motion } from 'framer-motion';

// interface LoaderProps {
//   size?: 'small' | 'medium' | 'large';
//   className?: string;
//   variant?: 'spinner' | 'pulse' | 'dots';
//   color?: 'white' | 'yellow' | 'blue' | 'green';
// }

// export default function Loader({
//   size = 'medium',
//   className = '',
//   color = 'yellow',
//   variant = 'spinner'
// }: LoaderProps) {
//   const sizeClasses = {
//     small: 'w-4 h-4',
//     medium: 'w-8 h-8',
//     large: 'w-12 h-12'
//   };

//   if (variant === 'pulse') {
//     return (
//       <div className={`flex items-center justify-center ${className}`}>
//         <motion.div
//           className={`${sizeClasses[size]} rounded-full`}
//           style={{ background: '#FFD700' }}
//           animate={{ opacity: [1, 0.5, 1] }}
//           transition={{
//             duration: 2,
//             repeat: Infinity,
//             ease: 'easeInOut'
//           }}
//         />
//       </div>
//     );
//   }

//   if (variant === 'dots') {
//     return (
//       <div className={`flex items-center justify-center space-x-1 ${className}`}>
//         {[0, 1, 2].map((index) => (
//           <motion.div
//             key={index}
//             className="w-2 h-2 rounded-full"
//             style={{ background: '#FFD700' }}
//             animate={{ opacity: [0.3, 1, 0.3] }}
//             transition={{
//               duration: 1.5,
//               repeat: Infinity,
//               delay: index * 0.2,
//               ease: 'easeInOut'
//             }}
//           />
//         ))}
//       </div>
//     );
//   }

//   // Default spinner
//   return (
//     <div className={`flex items-center justify-center ${className}`}>
//       <motion.div
//         className={`${sizeClasses[size]} loader-spinner`}
//         animate={{ rotate: 360 }}
//         transition={{
//           duration: 1,
//           repeat: Infinity,
//           ease: 'linear'
//         }}
//       />
//     </div>
//   );
// }


'use client';

import { motion } from 'framer-motion';

interface LoaderProps {
  size?: 'small' | 'medium' | 'large' | 'xl';
  className?: string;
  variant?: 'spinner' | 'pulse' | 'dots';
  color?: 'white' | 'yellow' | 'blue' | 'green';
  text?: string;
}

export default function Loader({
  size = 'medium',
  className = '',
  color = 'yellow',
  variant = 'spinner',
  text = ''
}: LoaderProps) {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const colorClasses = {
    white: '#ffffff',
    yellow: '#FFD700',
    blue: '#3B82F6',
    green: '#10B981'
  };

  const currentColor = colorClasses[color];

  if (variant === 'pulse') {
    return (
      <div className={`flex flex-col items-center justify-center ${className}`}>
        <motion.div
          className={`${sizeClasses[size]} rounded-full`}
          style={{ background: currentColor }}
          animate={{ opacity: [1, 0.5, 1], scale: [1, 1.1, 1] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        {text && <p className="mt-3 text-gray-400 text-sm">{text}</p>}
      </div>
    );
  }

  if (variant === 'dots') {
    return (
      <div className={`flex flex-col items-center justify-center ${className}`}>
        <div className="flex items-center justify-center space-x-1 mb-3">
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              className="w-2 h-2 rounded-full"
              style={{ background: currentColor }}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: index * 0.2,
                ease: 'easeInOut'
              }}
            />
          ))}
        </div>
        {text && <p className="text-gray-400 text-sm">{text}</p>}
      </div>
    );
  }

  // Default spinner
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <motion.div
        className={`${sizeClasses[size]} rounded-full border-4`}
        style={{
          borderColor: `${currentColor} transparent transparent transparent`
        }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: 'linear'
        }}
      />
      {text && <p className="mt-3 text-gray-400 text-sm">{text}</p>}
    </div>
  );
}
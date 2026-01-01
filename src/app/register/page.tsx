// 'use client';

// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { motion } from 'framer-motion';
// import { toast } from 'react-toastify';
// import Link from 'next/link';
// import { registerSchema } from '../../utils/validators';
// import Card from '../../components/Card';
// import Input from '../../components/Input';
// import Button from '../../components/Button';
// import Icon from '../../components/Icon';
// import { useAuth } from '../../hooks/useAuth';
// import type { RegisterRequest } from '../../types/api.types';

// type RegisterFormData = {
//   email: string;
//   password: string;
//   name: string;
//   confirmPassword: string;
//   role: 'SELLER' | 'USER';
// };

// export default function RegisterPage() {
//   const router = useRouter();
//   const { register: registerUser, isRegistering, registerError } = useAuth();
//   const [selectedRole, setSelectedRole] = useState<'SELLER' | 'USER'>('USER');

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<RegisterFormData>({
//     resolver: zodResolver(registerSchema as any),
//     defaultValues: {
//       role: 'USER'
//     }
//   });

//   const onSubmit = async (data: RegisterFormData) => {
//     try {
//       const apiData: RegisterRequest = {
//         email: data.email,
//         password: data.password,
//         name: data.name,
//         role: selectedRole,
//       };
//       await registerUser(apiData);
//       toast.success('Registration successful! Please login.');
//       router.push('/login');
//     } catch (error) {
//       toast.error(registerError?.message || 'Registration failed');
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4">
//       <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="w-full max-w-md"
//       >
//         <Card className="max-w-md mx-auto">
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.4, duration: 0.5 }}
//             className="text-center mb-8"
//           >
//             <Icon name="UserPlus" size={48} className="mx-auto mb-4" />
//             <h1 className="text-3xl font-bold text-white text-glow">
//               REGISTER
//             </h1>
//           </motion.div>

//           <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
//             {/* Name Input */}
//             <motion.div
//               initial={{ x: -50, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               transition={{ delay: 0.6, duration: 0.5 }}
//             >
//               <div className="relative">
//                 <Icon name="User" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2" />
//                 <Input
//                   {...register('name')}
//                   type="text"
//                   placeholder="Full Name"
//                   className="pl-10"
//                   error={errors.name?.message}
//                 />
//               </div>
//             </motion.div>

//             {/* Email Input */}
//             <motion.div
//               initial={{ x: 50, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               transition={{ delay: 0.8, duration: 0.5 }}
//             >
//               <div className="relative">
//                 <Icon name="Mail" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2" />
//                 <Input
//                   {...register('email')}
//                   type="email"
//                   placeholder="Email"
//                   className="pl-10"
//                   error={errors.email?.message}
//                 />
//               </div>
//             </motion.div>

//             {/* Password Input */}
//             <motion.div
//               initial={{ x: -50, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               transition={{ delay: 1, duration: 0.5 }}
//             >
//               <div className="relative">
//                 <Icon name="Lock" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2" />
//                 <Input
//                   {...register('password')}
//                   type="password"
//                   placeholder="Password"
//                   className="pl-10"
//                   error={errors.password?.message}
//                 />
//               </div>
//             </motion.div>

//             {/* Confirm Password Input */}
//             <motion.div
//               initial={{ x: 50, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               transition={{ delay: 1.2, duration: 0.5 }}
//             >
//               <div className="relative">
//                 <Icon name="Shield" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2" />
//                 <Input
//                   {...register('confirmPassword')}
//                   type="password"
//                   placeholder="Confirm Password"
//                   className="pl-10"
//                   error={errors.confirmPassword?.message}
//                 />
//               </div>
//             </motion.div>

//             {/* Role Selector */}
//             <motion.div
//               initial={{ y: 50, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ delay: 1.4, duration: 0.5 }}
//               className="space-y-3"
//             >
//               <label className="block text-sm font-medium text-yellow-400">Account Type</label>
//               <div className="grid grid-cols-2 gap-3">
//                 {[
//                   { value: 'USER', label: 'User'},
//                   { value: 'SELLER', label: 'Seller'}
//                 ].map((role) => (
//                   <button
//                     key={role.value}
//                     type="button"
//                     onClick={() => setSelectedRole(role.value as 'SELLER' | 'USER')}
//                     className={`p-3 rounded-lg border-2 transition-all duration-300 text-center ${
//                       selectedRole === role.value
//                         ? 'border-yellow-400 bg-yellow-400 text-black'
//                         : 'border-gray-600 text-gray-300 hover:border-yellow-400 hover:text-yellow-400'
//                     }`}
//                   >
//                     <span className="text-sm font-medium">{role.label}</span>
//                   </button>
//                 ))}
//               </div>
//             </motion.div>

//             <input 
//                 type="hidden" 
//                 {...register('role')} 
//                 value={selectedRole} 
//               />

//             {/* Register Button */}
//             <motion.div
//               initial={{ y: 50, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ delay: 1.6, duration: 0.5 }}
//             >
//               <Button
//                 type="submit"
//                 size="lg"
//                 className="w-full"
//                 loading={isRegistering}
//               >
//                 {isRegistering ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
//               </Button>
//             </motion.div>
//           </form>

//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 1.8, duration: 0.5 }}
//             className="text-center mt-6"
//           >
//             <p className="text-gray-400">
//               Already have an account?{' '}
//               <Link
//                 href="/login"
//                 className="text-yellow-400 hover:text-yellow-300 transition-colors font-semibold"
//               >
//                 Login
//               </Link>
//             </p>
//           </motion.div>
//         </Card>
//       </motion.div>
//     </div>
//   );
// }

// 'use client';

// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { motion } from 'framer-motion';
// import { toast } from 'react-toastify';
// import Link from 'next/link';
// import { registerSchema } from '../../utils/validators';
// import Card from '../../components/Card';
// import Input from '../../components/Input';
// import Button from '../../components/Button';
// import Icon from '../../components/Icon';
// import { useAuth } from '../../hooks/useAuth';
// import type { RegisterRequest } from '../../types/api.types';

// type RegisterFormData = {
//   email: string;
//   password: string;
//   name: string;
//   confirmPassword: string;
//   role: 'SELLER' | 'USER';
// };

// export default function RegisterPage() {
//   const router = useRouter();
//   const { register: registerUser, isRegistering } = useAuth();
//   const [selectedRole, setSelectedRole] = useState<'SELLER' | 'USER'>('USER');

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     setValue,
//   } = useForm<RegisterFormData>({
//     resolver: zodResolver(registerSchema as any),
//     defaultValues: {
//       role: 'USER'
//     }
//   });

//   const onSubmit = async (data: RegisterFormData) => {
//     const apiData: RegisterRequest = {
//       email: data.email,
//       password: data.password,
//       name: data.name,
//       role: selectedRole,
//     };
    
//     // ✅ Call register with success/error callbacks
//     registerUser(apiData, {
//       onSuccess: () => {
//         toast.success('Registration successful! Please login.');
//         setTimeout(() => {
//           router.push('/login');
//         }, 1500);
//       },
//       // onError is already handled in useAuth hook
//     });
//   };

//   // ✅ Update form value when role changes
//   const handleRoleChange = (role: 'SELLER' | 'USER') => {
//     setSelectedRole(role);
//     setValue('role', role);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4">
//       <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="w-full max-w-md"
//       >
//         <Card className="max-w-md mx-auto">
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.4, duration: 0.5 }}
//             className="text-center mb-8"
//           >
//             <Icon name="UserPlus" size={48} className="mx-auto mb-4" />
//             <h1 className="text-3xl font-bold text-white text-glow">
//               REGISTER
//             </h1>
//           </motion.div>

//           <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
//             {/* Name Input */}
//             <motion.div
//               initial={{ x: -50, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               transition={{ delay: 0.6, duration: 0.5 }}
//             >
//               <div className="relative">
//                 <Icon name="User" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2" />
//                 <Input
//                   {...register('name')}
//                   type="text"
//                   placeholder="Full Name"
//                   className="pl-10"
//                   error={errors.name?.message}
//                 />
//               </div>
//             </motion.div>

//             {/* Email Input */}
//             <motion.div
//               initial={{ x: 50, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               transition={{ delay: 0.8, duration: 0.5 }}
//             >
//               <div className="relative">
//                 <Icon name="Mail" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2" />
//                 <Input
//                   {...register('email')}
//                   type="email"
//                   placeholder="Email"
//                   className="pl-10"
//                   error={errors.email?.message}
//                 />
//               </div>
//             </motion.div>

//             {/* Password Input */}
//             <motion.div
//               initial={{ x: -50, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               transition={{ delay: 1, duration: 0.5 }}
//             >
//               <div className="relative">
//                 <Icon name="Lock" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2" />
//                 <Input
//                   {...register('password')}
//                   type="password"
//                   placeholder="Password"
//                   className="pl-10"
//                   error={errors.password?.message}
//                 />
//               </div>
//             </motion.div>

//             {/* Confirm Password Input */}
//             <motion.div
//               initial={{ x: 50, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               transition={{ delay: 1.2, duration: 0.5 }}
//             >
//               <div className="relative">
//                 <Icon name="Shield" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2" />
//                 <Input
//                   {...register('confirmPassword')}
//                   type="password"
//                   placeholder="Confirm Password"
//                   className="pl-10"
//                   error={errors.confirmPassword?.message}
//                 />
//               </div>
//             </motion.div>

//             {/* Role Selector */}
//             <motion.div
//               initial={{ y: 50, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ delay: 1.4, duration: 0.5 }}
//               className="space-y-3"
//             >
//               <label className="block text-sm font-medium text-yellow-400">Account Type</label>
//               <div className="grid grid-cols-2 gap-3">
//                 {[
//                   { value: 'USER', label: 'User' },
//                   { value: 'SELLER', label: 'Seller' }
//                 ].map((role) => (
//                   <button
//                     key={role.value}
//                     type="button"
//                     onClick={() => handleRoleChange(role.value as 'SELLER' | 'USER')}
//                     className={`p-3 rounded-lg border-2 transition-all duration-300 text-center ${
//                       selectedRole === role.value
//                         ? 'border-yellow-400 bg-yellow-400 text-black'
//                         : 'border-gray-600 text-gray-300 hover:border-yellow-400 hover:text-yellow-400'
//                     }`}
//                   >
//                     <span className="text-sm font-medium">{role.label}</span>
//                   </button>
//                 ))}
//               </div>
//               <input 
//                 type="hidden" 
//                 {...register('role')} 
//               />
//             </motion.div>

//             {/* Register Button */}
//             <motion.div
//               initial={{ y: 50, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ delay: 1.6, duration: 0.5 }}
//             >
//               <Button
//                 type="submit"
//                 size="lg"
//                 className="w-full"
//                 loading={isRegistering}
//                 disabled={isRegistering}
//               >
//                 {isRegistering ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
//               </Button>
//             </motion.div>
//           </form>

//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 1.8, duration: 0.5 }}
//             className="text-center mt-6"
//           >
//             <p className="text-gray-400">
//               Already have an account?{' '}
//               <Link
//                 href="/login"
//                 className="text-yellow-400 hover:text-yellow-300 transition-colors font-semibold"
//               >
//                 Login
//               </Link>
//             </p>
//           </motion.div>
//         </Card>
//       </motion.div>
//     </div>
//   );
// }



'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import Link from 'next/link';
import { registerSchema } from '../../utils/validators';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useAuth } from '../../hooks/useAuth';
import type { RegisterRequest } from '../../types/api.types';
import { UserPlus, CheckCircle, Sparkles, Zap, Eye, EyeOff, Store, User as UserIcon } from 'lucide-react';

type RegisterFormData = {
  email: string;
  password: string;
  name: string;
  confirmPassword: string;
  role: 'SELLER' | 'USER';
};

export default function RegisterPage() {
  const router = useRouter();
  const { register: registerUser, isRegistering } = useAuth();
  const [selectedRole, setSelectedRole] = useState<'SELLER' | 'USER'>('USER');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema as any),
    defaultValues: {
      role: 'USER'
    }
  });

  const onSubmit = async (data: RegisterFormData) => {
    const apiData: RegisterRequest = {
      email: data.email,
      password: data.password,
      name: data.name,
      role: selectedRole,
    };
    
    // ✅ Call register with success/error callbacks
    registerUser(apiData, {
      onSuccess: () => {
        toast.success('Registration successful! Please login.');
        setTimeout(() => {
          router.push('/login');
        }, 1500);
      },
      // onError is already handled in useAuth hook
    });
  };

  // ✅ Update form value when role changes
  const handleRoleChange = (role: 'SELLER' | 'USER') => {
    setSelectedRole(role);
    setValue('role', role);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900/20 to-black"></div>
        
        {/* Animated Grid */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(255, 215, 0, 0.1) 1px, transparent 1px),
                             linear-gradient(to bottom, rgba(255, 215, 0, 0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        ></div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-yellow-500/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.1, 0.4, 0.1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
        
        {/* Center Glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg relative z-10"
      >
        <Card className="max-w-lg mx-auto bg-black/50 backdrop-blur-sm border border-gray-800 hover:border-yellow-500/30 transition-all duration-300 relative overflow-hidden">
          {/* Card Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/0 via-yellow-500/0 to-yellow-500/0 group-hover:from-yellow-500/5 group-hover:via-yellow-500/2 group-hover:to-yellow-500/0 transition-all duration-500 opacity-0 hover:opacity-100 -z-10"></div>
          
          {/* Corner Accents */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-yellow-500/30 rounded-tl-lg"></div>
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-yellow-500/30 rounded-tr-lg"></div>
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-yellow-500/30 rounded-bl-lg"></div>
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-yellow-500/30 rounded-br-lg"></div>

          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-center mb-8"
          >
            <div className="relative inline-flex mb-4">
              <motion.div 
                className="p-4 rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-gray-800"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <UserPlus className="w-12 h-12 text-yellow-500" strokeWidth={1.5} />
              </motion.div>
              
              {/* Icon Glow */}
              <div className="absolute inset-0 bg-yellow-500/10 blur-xl rounded-2xl"></div>
            </div>
            
            <motion.h1
              className="text-3xl font-bold mb-2 text-white"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Join E-Com Price Genius
            </motion.h1>
            
            <motion.p
              className="text-gray-400 text-sm"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              Create your account and start optimizing your pricing strategy
            </motion.p>
          </motion.div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name Input */}
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <div className="relative group">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                  {/* <User className="w-5 h-5 text-yellow-500/80 group-hover:text-yellow-400 transition-colors duration-300" /> */}
                </div>
                <Input
                  {...register('name')}
                  type="text"
                  placeholder="Full Name"
                  className="pl-12 pr-4 py-3.5 bg-black/50 border border-gray-700 hover:border-yellow-500/50 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 text-white placeholder-gray-400 rounded-lg text-base w-full"
                  error={errors.name?.message}
                />
                {errors.name?.message && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-xs mt-2 ml-1 flex items-center gap-1"
                  >
                    {/* <Shield className="w-3 h-3" /> */}
                    {errors.name.message}
                  </motion.p>
                )}
              </div>
            </motion.div>

            {/* Email Input */}
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <div className="relative group">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                  {/* <Mail className="w-5 h-5 text-yellow-500/80 group-hover:text-yellow-400 transition-colors duration-300" /> */}
                </div>
                <Input
                  {...register('email')}
                  type="email"
                  placeholder="Email address"
                  className="pl-12 pr-4 py-3.5 bg-black/50 border border-gray-700 hover:border-yellow-500/50 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 text-white placeholder-gray-400 rounded-lg text-base w-full"
                  error={errors.email?.message}
                />
                {errors.email?.message && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-xs mt-2 ml-1 flex items-center gap-1"
                  >
                    {/* <Shield className="w-3 h-3" /> */}
                    {errors.email.message}
                  </motion.p>
                )}
              </div>
            </motion.div>

            {/* Password Input */}
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <div className="relative group">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                  {/* <Lock className="w-5 h-5 text-yellow-500/80 group-hover:text-yellow-400 transition-colors duration-300" /> */}
                </div>
                
                {/* Password Visibility Toggle */}
                <button
                  type="button"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 focus:outline-none"
                  onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                  aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                >
                  {isPasswordVisible ? (
                    <EyeOff className="w-5 h-5 text-gray-400 hover:text-yellow-400 cursor-pointer transition-colors duration-300" />
                  ) : (
                    <Eye className="w-5 h-5 text-gray-400 hover:text-yellow-400 cursor-pointer transition-colors duration-300" />
                  )}
                </button>
                
                <Input
                  {...register('password')}
                  type={isPasswordVisible ? "text" : "password"}
                  placeholder="Password"
                  className="pl-12 pr-12 py-3.5 bg-black/50 border border-gray-700 hover:border-yellow-500/50 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 text-white placeholder-gray-400 rounded-lg text-base w-full"
                  error={errors.password?.message}
                />
                
                {errors.password?.message && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-xs mt-2 ml-1 flex items-center gap-1"
                  >
                    {/* <Shield className="w-3 h-3" /> */}
                    {errors.password.message}
                  </motion.p>
                )}
              </div>
            </motion.div>

            {/* Confirm Password Input */}
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <div className="relative group">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                  {/* <Shield className="w-5 h-5 text-yellow-500/80 group-hover:text-yellow-400 transition-colors duration-300" /> */}
                </div>
                
                {/* Confirm Password Visibility Toggle */}
                <button
                  type="button"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 focus:outline-none"
                  onClick={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}
                  aria-label={isConfirmPasswordVisible ? "Hide confirm password" : "Show confirm password"}
                >
                  {isConfirmPasswordVisible ? (
                    <EyeOff className="w-5 h-5 text-gray-400 hover:text-yellow-400 cursor-pointer transition-colors duration-300" />
                  ) : (
                    <Eye className="w-5 h-5 text-gray-400 hover:text-yellow-400 cursor-pointer transition-colors duration-300" />
                  )}
                </button>
                
                <Input
                  {...register('confirmPassword')}
                  type={isConfirmPasswordVisible ? "text" : "password"}
                  placeholder="Confirm Password"
                  className="pl-12 pr-12 py-3.5 bg-black/50 border border-gray-700 hover:border-yellow-500/50 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 text-white placeholder-gray-400 rounded-lg text-base w-full"
                  error={errors.confirmPassword?.message}
                />
                
                {errors.confirmPassword?.message && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-xs mt-2 ml-1 flex items-center gap-1"
                  >
                    {/* <Shield className="w-3 h-3" /> */}
                    {errors.confirmPassword.message}
                  </motion.p>
                )}
              </div>
            </motion.div>

            {/* Role Selector */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="space-y-4"
            >
              <label className="block text-sm font-medium text-yellow-400 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Account Type
              </label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: 'USER', label: 'Regular User', icon: UserIcon, description: 'Track products and get predictions' },
                  { value: 'SELLER', label: 'E-Commerce Seller', icon: Store, description: 'Sell products & optimize pricing' }
                ].map((role) => {
                  const IconComponent = role.icon;
                  return (
                    <motion.button
                      key={role.value}
                      type="button"
                      onClick={() => handleRoleChange(role.value as 'SELLER' | 'USER')}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                        selectedRole === role.value
                          ? 'border-yellow-500 bg-yellow-500/10 text-yellow-400'
                          : 'border-gray-700 text-gray-300 hover:border-yellow-500/50 hover:bg-gray-900/50'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${selectedRole === role.value ? 'bg-yellow-500/20' : 'bg-gray-800'}`}>
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="font-medium text-sm">{role.label}</div>
                          <div className="text-xs text-gray-400 mt-1">{role.description}</div>
                        </div>
                      </div>
                      {selectedRole === role.value && (
                        <div className="mt-3 flex items-center gap-1 text-yellow-500 text-xs">
                          <CheckCircle className="w-3 h-3" />
                          <span>Selected</span>
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
              <input 
                type="hidden" 
                {...register('role')} 
              />
            </motion.div>

            {/* Terms and Conditions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="flex items-start gap-3 p-4 rounded-lg bg-black/30 border border-gray-800"
            >
              <input
                type="checkbox"
                id="terms"
                className="mt-1 w-4 h-4 rounded border-gray-700 bg-black/40 text-yellow-500 focus:ring-yellow-500/30 focus:ring-offset-0 focus:ring-2"
                required
              />
              <label htmlFor="terms" className="text-sm text-gray-300">
                I agree to the{' '}
                <Link href="/terms" className="text-yellow-500 hover:text-yellow-400">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-yellow-500 hover:text-yellow-400">
                  Privacy Policy
                </Link>
              </label>
            </motion.div>

            {/* Register Button */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="pt-2"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 border-0 text-black font-bold shadow-lg shadow-yellow-500/20 hover:shadow-yellow-500/30 transition-all duration-300 group"
                  loading={isRegistering}
                  disabled={isRegistering}
                >
                  {isRegistering ? (
                    <span className="flex items-center justify-center gap-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-black border-t-transparent rounded-full"
                      />
                      Creating Account...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-3">
                      <Sparkles className="w-5 h-5" />
                      Create Account
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="inline-block"
                      >
                        →
                      </motion.span>
                    </span>
                  )}
                </Button>
              </motion.div>
            </motion.div>
          </form>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="relative my-8"
          >
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-800"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-black text-gray-500">ALREADY HAVE AN ACCOUNT?</span>
            </div>
          </motion.div>

          {/* Login Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.5 }}
            className="text-center"
          >
            <Link
              href="/login"
              className="text-yellow-500 hover:text-yellow-400 transition-colors font-semibold inline-flex items-center gap-2 group"
            >
              {/* <User className="w-4 h-4" /> */}
              Sign in to your account
              <motion.span
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                className="inline-block"
              >
                →
              </motion.span>
            </Link>
            
            {/* Security Note */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.5 }}
              className="mt-4 text-xs text-gray-500 flex items-center justify-center gap-1"
            >
              {/* <Shield className="w-3 h-3" /> */}
              Your data is protected with enterprise-grade security
            </motion.p>
          </motion.div>
        </Card>

        {/* Back to Home Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="text-center mt-6"
        >
          <Link
            href="/"
            className="text-gray-500 hover:text-yellow-500 text-sm transition-colors duration-300 inline-flex items-center gap-1"
          >
            <Sparkles className="w-4 h-4" />
            Back to homepage
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
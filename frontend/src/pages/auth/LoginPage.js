import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, ArrowRight, Sparkles, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button, Input } from '../../components';
import GoogleAuth from '../../components/auth/GoogleAuth';
import NotificationContainer from '../../components/common/NotificationContainer';
import { ROUTES } from '../../constants';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    console.log('LoginPage onSubmit called with:', data);
    const result = await login(data);
    console.log('LoginPage login result:', result);
    
    if (result.success) {
      console.log('Login successful, redirecting to dashboard');
      navigate(ROUTES.DASHBOARD);
    } else if (result.requiresVerification) {
      console.log('Login requires verification, redirecting to verification page');
      // Redirect to email verification page
      navigate(`/verify-email?userId=${result.userId}&email=${encodeURIComponent(result.email)}`);
    }
  };

  const handleGoogleSuccess = (result) => {
    if (result.success) {
      navigate(ROUTES.DASHBOARD);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  const floatingVariants = {
    float: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-primary-500 via-secondary-500 to-accent-500 flex items-center justify-center p-4 relative overflow-hidden'>
      {/* Background Elements */}
      <div className='absolute inset-0 overflow-hidden'>
        <motion.div
          className='absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl'
          variants={floatingVariants}
          animate="float"
        />
        <motion.div
          className='absolute bottom-20 right-10 w-24 h-24 bg-white/10 rounded-full blur-xl'
          variants={floatingVariants}
          animate="float"
          transition={{ delay: 1 }}
        />
        <motion.div
          className='absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full blur-lg'
          variants={floatingVariants}
          animate="float"
          transition={{ delay: 2 }}
        />
      </div>

      <motion.div
        className='relative z-10 w-full max-w-md'
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Login Card */}
        <motion.div
          className='bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/20'
          variants={itemVariants}
        >
          {/* Header */}
          <motion.div className='text-center mb-8' variants={itemVariants}>
            <motion.div
              className='w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4'
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ duration: 0.2 }}
            >
              <Shield className='w-10 h-10 text-white' />
            </motion.div>
            <h1 className='text-4xl font-bold text-white mb-2'>Welcome Back</h1>
            <p className='text-white/80'>Sign in to your account to continue</p>
          </motion.div>

          {/* Form */}
          <motion.form onSubmit={handleSubmit(onSubmit)} className='space-y-6' variants={itemVariants}>
            <div>
              <Input
                type='email'
                placeholder='Enter your email'
                leftIcon={<Mail className='h-5 w-5 text-white/70' />}
                error={errors.email?.message}
                className='bg-white/20 border-white/30 text-white placeholder-white/70 focus:bg-white/30 focus:border-white/50'
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Please enter a valid email address',
                  },
                })}
              />
            </div>

            <div className='relative'>
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder='Enter your password'
                leftIcon={<Lock className='h-5 w-5 text-white/70' />}
                rightIcon={
                  <button
                    type='button'
                    onClick={() => setShowPassword(!showPassword)}
                    className='text-white/70 hover:text-white transition-colors duration-200'
                  >
                    {showPassword ? (
                      <EyeOff className='h-5 w-5' />
                    ) : (
                      <Eye className='h-5 w-5' />
                    )}
                  </button>
                }
                error={errors.password?.message}
                className='bg-white/20 border-white/30 text-white placeholder-white/70 focus:bg-white/30 focus:border-white/50 pr-12'
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters',
                  },
                })}
              />
            </div>

            <div className='flex items-center justify-between'>
              <div className='flex items-center'>
                <input
                  id='remember-me'
                  name='remember-me'
                  type='checkbox'
                  className='h-4 w-4 text-white focus:ring-white border-white/30 rounded bg-white/20'
                />
                <label
                  htmlFor='remember-me'
                  className='ml-2 block text-sm text-white/80'
                >
                  Remember me
                </label>
              </div>

              <div className='text-sm'>
                <Link
                  to={ROUTES.FORGOT_PASSWORD}
                  className='font-medium text-white hover:text-white/80 transition-colors duration-200'
                >
                  Forgot password?
                </Link>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                type='submit'
                size='lg'
                fullWidth
                loading={isLoading}
                disabled={isLoading}
                className='bg-white text-primary-600 hover:bg-gray-50 shadow-lg'
              >
                {isLoading ? 'Signing in...' : (
                  <>
                    Sign In
                    <ArrowRight className='h-4 w-4 ml-2' />
                  </>
                )}
              </Button>
            </motion.div>

            <div className='text-center'>
              <p className='text-sm text-white/80'>
                Don't have an account?{' '}
                <Link
                  to={ROUTES.REGISTER}
                  className='font-medium text-white hover:text-white/80 transition-colors duration-200'
                >
                  Sign up here
                </Link>
              </p>
            </div>
          </motion.form>

          {/* Google OAuth */}
          <motion.div className='mt-8' variants={itemVariants}>
            <div className='relative'>
              <div className='absolute inset-0 flex items-center'>
                <div className='w-full border-t border-white/30' />
              </div>
              <div className='relative flex justify-center text-sm'>
                <span className='px-2 bg-transparent text-white/70'>Or continue with</span>
              </div>
            </div>
            <div className='mt-6'>
              <GoogleAuth onSuccess={handleGoogleSuccess} />
            </div>
          </motion.div>
        </motion.div>

        {/* Footer */}
        <motion.div className='mt-8 text-center' variants={itemVariants}>
          <p className='text-white/60 text-sm'>
            Secure login with industry-standard encryption
          </p>
        </motion.div>
      </motion.div>
      <NotificationContainer />
    </div>
  );
};

export default LoginPage;

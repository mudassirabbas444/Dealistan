import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { Button, Input, LoadingSpinner } from '../../components';
import { useAdminAuth } from '../../context/AdminAuthContext';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const { login, isLoading } = useAdminAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await login({ email, password });
      if (response.success) {
        navigate('/admin', { replace: true });
      }
    } catch (err) {
      setError(err?.message || 'Invalid admin credentials');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-primary-500 via-secondary-500 to-accent-500 flex items-center justify-center p-4'>
      {/* Background Elements */}
      <div className='absolute inset-0 overflow-hidden'>
        <motion.div
          className='absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl'
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className='absolute bottom-20 right-10 w-24 h-24 bg-white/10 rounded-full blur-xl'
          animate={{
            y: [20, -20, 20],
            x: [10, -10, 10],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <motion.div
        className='relative z-10 w-full max-w-md'
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Back to Home Button */}
        <motion.button
          onClick={() => navigate('/')}
          className='mb-6 flex items-center text-white/80 hover:text-white transition-colors duration-200'
          variants={itemVariants}
          whileHover={{ x: -5 }}
        >
          <ArrowLeft className='w-4 h-4 mr-2' />
          Back to Home
        </motion.button>

        {/* Login Card */}
        <motion.div
          className='bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20'
          variants={itemVariants}
        >
          {/* Header */}
          <motion.div className='text-center mb-8' variants={itemVariants}>
            <motion.div
              className='w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4'
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ duration: 0.2 }}
            >
              <Shield className='w-8 h-8 text-white' />
            </motion.div>
            <h1 className='text-3xl font-bold text-white mb-2'>Admin Portal</h1>
            <p className='text-white/80'>Sign in to access the admin panel</p>
          </motion.div>

          {/* Form */}
          <motion.form onSubmit={handleSubmit} className='space-y-6' variants={itemVariants}>
            <div>
              <Input
                type='email'
                placeholder='Admin Email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className='bg-white/20 border-white/30 text-white placeholder-white/70 focus:bg-white/30 focus:border-white/50'
              />
            </div>
            
            <div className='relative'>
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder='Password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className='bg-white/20 border-white/30 text-white placeholder-white/70 focus:bg-white/30 focus:border-white/50 pr-12'
              />
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className='absolute right-3 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition-colors duration-200'
              >
                {showPassword ? <EyeOff className='w-5 h-5' /> : <Eye className='w-5 h-5' />}
              </button>
            </div>

            {error && (
              <motion.div
                className='text-red-300 text-sm bg-red-500/20 p-3 rounded-lg border border-red-500/30'
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                {error}
              </motion.div>
            )}

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                type='submit'
                className='w-full bg-white text-primary-600 hover:bg-gray-50 shadow-lg'
                disabled={isLoading}
              >
                {isLoading ? (
                  <LoadingSpinner size='sm' />
                ) : (
                  'Sign In as Admin'
                )}
              </Button>
            </motion.div>
          </motion.form>

          {/* Footer */}
          <motion.div className='mt-8 text-center' variants={itemVariants}>
            <p className='text-white/60 text-sm'>
              Authorized personnel only
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AdminLoginPage;



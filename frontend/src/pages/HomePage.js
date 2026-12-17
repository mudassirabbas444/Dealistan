import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import categoryService from '../services/category';
import { Search, Plus, Shield, Users, Zap, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '../components';

const HomePage = () => {
  // Fetch root categories (no parent)
  const { data: categories, isLoading: categoriesLoading, error: categoriesError } = useQuery({
    queryKey: ['home-categories'],
    queryFn: async () => {
      const response = await categoryService.getCategories({ parentCategory: 'null', isActive: true, limit: 12 });
      return response.data?.categories || [];
    }
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className='min-h-screen'>
      {/* Hero Section */}
      <section className='relative overflow-hidden bg-gradient-hero'>
        {/* Animated Background Elements */}
        <div className='absolute inset-0'>
          <motion.div
            className='absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl'
            variants={floatingVariants}
            animate="animate"
          />
          <motion.div
            className='absolute top-40 right-20 w-32 h-32 bg-secondary-400/20 rounded-full blur-2xl'
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 1 }}
          />
          <motion.div
            className='absolute bottom-20 left-1/4 w-24 h-24 bg-accent-400/15 rounded-full blur-xl'
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 2 }}
          />
        </div>

        <div className='container-custom section-padding relative z-10'>
          <motion.div 
            className='max-w-4xl mx-auto text-center'
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className='mb-6'>
              <motion.div
                className='inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-8'
                whileHover={{ scale: 1.05 }}
              >
                <Sparkles className='w-4 h-4 mr-2' />
                Welcome to the Future of Trading
              </motion.div>
            </motion.div>

            <motion.h1 
              className='text-5xl md:text-7xl font-bold mb-6 text-white'
              variants={itemVariants}
            >
              <motion.span 
                className='block'
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Buy & Sell
              </motion.span>
              <motion.span 
                className='block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent'
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Anything, Anywhere
              </motion.span>
            </motion.h1>

            <motion.p 
              className='text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto'
              variants={itemVariants}
            >
              The leading classified ads marketplace connecting buyers and sellers across the globe with trust, security, and innovation.
            </motion.p>

            <motion.div 
              className='flex flex-col sm:flex-row gap-4 justify-center items-center'
              variants={itemVariants}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to='/products'>
                  <Button
                    size='lg'
                    variant='secondary'
                    className='w-full sm:w-auto bg-white text-primary-600 hover:bg-gray-50 shadow-xl'
                  >
                    <Search className='h-5 w-5 mr-2' />
                    Browse Products
                    <ArrowRight className='h-4 w-4 ml-2' />
                  </Button>
                </Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to='/products/create'>
                  <Button
                    size='lg'
                    variant='outline'
                    className='w-full sm:w-auto border-white/30 text-white hover:bg-white/10 backdrop-blur-sm'
                  >
                    <Plus className='h-5 w-5 mr-2' />
                    Sell Item
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className='section-padding bg-white dark:bg-gray-800'>
        <div className='container-custom'>
          <motion.div 
            className='text-center mb-16'
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className='text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4'>
              Why Choose Dealistaan?
            </h2>
            <p className='text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto'>
              We provide the best platform for buying and selling with trust,
              security, and convenience.
            </p>
          </motion.div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <motion.div 
              className='text-center group'
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <motion.div 
                className='w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl group-hover:shadow-primary-500/25 transition-all duration-300'
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Shield className='h-10 w-10 text-white' />
              </motion.div>
              <h3 className='text-xl font-semibold text-gray-900 dark:text-white mb-4'>
                Safe & Secure
              </h3>
              <p className='text-gray-600 dark:text-gray-300'>
                Your transactions are protected with our advanced security
                measures and verified seller system.
              </p>
            </motion.div>

            <motion.div 
              className='text-center group'
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <motion.div 
                className='w-20 h-20 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl group-hover:shadow-secondary-500/25 transition-all duration-300'
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Users className='h-10 w-10 text-white' />
              </motion.div>
              <h3 className='text-xl font-semibold text-gray-900 dark:text-white mb-4'>
                Trusted Community
              </h3>
              <p className='text-gray-600 dark:text-gray-300'>
                Join millions of users who trust Dealistaan for their buying and
                selling needs.
              </p>
            </motion.div>

            <motion.div 
              className='text-center group'
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <motion.div 
                className='w-20 h-20 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl group-hover:shadow-accent-500/25 transition-all duration-300'
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Zap className='h-10 w-10 text-white' />
              </motion.div>
              <h3 className='text-xl font-semibold text-gray-900 dark:text-white mb-4'>
                Fast & Easy
              </h3>
              <p className='text-gray-600 dark:text-gray-300'>
                List your items in minutes and start selling to interested
                buyers in your area.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className='section-padding bg-gray-50 dark:bg-gray-900'>
        <div className='container-custom'>
          <motion.div 
            className='text-center mb-16'
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className='text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4'>
              Popular Categories
            </h2>
            <p className='text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8'>
              Explore our most popular categories and find exactly what you're
              looking for.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to='/categories'>
                <Button variant='outline' className='border-primary-500 text-primary-600 hover:bg-primary-50'>
                  View All Categories
                  <ArrowRight className='h-4 w-4 ml-2' />
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6'>
            {categoriesLoading ? (
              // Loading skeleton
              Array.from({ length: 6 }).map((_, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className='card p-6 text-center'
                >
                  <div className='w-16 h-16 mx-auto mb-4 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse' />
                  <div className='h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse' />
                </motion.div>
              ))
            ) : categoriesError ? (
              // Error state
              <div className='col-span-full text-center py-12'>
                <p className='text-gray-600 dark:text-gray-400 mb-4'>Failed to load categories</p>
                <Button variant='outline' onClick={() => window.location.reload()}>
                  Try Again
                </Button>
              </div>
            ) : Array.isArray(categories) && categories.length > 0 ? (
              // Categories
              categories.map((category, index) => (
                <motion.div
                  key={category._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link
                    to={`/products?category=${category._id}`}
                    className='card card-hover p-6 text-center group block'
                  >
                    <motion.div 
                      className='w-16 h-16 mx-auto mb-4 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow duration-300'
                      whileHover={{ scale: 1.1, rotate: 2 }}
                      transition={{ duration: 0.2 }}
                    >
                      {category.image ? (
                        <img 
                          src={category.image} 
                          alt={category.name}
                          className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-300'
                        />
                      ) : category.icon ? (
                        <span className='text-3xl group-hover:scale-110 transition-transform duration-300'>{category.icon}</span>
                      ) : (
                        <span className='text-3xl group-hover:scale-110 transition-transform duration-300'>📦</span>
                      )}
                    </motion.div>
                    <h3 className='font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300'>
                      {category.name}
                    </h3>
                  </Link>
                </motion.div>
              ))
            ) : (
              // Empty state
              <div className='col-span-full text-center py-12'>
                <div className='text-6xl mb-4'>📂</div>
                <p className='text-gray-600 dark:text-gray-400 mb-4'>No categories available</p>
                <Link to='/categories'>
                  <Button variant='outline'>Browse Categories</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='section-padding bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-500 relative overflow-hidden'>
        {/* Background Elements */}
        <div className='absolute inset-0'>
          <motion.div
            className='absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl'
            variants={floatingVariants}
            animate="animate"
          />
          <motion.div
            className='absolute bottom-10 left-10 w-24 h-24 bg-accent-400/20 rounded-full blur-xl'
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 1 }}
          />
        </div>

        <div className='container-custom text-center relative z-10'>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className='text-3xl md:text-4xl font-bold mb-4 text-white'>
              Ready to Get Started?
            </h2>
            <p className='text-xl text-white/90 mb-8 max-w-2xl mx-auto'>
              Join thousands of satisfied users who have found great deals on
              Dealistaan.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to='/register'>
                  <Button 
                    size='lg' 
                    variant='secondary'
                    className='bg-white text-primary-600 hover:bg-gray-50 shadow-xl'
                  >
                    Create Account
                    <ArrowRight className='h-4 w-4 ml-2' />
                  </Button>
                </Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to='/products'>
                  <Button
                    size='lg'
                    variant='outline'
                    className='border-white/30 text-white hover:bg-white/10 backdrop-blur-sm'
                  >
                    Browse Products
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

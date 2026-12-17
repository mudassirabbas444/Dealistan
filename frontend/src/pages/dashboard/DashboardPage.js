import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { 
  Package, 
  Eye, 
  MessageCircle, 
  Heart, 
  Plus, 
  TrendingUp,
  Users,
  DollarSign,
  Clock,
  CheckCircle,
  ArrowRight,
  Sparkles,
  BarChart3,
  Activity
} from 'lucide-react';
import { Button, LoadingSpinner } from '../../components';
import { useAuth } from '../../hooks/useAuth';
import { useFavoritesCount } from '../../hooks/useFavorites';
import productService from '../../services/product';
import messageService from '../../services/message';
import { formatCurrency, formatRelativeTime } from '../../utils';

const DashboardPage = () => {
  const { user, isAuthenticated } = useAuth();

  // Fetch user's products
  const {
    data: userProducts,
    isLoading: productsLoading,
    error: productsError
  } = useQuery({
    queryKey: ['user-products'],
    queryFn: async () => {
      const response = await productService.getProductsBySeller(user?.id);
      return response.data?.products || [];
    },
    enabled: !!user
  });

  // Fetch user's messages
  const {
    data: userMessages,
    isLoading: messagesLoading,
    error: messagesError
  } = useQuery({
    queryKey: ['user-messages'],
    queryFn: async () => {
      const response = await messageService.getConversations();
      const raw = response?.data?.conversations || response.data?.data?.conversations || [];
      // Normalize to a consistent shape used by MessagesPage
      return raw.map((c) => ({
        otherUser: c?.otherUser || { _id: c?._id, name: c?.otherUser?.name || 'User' },
        product: c?.lastMessage?.product || c.productInfo?.[0] || null,
        latestMessage: c.lastMessage,
        unreadCount: c.unreadCount || 0,
      }));
    },
    enabled: !!user
  });

  // Fetch user's favorites count
  const {
    data: favoritesCount,
    isLoading: favoritesLoading,
    error: favoritesError
  } = useFavoritesCount();

  if (!isAuthenticated) {
    return (
      <div className='min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center'>
        <div className='text-center'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className='text-3xl font-bold text-gray-900 dark:text-white mb-4'>Dashboard</h1>
            <p className='text-gray-600 dark:text-gray-400 mb-8'>Please login to access your dashboard</p>
            <Link to='/login'>
              <Button>Login</Button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  const isLoading = productsLoading || messagesLoading || favoritesLoading;
  const hasError = productsError || messagesError || favoritesError;

  // Calculate stats
  const productsArray = Array.isArray(userProducts) ? userProducts : [];
  const messagesArray = Array.isArray(userMessages) ? userMessages : [];
  
  const totalProducts = productsArray.length;
  const activeProducts = productsArray.filter(p => p.status === 'approved').length;
  const pendingProducts = productsArray.filter(p => p.status === 'pending').length;
  const soldProducts = productsArray.filter(p => p.status === 'sold').length;
  const totalViews = productsArray.reduce((sum, p) => sum + (p.views || 0), 0);
  const recentProducts = productsArray.slice(0, 5);
  const recentMessages = messagesArray.slice(0, 5);

  if (isLoading) {
    return (
      <div className='min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center'>
        <div className='text-center'>
          <LoadingSpinner size='lg' />
          <p className='mt-4 text-gray-600 dark:text-gray-400'>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className='min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center'>
        <div className='text-center'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className='text-2xl font-bold text-gray-900 dark:text-white mb-4'>Error Loading Dashboard</h1>
            <p className='text-gray-600 dark:text-gray-400 mb-8'>Something went wrong while loading your dashboard data.</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </motion.div>
        </div>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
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

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3 },
    },
  };

  return (
    <div className='min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-700'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header */}
          <motion.div className='flex flex-col md:flex-row justify-between items-start md:items-center mb-8' variants={itemVariants}>
            <div>
              <h1 className='text-4xl font-bold text-gray-900 dark:text-white mb-2'>
                Welcome back, {user?.name}! 👋
              </h1>
              <p className='text-gray-600 dark:text-gray-400'>
                Here's an overview of your account and activities
              </p>
            </div>
            <Link to='/products/create'>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className='mt-4 md:mt-0 bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 shadow-lg'>
                  <Plus className='h-5 w-5 mr-2' />
                  Sell New Item
                  <ArrowRight className='h-4 w-4 ml-2' />
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Stats Cards */}
          <motion.div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8' variants={itemVariants}>
            <motion.div
              className='bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-dark-soft p-6 border border-gray-200 dark:border-gray-700 relative overflow-hidden group'
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className='absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
              <div className='relative z-10 flex items-center justify-between'>
                <div>
                  <p className='text-sm text-gray-600 dark:text-gray-400'>Total Products</p>
                  <p className='text-3xl font-bold text-gray-900 dark:text-white'>{totalProducts}</p>
                </div>
                <div className='p-3 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-lg'>
                  <Package className='h-6 w-6 text-white' />
                </div>
              </div>
            </motion.div>

            <motion.div
              className='bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-dark-soft p-6 border border-gray-200 dark:border-gray-700 relative overflow-hidden group'
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className='absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
              <div className='relative z-10 flex items-center justify-between'>
                <div>
                  <p className='text-sm text-gray-600 dark:text-gray-400'>Active Products</p>
                  <p className='text-3xl font-bold text-gray-900 dark:text-white'>{activeProducts}</p>
                </div>
                <div className='p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg'>
                  <CheckCircle className='h-6 w-6 text-white' />
                </div>
              </div>
            </motion.div>

            <motion.div
              className='bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-dark-soft p-6 border border-gray-200 dark:border-gray-700 relative overflow-hidden group'
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className='absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
              <div className='relative z-10 flex items-center justify-between'>
                <div>
                  <p className='text-sm text-gray-600 dark:text-gray-400'>Total Views</p>
                  <p className='text-3xl font-bold text-gray-900 dark:text-white'>{totalViews}</p>
                </div>
                <div className='p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg'>
                  <Eye className='h-6 w-6 text-white' />
                </div>
              </div>
            </motion.div>

            <motion.div
              className='bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-dark-soft p-6 border border-gray-200 dark:border-gray-700 relative overflow-hidden group'
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className='absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
              <div className='relative z-10 flex items-center justify-between'>
                <div>
                  <p className='text-sm text-gray-600 dark:text-gray-400'>Favorites</p>
                  <p className='text-3xl font-bold text-gray-900 dark:text-white'>{favoritesCount || 0}</p>
                </div>
                <div className='p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg'>
                  <Heart className='h-6 w-6 text-white' />
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            className='bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-dark-soft p-6 mb-8 border border-gray-200 dark:border-gray-700'
            variants={itemVariants}
          >
            <h2 className='text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2'>
              <Sparkles className='h-6 w-6 text-primary-500' />
              Quick Actions
            </h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
              <Link to='/products/create'>
                <motion.div
                  className='p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-primary-300 dark:hover:border-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-300 cursor-pointer group'
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className='flex items-center gap-3'>
                    <div className='p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg group-hover:scale-110 transition-transform duration-200'>
                      <Plus className='h-6 w-6 text-white' />
                    </div>
                    <div>
                      <h3 className='font-medium text-gray-900 dark:text-white'>Sell Item</h3>
                      <p className='text-sm text-gray-600 dark:text-gray-400'>Create a new product listing</p>
                    </div>
                  </div>
                </motion.div>
              </Link>

              <Link to='/my-products'>
                <motion.div
                  className='p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-primary-300 dark:hover:border-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-300 cursor-pointer group'
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className='flex items-center gap-3'>
                    <div className='p-2 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-lg group-hover:scale-110 transition-transform duration-200'>
                      <Package className='h-6 w-6 text-white' />
                    </div>
                    <div>
                      <h3 className='font-medium text-gray-900 dark:text-white'>My Products</h3>
                      <p className='text-sm text-gray-600 dark:text-gray-400'>Manage your listings</p>
                    </div>
                  </div>
                </motion.div>
              </Link>

              <Link to='/favorites'>
                <motion.div
                  className='p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-primary-300 dark:hover:border-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-300 cursor-pointer group'
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className='flex items-center gap-3'>
                    <div className='p-2 bg-gradient-to-br from-red-500 to-red-600 rounded-lg group-hover:scale-110 transition-transform duration-200'>
                      <Heart className='h-6 w-6 text-white' />
                    </div>
                    <div>
                      <h3 className='font-medium text-gray-900 dark:text-white'>Favorites</h3>
                      <p className='text-sm text-gray-600 dark:text-gray-400'>View your saved items</p>
                    </div>
                  </div>
                </motion.div>
              </Link>

              <Link to='/messages'>
                <motion.div
                  className='p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-primary-300 dark:hover:border-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-300 cursor-pointer group'
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className='flex items-center gap-3'>
                    <div className='p-2 bg-gradient-to-br from-accent-500 to-accent-600 rounded-lg group-hover:scale-110 transition-transform duration-200'>
                      <MessageCircle className='h-6 w-6 text-white' />
                    </div>
                    <div>
                      <h3 className='font-medium text-gray-900 dark:text-white'>Messages</h3>
                      <p className='text-sm text-gray-600 dark:text-gray-400'>View your conversations</p>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </div>
          </motion.div>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
            {/* Recent Products */}
            <motion.div
              className='bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-dark-soft p-6 border border-gray-200 dark:border-gray-700'
              variants={itemVariants}
            >
              <div className='flex items-center justify-between mb-6'>
                <h2 className='text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2'>
                  <BarChart3 className='h-5 w-5 text-primary-500' />
                  Recent Products
                </h2>
                <Link to='/my-products'>
                  <Button variant='outline' size='sm'>
                    View All
                    <ArrowRight className='h-4 w-4 ml-1' />
                  </Button>
                </Link>
              </div>

              {productsArray.length === 0 ? (
                <div className='text-center py-8'>
                  <Package className='h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4' />
                  <p className='text-gray-600 dark:text-gray-400 mb-4'>No products yet</p>
                  <Link to='/products/create'>
                    <Button size='sm'>
                      <Plus className='h-4 w-4 mr-2' />
                      Create First Product
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className='space-y-4'>
                  {recentProducts.map((product, index) => (
                    <motion.div
                      key={product._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        to={`/products/${product._id}`}
                        className='block'
                      >
                        <div className='flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200 group'>
                          <div className='w-12 h-12 bg-gray-200 dark:bg-gray-600 rounded-xl overflow-hidden flex-shrink-0'>
                            {product.images?.[0]?.url ? (
                              <img
                                src={product.images[0].url}
                                alt={product.title}
                                className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-200'
                              />
                            ) : (
                              <div className='w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500 text-xs'>
                                📷
                              </div>
                            )}
                          </div>
                          <div className='flex-1 min-w-0'>
                            <h3 className='font-medium text-gray-900 dark:text-white truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200'>
                              {product.title}
                            </h3>
                            <div className='flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400'>
                              <span className='font-semibold text-primary-600 dark:text-primary-400'>{formatCurrency(product.price)}</span>
                              <span>•</span>
                              <span>{product.views || 0} views</span>
                              <span>•</span>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                product.status === 'approved'
                                  ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                                  : product.status === 'pending'
                                  ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                                  : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                              }`}>
                                {product.status}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Recent Messages */}
            <motion.div
              className='bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-dark-soft p-6 border border-gray-200 dark:border-gray-700'
              variants={itemVariants}
            >
              <div className='flex items-center justify-between mb-6'>
                <h2 className='text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2'>
                  <Activity className='h-5 w-5 text-secondary-500' />
                  Recent Messages
                </h2>
                <Link to='/messages'>
                  <Button variant='outline' size='sm'>
                    View All
                    <ArrowRight className='h-4 w-4 ml-1' />
                  </Button>
                </Link>
              </div>

              {messagesArray.length === 0 ? (
                <div className='text-center py-8'>
                  <MessageCircle className='h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4' />
                  <p className='text-gray-600 dark:text-gray-400 mb-4'>No messages yet</p>
                  <p className='text-sm text-gray-500 dark:text-gray-500'>
                    Start selling to receive messages from buyers
                  </p>
                </div>
              ) : (
                <div className='space-y-4'>
                  {recentMessages.map((conversation, index) => (
                    <motion.div
                      key={conversation.otherUser?._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        to={`/messages?user=${conversation.otherUser?._id}`}
                      >
                        <div className='flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200 group'>
                          <div className='w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center flex-shrink-0'>
                            <span className='text-white font-semibold text-lg'>
                              {conversation.otherUser?.name?.charAt(0) || 'U'}
                            </span>
                          </div>
                          <div className='flex-1 min-w-0'>
                            <h3 className='font-medium text-gray-900 dark:text-white truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200'>
                              {conversation.otherUser?.name || 'Unknown User'}
                            </h3>
                            {conversation.product && (
                              <p className='text-xs text-gray-500 dark:text-gray-400 truncate'>
                                {conversation.product.title}
                              </p>
                            )}
                            <p className={`text-sm truncate ${conversation.unreadCount > 0 ? 'text-gray-900 dark:text-white font-medium' : 'text-gray-600 dark:text-gray-400'}`}>
                              {conversation.latestMessage?.content || ''}
                            </p>
                            <div className='flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mt-1'>
                              <Clock className='h-3 w-3' />
                              {formatRelativeTime(conversation.latestMessage?.createdAt)}
                              {conversation.unreadCount > 0 && (
                                <>
                                  <span>•</span>
                                  <span className='text-primary-600 dark:text-primary-400 font-medium'>Unread</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* Product Status Overview */}
          {totalProducts > 0 && (
            <motion.div
              className='bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-dark-soft p-6 mt-8 border border-gray-200 dark:border-gray-700'
              variants={itemVariants}
            >
              <h2 className='text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2'>
                <TrendingUp className='h-5 w-5 text-accent-500' />
                Product Status Overview
              </h2>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                <motion.div
                  className='text-center p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl border border-green-200 dark:border-green-800'
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <CheckCircle className='h-8 w-8 text-green-600 dark:text-green-400 mx-auto mb-2' />
                  <p className='text-2xl font-bold text-green-600 dark:text-green-400'>{activeProducts}</p>
                  <p className='text-sm text-gray-600 dark:text-gray-400'>Active Products</p>
                </motion.div>
                <motion.div
                  className='text-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-xl border border-yellow-200 dark:border-yellow-800'
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <Clock className='h-8 w-8 text-yellow-600 dark:text-yellow-400 mx-auto mb-2' />
                  <p className='text-2xl font-bold text-yellow-600 dark:text-yellow-400'>{pendingProducts}</p>
                  <p className='text-sm text-gray-600 dark:text-gray-400'>Pending Review</p>
                </motion.div>
                <motion.div
                  className='text-center p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 rounded-xl border border-gray-200 dark:border-gray-600'
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <TrendingUp className='h-8 w-8 text-gray-600 dark:text-gray-400 mx-auto mb-2' />
                  <p className='text-2xl font-bold text-gray-600 dark:text-gray-400'>{soldProducts}</p>
                  <p className='text-sm text-gray-600 dark:text-gray-400'>Sold Items</p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;

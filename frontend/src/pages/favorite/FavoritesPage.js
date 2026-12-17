import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { useFavorites, useFavoritesCount, useClearAllFavorites } from '../../hooks/useFavorites';
import { useRequireAuth } from '../../hooks/useAuth';
import { Layout, Button, LoadingSpinner, ProductCard } from '../../components';
import { Grid, List, Heart, Trash2, Search, Sparkles, Star, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../../utils';

const FavoritesPage = () => {
  useRequireAuth();
  
  const { user } = useAuth();
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 }
    },
    hover: {
      scale: 1.02,
      transition: { duration: 0.2 }
    }
  };

  // Fetch user's favorites
  const {
    data: favorites,
    isLoading,
    error,
    refetch
  } = useFavorites({
    page: 1,
    limit: 50,
    sortBy: 'addedAt',
    sortOrder: 'desc'
  });

  // Fetch favorites count
  const { data: favoritesCount } = useFavoritesCount();

  // Clear all favorites mutation
  const clearAllFavorites = useClearAllFavorites();

  // Filter favorites based on search query
  const filteredFavorites = Array.isArray(favorites) 
    ? favorites.filter(product =>
        product.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.location?.city?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleClearAll = async () => {
    try {
      await clearAllFavorites.mutateAsync();
      setShowClearConfirm(false);
      refetch();
    } catch (error) {
      console.error('Error clearing favorites:', error);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-700 flex items-center justify-center">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="text-6xl mb-6"
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            🔐
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Please log in to view your favorites
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            You need to be logged in to access your favorite products.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button href="/login" className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <ArrowRight className="h-4 w-4 mr-2" />
              Go to Login
            </Button>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>My Favorites - Dealistaan</title>
        <meta name="description" content="View and manage your favorite products" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div 
            className="mb-8"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                <Heart className="h-8 w-8 text-red-500 dark:text-red-400" />
              </motion.div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                My Favorites
              </h1>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="h-6 w-6 text-yellow-500" />
              </motion.div>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              {favoritesCount ? `${favoritesCount} products` : '0 products'} saved to your favorites
            </p>
          </motion.div>

          {/* Search and Actions */}
          <motion.div 
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-dark-soft p-6 mb-8 border border-gray-200 dark:border-gray-700"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                <input
                  type="text"
                  placeholder="Search favorites..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-300"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                {/* View Controls */}
                <div className="flex gap-1 border border-gray-300 dark:border-gray-600 rounded-xl p-1 bg-gray-50 dark:bg-gray-700">
                  <motion.button
                    className={`p-2 rounded-lg transition-all duration-300 ${
                      viewMode === 'grid' 
                        ? 'bg-primary-600 text-white shadow-md' 
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-600'
                    }`}
                    onClick={() => setViewMode('grid')}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Grid className="h-4 w-4" />
                  </motion.button>
                  <motion.button
                    className={`p-2 rounded-lg transition-all duration-300 ${
                      viewMode === 'list' 
                        ? 'bg-primary-600 text-white shadow-md' 
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-600'
                    }`}
                    onClick={() => setViewMode('list')}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <List className="h-4 w-4" />
                  </motion.button>
                </div>

                {/* Clear All Button */}
                {Array.isArray(favorites) && favorites.length > 0 && (
                  <motion.button
                    className="flex items-center gap-2 px-4 py-2 text-red-600 dark:text-red-400 border border-red-300 dark:border-red-600 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300"
                    onClick={() => setShowClearConfirm(true)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Trash2 className="h-4 w-4" />
                    Clear All
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Clear Confirmation Modal */}
          {showClearConfirm && (
            <motion.div 
              className="fixed inset-0 bg-black bg-opacity-50 dark:bg-black dark:bg-opacity-70 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div 
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md mx-4 border border-gray-200 dark:border-gray-700 shadow-2xl"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                    <Trash2 className="h-5 w-5 text-red-600 dark:text-red-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Clear All Favorites
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Are you sure you want to remove all products from your favorites? This action cannot be undone.
                </p>
                <div className="flex gap-3 justify-end">
                  <motion.button
                    className="px-4 py-2 text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300"
                    onClick={() => setShowClearConfirm(false)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    className="px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all duration-300 disabled:opacity-50"
                    onClick={handleClearAll}
                    disabled={clearAllFavorites.isLoading}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {clearAllFavorites.isLoading ? 'Clearing...' : 'Clear All'}
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Content */}
          {isLoading ? (
            <motion.div 
              className="flex justify-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <LoadingSpinner size="lg" />
            </motion.div>
          ) : error ? (
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="text-6xl mb-4">⚠️</div>
              <p className="text-red-600 dark:text-red-400 mb-4">Error loading favorites</p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button onClick={() => refetch()} className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Retry
                </Button>
              </motion.div>
            </motion.div>
          ) : !Array.isArray(favorites) || favorites.length === 0 ? (
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <motion.div 
                className="text-6xl mb-4"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                💔
              </motion.div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No Favorites Yet
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Start building your collection by adding products you love to your favorites.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button href="/products" className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <Star className="h-4 w-4 mr-2" />
                  Browse Products
                </Button>
              </motion.div>
            </motion.div>
          ) : filteredFavorites.length === 0 ? (
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <motion.div 
                className="text-4xl mb-4"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                🔍
              </motion.div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No Results Found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                No favorites match your search criteria.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="outline"
                  onClick={() => setSearchQuery('')}
                  className="border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 px-6 py-3 rounded-xl transition-all duration-300"
                >
                  Clear Search
                </Button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Results Summary */}
              <motion.div 
                className="mb-6"
                variants={itemVariants}
              >
                <p className="text-gray-600 dark:text-gray-400">
                  {searchQuery 
                    ? `${filteredFavorites.length} of ${favorites.length} favorites found`
                    : `${filteredFavorites.length} favorites`
                  }
                </p>
              </motion.div>

              {/* Favorites Grid/List */}
              <motion.div 
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                    : 'space-y-4'
                }
                variants={containerVariants}
              >
                {filteredFavorites.map((product, index) => (
                  <motion.div
                    key={product._id}
                    variants={cardVariants}
                    whileHover="hover"
                  >
                    <ProductCard
                      product={product}
                      viewMode={viewMode}
                      showFavoriteButton={true}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};

export default FavoritesPage;

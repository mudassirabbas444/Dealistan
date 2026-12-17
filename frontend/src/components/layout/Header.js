import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Menu,
  X,
  User,
  Heart,
  MessageCircle,
  Plus,
  Settings,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useApp } from '../../context/AppContext';
import { useFavoritesCount } from '../../hooks/useFavorites';
import { useSocket } from '../../context/SocketContext';
import { ThemeToggle } from '../ui';
import BurgerMenu from './BurgerMenu';
import { cn } from '../../utils';

const Header = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { searchQuery, setSearchQuery, toggleSidebar } = useApp();
  const { data: favoritesCount } = useFavoritesCount();
  const { unreadCount, isConnected } = useSocket();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/products');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsUserMenuOpen(false);
  };

  const handleCreateProduct = () => {
    if (isAuthenticated) {
      navigate('/products/create');
    } else {
      navigate('/login');
    }
  };

  return (
    <motion.header 
      className={cn(
        'sticky top-0 z-50 transition-all duration-500',
        isScrolled 
          ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-lg border-b border-gray-200/50 dark:border-gray-700/50' 
          : 'bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700'
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          {/* Logo */}
          <motion.div 
            className='flex items-center'
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Link to='/' className='flex items-center space-x-2'>
              <motion.div 
                className='w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-lg'
                whileHover={{ rotate: 5 }}
                transition={{ duration: 0.2 }}
              >
                <span className='text-white font-bold text-lg'>D</span>
              </motion.div>
              <span className='text-xl font-bold text-gray-900 dark:text-white'>
                Dealistaan
              </span>
            </Link>
          </motion.div>

          {/* Search Bar - Desktop */}
          <div className='hidden md:flex flex-1 max-w-lg mx-8'>
            <form onSubmit={handleSearch} className='w-full'>
              <motion.div 
                className='relative'
                whileFocus={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <input
                  type='text'
                  placeholder='Search for products...'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className='w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300'
                />
                <Search className='absolute left-3 top-2.5 h-5 w-5 text-gray-400 dark:text-gray-500' />
              </motion.div>
            </form>
          </div>

          {/* Navigation Links - Desktop */}
          <nav className='hidden md:flex items-center space-x-4'>
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
              <Link 
                to='/' 
                className='text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300 relative group'
              >
                Home
                <span className='absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-secondary-500 group-hover:w-full transition-all duration-300'></span>
              </Link>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
              <Link 
                to='/products' 
                className='text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300 relative group'
              >
                Products
                <span className='absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-secondary-500 group-hover:w-full transition-all duration-300'></span>
              </Link>
            </motion.div>
            
            {/* Create Product Button */}
            <motion.button
              onClick={handleCreateProduct}
              className='inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-primary-500/25'
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className='h-4 w-4 mr-2' />
              Sell Item
            </motion.button>

            {/* Theme Toggle */}
            <ThemeToggle />

            {isAuthenticated ? (
              <>
                {/* Messages */}
                <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                  <Link
                    to='/messages'
                    className='relative p-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300'
                  >
                    <MessageCircle className={cn(
                      'h-6 w-6',
                      !isConnected && 'opacity-50'
                    )} />
                    {unreadCount > 0 && (
                      <motion.span 
                        className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center'
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {unreadCount > 99 ? '99+' : unreadCount}
                      </motion.span>
                    )}
                    {!isConnected && (
                      <div className='absolute -bottom-1 -right-1 w-2 h-2 bg-yellow-500 rounded-full' title='Disconnected' />
                    )}
                  </Link>
                </motion.div>

                {/* Favorites */}
                <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                  <Link
                    to='/favorites'
                    className='relative p-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300'
                  >
                    <Heart className='h-6 w-6' />
                    {favoritesCount > 0 && (
                      <motion.span 
                        className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center'
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {favoritesCount > 99 ? '99+' : favoritesCount}
                      </motion.span>
                    )}
                  </Link>
                </motion.div>

                {/* User Menu */}
                <div className='relative'>
                  <motion.button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className='flex items-center space-x-2 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300'
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className='w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center shadow-lg'>
                      <User className='h-4 w-4 text-white' />
                    </div>
                    <span className='text-sm font-medium text-gray-700 dark:text-gray-300'>
                      {user?.name || 'User'}
                    </span>
                  </motion.button>

                  {/* User Dropdown */}
                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div 
                        className='absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-50'
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Link
                          to='/profile'
                          className='flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200'
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <User className='h-4 w-4 mr-3' />
                          Profile
                        </Link>
                        <Link
                          to='/dashboard'
                          className='flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200'
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <Settings className='h-4 w-4 mr-3' />
                          Dashboard
                        </Link>
                        <hr className='my-1 border-gray-200 dark:border-gray-700' />
                        <button
                          onClick={handleLogout}
                          className='flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200'
                        >
                          <LogOut className='h-4 w-4 mr-3' />
                          Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className='flex items-center space-x-3'>
                <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                  <Link
                    to='/login'
                    className='text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300'
                  >
                    Login
                  </Link>
                </motion.div>
                <motion.button
                  className='inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-primary-500/25'
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link to='/register'>Sign Up</Link>
                </motion.button>
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className='md:hidden flex items-center space-x-2'>
            <ThemeToggle />
            <BurgerMenu />
          </div>
        </div>

        {/* Mobile Search Bar */}
        <motion.div 
          className='md:hidden pb-4'
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
        >
          <form onSubmit={handleSearch}>
            <div className='relative'>
              <input
                type='text'
                placeholder='Search for products...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300'
              />
              <Search className='absolute left-3 top-2.5 h-5 w-5 text-gray-400 dark:text-gray-500' />
            </div>
          </form>
        </motion.div>
      </div>

      {/* Overlay for user menu */}
      <AnimatePresence>
        {isUserMenuOpen && (
          <motion.div
            className='fixed inset-0 z-40'
            onClick={() => setIsUserMenuOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;

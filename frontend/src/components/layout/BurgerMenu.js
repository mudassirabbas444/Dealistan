import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Home,
  Package,
  MessageCircle,
  Heart,
  User,
  Settings,
  LogOut,
  Plus,
  Search,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useFavoritesCount } from '../../hooks/useFavorites';
import { useSocket } from '../../context/SocketContext';
import { cn } from '../../utils';

const BurgerMenu = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { data: favoritesCount } = useFavoritesCount();
  const { unreadCount } = useSocket();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const handleCreateProduct = () => {
    if (isAuthenticated) {
      navigate('/products/create');
    } else {
      navigate('/login');
    }
    setIsOpen(false);
  };

  const menuItems = [
    { icon: Home, label: 'Home', path: '/', show: true },
    { icon: Package, label: 'Products', path: '/products', show: true },
    { icon: Search, label: 'Search', path: '/search', show: true },
    { icon: Plus, label: 'Sell Item', path: null, action: handleCreateProduct, show: true },
    { icon: MessageCircle, label: 'Messages', path: '/messages', badge: unreadCount, show: isAuthenticated },
    { icon: Heart, label: 'Favorites', path: '/favorites', badge: favoritesCount, show: isAuthenticated },
    { icon: User, label: 'Profile', path: '/profile', show: isAuthenticated },
    { icon: Settings, label: 'Dashboard', path: '/dashboard', show: isAuthenticated },
  ];

  return (
    <div className='relative' ref={menuRef}>
      {/* Burger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'p-2 rounded-lg transition-colors duration-300',
          isOpen
            ? 'bg-primary-100 text-primary-600'
            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
        )}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label='Toggle menu'
      >
        {isOpen ? (
          <X className='h-6 w-6' />
        ) : (
          <Menu className='h-6 w-6' />
        )}
      </motion.button>

      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className='fixed inset-0 bg-black/50 z-40'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
            />
            
            {/* Menu Panel */}
            <motion.div
              className='fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-white dark:bg-gray-900 shadow-2xl z-50 overflow-y-auto'
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {/* Header */}
              <div className='p-6 border-b border-gray-200 dark:border-gray-700'>
                <div className='flex items-center justify-between mb-4'>
                  <h2 className='text-xl font-bold text-gray-900 dark:text-white'>
                    Menu
                  </h2>
                  <button
                    onClick={() => setIsOpen(false)}
                    className='p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors'
                  >
                    <X className='h-5 w-5 text-gray-600 dark:text-gray-400' />
                  </button>
                </div>
                
                {isAuthenticated && user && (
                  <div className='flex items-center gap-3'>
                    <div className='w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center'>
                      <User className='h-6 w-6 text-white' />
                    </div>
                    <div>
                      <p className='font-semibold text-gray-900 dark:text-white'>
                        {user.name || 'User'}
                      </p>
                      <p className='text-sm text-gray-500 dark:text-gray-400'>
                        {user.email}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Menu Items */}
              <nav className='p-4'>
                <div className='space-y-2'>
                  {menuItems.map((item, index) => {
                    if (!item.show) return null;
                    
                    const Icon = item.icon;
                    const content = (
                      <div className='flex items-center justify-between w-full'>
                        <div className='flex items-center gap-3'>
                          <Icon className='h-5 w-5 text-gray-600 dark:text-gray-400' />
                          <span className='text-gray-700 dark:text-gray-300 font-medium'>
                            {item.label}
                          </span>
                        </div>
                        {item.badge > 0 && (
                          <span className='bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center min-w-[20px] px-1'>
                            {item.badge > 99 ? '99+' : item.badge}
                          </span>
                        )}
                      </div>
                    );

                    return (
                      <motion.div
                        key={item.label}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        {item.path ? (
                          <Link
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            className='block px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200'
                          >
                            {content}
                          </Link>
                        ) : (
                          <button
                            onClick={item.action}
                            className='block w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200'
                          >
                            {content}
                          </button>
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                {/* Auth Section */}
                <div className='mt-6 pt-6 border-t border-gray-200 dark:border-gray-700'>
                  {isAuthenticated ? (
                    <motion.button
                      onClick={handleLogout}
                      className='flex items-center gap-3 w-full px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200'
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: menuItems.length * 0.05 }}
                    >
                      <LogOut className='h-5 w-5' />
                      <span className='font-medium'>Logout</span>
                    </motion.button>
                  ) : (
                    <>
                      <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: menuItems.length * 0.05 }}
                      >
                        <Link
                          to='/login'
                          onClick={() => setIsOpen(false)}
                          className='block px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200 text-center mb-2'
                        >
                          <span className='text-gray-700 dark:text-gray-300 font-medium'>
                            Login
                          </span>
                        </Link>
                      </motion.div>
                      <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: (menuItems.length + 1) * 0.05 }}
                      >
                        <Link
                          to='/register'
                          onClick={() => setIsOpen(false)}
                          className='block px-4 py-3 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors duration-200 text-center'
                        >
                          <span className='font-medium'>Sign Up</span>
                        </Link>
                      </motion.div>
                    </>
                  )}
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BurgerMenu;


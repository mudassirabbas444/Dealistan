import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Clock, Heart } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useFavoriteStatus, useToggleFavorite } from '../../hooks/useFavorites';
import { formatCurrency, formatRelativeTime } from '../../utils';
import FirebaseImage from '../FirebaseImage';
import { LocationDisplay } from '../location';

const ProductCard = ({ product, viewMode = 'grid', showFavoriteButton = true }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: favoriteStatus } = useFavoriteStatus(product?._id);
  const toggleFavorite = useToggleFavorite();

  const handleProductClick = () => {
    navigate(`/products/${product._id}`);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation(); // Prevent navigation when clicking favorite button
    if (user) {
      toggleFavorite.mutate(product._id);
    } else {
      navigate('/login');
    }
  };

  const isFavorite = favoriteStatus?.isFavorite || false;
  const isLoggedIn = !!user;

  if (viewMode === 'list') {
    return (
      <motion.div
        className='card card-hover p-4 cursor-pointer'
        onClick={handleProductClick}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        whileHover={{ y: -2 }}
      >
        <div className='flex gap-4'>
          <div className='w-20 h-20 bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden flex-shrink-0 relative'>
            {product.images?.[0]?.url ? (
              <FirebaseImage
                src={product.images[0].url}
                alt={product.title}
                className='w-full h-full object-cover'
              />
            ) : (
              <div className='w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500 text-xs'>
                No Image
              </div>
            )}
            {showFavoriteButton && (
              <motion.button
                onClick={handleFavoriteClick}
                className={`absolute top-2 right-2 p-1.5 rounded-full transition-all duration-300 ${
                  isFavorite
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800 hover:text-red-500'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Heart className={`h-3 w-3 ${isFavorite ? 'fill-current' : ''}`} />
              </motion.button>
            )}
          </div>
          <div className='flex-1 min-w-0'>
            <h3 className='text-lg font-semibold text-gray-900 dark:text-white mb-1 truncate'>
              {product.title}
            </h3>
            <p className='text-gray-600 dark:text-gray-300 text-sm mb-2 line-clamp-2'>
              {product.description}
            </p>
            <div className='flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2'>
              {product.location?.city && (
                <div className='flex items-center gap-1'>
                  <MapPin className='h-3 w-3' />
                  {product.location.city}
                </div>
              )}
              <div className='flex items-center gap-1'>
                <Clock className='h-3 w-3' />
                {formatRelativeTime(product.postedAt)}
              </div>
            </div>
            {product.location && (
              <div className='mb-2'>
                <LocationDisplay 
                  productLocation={product.location}
                  showDistance={true}
                  showUserLocation={false}
                  compact={true}
                  className="text-xs"
                />
              </div>
            )}
            <div className='flex justify-between items-center'>
              <span className='text-xl font-bold text-primary-600 dark:text-primary-400'>
                {formatCurrency(product.price)}
              </span>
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
      </motion.div>
    );
  }

  return (
    <motion.div
      className='card card-hover overflow-hidden cursor-pointer relative group'
      onClick={handleProductClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ 
        y: -8,
        rotateY: 5,
        transition: { duration: 0.3 }
      }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className='h-40 bg-gray-200 dark:bg-gray-700 overflow-hidden relative'>
        {product.images?.[0]?.url ? (
          <FirebaseImage
            src={product.images[0].url}
            alt={product.title}
            className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500'
          />
        ) : (
          <div className='w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500'>
            No Image
          </div>
        )}
        
        {/* Gradient overlay */}
        <div className='absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
        
        {showFavoriteButton && (
          <motion.button
            onClick={handleFavoriteClick}
            className={`absolute top-3 right-3 p-2 rounded-xl transition-all duration-300 backdrop-blur-sm ${
              isFavorite
                ? 'bg-red-500 text-white shadow-lg'
                : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800 hover:text-red-500'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
          </motion.button>
        )}
      </div>
      
      <div className='p-4'>
        <h3 className='text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300'>
          {product.title}
        </h3>
        <p className='text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2'>
          {product.description}
        </p>
        
        <div className='flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-3'>
          {product.location?.city && (
            <div className='flex items-center gap-1'>
              <MapPin className='h-3 w-3' />
              {product.location.city}
            </div>
          )}
          <div className='flex items-center gap-1'>
            <Clock className='h-3 w-3' />
            {formatRelativeTime(product.postedAt)}
          </div>
        </div>
        
        {product.location && (
          <div className='mb-3'>
            <LocationDisplay 
              productLocation={product.location}
              showDistance={true}
              showUserLocation={false}
              compact={true}
              className="text-xs"
            />
          </div>
        )}
        
        <div className='flex justify-between items-center'>
          <span className='text-xl font-bold text-primary-600 dark:text-primary-400'>
            {formatCurrency(product.price)}
          </span>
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
      
      {/* 3D Shadow Effect */}
      <div className='absolute inset-0 rounded-2xl shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none' 
           style={{ 
             background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.1), rgba(16, 185, 129, 0.1))',
             transform: 'translateZ(-1px)'
           }} 
      />
    </motion.div>
  );
};

export default ProductCard;

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Package, MapPin, Eye } from 'lucide-react';
import { Button, LoadingSpinner } from '../../components';
import productService from '../../services/product';
import { formatCurrency, formatRelativeTime } from '../../utils';
import FirebaseImage from '../../components/FirebaseImage';

const SellerProductsPage = () => {
  const { sellerId } = useParams();
  const navigate = useNavigate();

  const {
    data: response,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['seller-products', sellerId],
    queryFn: async () => {
      const result = await productService.getProductsBySeller(sellerId);
      return result;
    },
    enabled: !!sellerId,
  });

  const products = response?.data?.products || response?.products || [];
  const seller = products[0]?.seller || {};

  if (isLoading) {
    return (
      <div className='container-custom section-padding'>
        <div className='flex justify-center py-12'>
          <LoadingSpinner size='lg' />
        </div>
      </div>
    );
  }

  if (error || !products || products.length === 0) {
    return (
      <div className='container-custom section-padding'>
        <div className='text-center py-12'>
          <Package className='h-16 w-16 text-gray-400 mx-auto mb-4' />
          <h1 className='text-2xl font-bold text-gray-900 mb-4'>No Products Found</h1>
          <p className='text-gray-600 mb-8'>This seller hasn't posted any products yet.</p>
          <Button onClick={() => navigate(-1)}>
            <ArrowLeft className='h-5 w-5 mr-2' />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className='container-custom section-padding'>
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <div className='mb-8'>
          <Button
            variant='outline'
            onClick={() => navigate(-1)}
            className='mb-6'
          >
            <ArrowLeft className='h-5 w-5 mr-2' />
            Back
          </Button>
          
          <div className='card p-6 mb-6'>
            <div className='flex items-center gap-4'>
              <div className='w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center'>
                <span className='text-primary-600 font-semibold text-2xl'>
                  {seller.name?.charAt(0) || 'U'}
                </span>
              </div>
              <div>
                <h1 className='text-2xl font-bold text-gray-900 mb-1'>
                  {seller.name || 'Seller'} Products
                </h1>
                <div className='flex items-center gap-4 text-sm text-gray-500'>
                  {seller.city && (
                    <div className='flex items-center gap-1'>
                      <MapPin className='h-4 w-4' />
                      {seller.city}
                    </div>
                  )}
                  <div className='flex items-center gap-1'>
                    <Package className='h-4 w-4' />
                    {products.length} {products.length === 1 ? 'Product' : 'Products'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {products.map((product) => (
            <div
              key={product._id}
              onClick={() => navigate(`/products/${product._id}`)}
              className='card card-hover cursor-pointer group'
            >
              {/* Product Image */}
              <div className='aspect-[4/3] bg-gray-100 overflow-hidden rounded-t-lg'>
                {product.images && product.images.length > 0 ? (
                  <FirebaseImage
                    src={product.images[0]?.url}
                    alt={product.title}
                    className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-110'
                  />
                ) : (
                  <div className='w-full h-full flex items-center justify-center'>
                    <Package className='h-12 w-12 text-gray-400' />
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className='p-4'>
                <h3 className='font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors'>
                  {product.title}
                </h3>
                <div className='flex items-center justify-between mb-2'>
                  <span className='text-xl font-bold text-primary-600'>
                    {formatCurrency(product.price)}
                  </span>
                  {product.negotiable && (
                    <span className='text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded'>
                      Negotiable
                    </span>
                  )}
                </div>
                <div className='flex items-center gap-4 text-xs text-gray-500'>
                  {product.location?.city && (
                    <div className='flex items-center gap-1'>
                      <MapPin className='h-3 w-3' />
                      {product.location.city}
                    </div>
                  )}
                  <div className='flex items-center gap-1'>
                    <Eye className='h-3 w-3' />
                    {product.views || 0}
                  </div>
                  <span className='capitalize text-gray-400'>{product.condition}</span>
                </div>
                <div className='mt-2 text-xs text-gray-400'>
                  {formatRelativeTime(product.postedAt)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SellerProductsPage;


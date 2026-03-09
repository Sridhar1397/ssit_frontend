import React from 'react';
import ProductCard from '@/app/components/ProductCard';
import { Product } from '@/app/types';

interface FeaturedProductsProps {
  products?: Product[];
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ products = defaultProducts }) => {
  const handleQuickView = (productId: number) => {
    console.log('Quick view:', productId);
  };

  const handleAddToWishlist = (productId: number) => {
    console.log('Add to wishlist:', productId);
  };

  const handleAddToCompare = (productId: number) => {
    console.log('Add to compare:', productId);
  };

  const handleAddToCart = (productId: number) => {
    console.log('Add to cart:', productId);
  };

  // Safety check
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 relative inline-block">
            Featured Products
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-blue-600 rounded-full"></span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base mt-4">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl rounded-lg"
            >
              <ProductCard
                product={product}
                onQuickView={handleQuickView}
                onAddToWishlist={handleAddToWishlist}
                onAddToCompare={handleAddToCompare}
                onAddToCart={handleAddToCart}
              />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="group inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg">
            <span>View All Products</span>
            <svg 
              className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

const defaultProducts: Product[] = [
  {
    id: 799,
    title: 'Encounters with Police',
    price: 55.00,
    currencySymbol: '$',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/product18-5-270x330.jpg',
    rating: 0,
    productType: 'external'
  },
  {
    id: 30,
    title: 'Fitzgerald The Great Gatsby',
    price: 85.99,
    currencySymbol: '$',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/product16-6-270x330.jpg',
    rating: 0,
    sku: 'tsh3432',
    productType: 'simple'
  },
  {
    id: 99,
    title: 'Normal',
    price: 39.99,
    currencySymbol: '$',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/product17-5-270x330.jpg',
    rating: 0.9,
    sku: 'dredcfd',
    productType: 'grouped'
  },
  {
    id: 96,
    title: "Now You're Thinking",
    price: 19.99,
    currencySymbol: '$',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/product4-3-270x330.jpg',
    rating: 1,
    productType: 'simple'
  },
  {
    id: 87,
    title: 'Penguin 75',
    price: 11.99,
    currencySymbol: '$',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/product15-5-270x330.jpg',
    rating: 0.8,
    productType: 'simple'
  },
  {
    id: 83,
    title: 'Pieces of Light',
    price: 19.99,
    currencySymbol: '$',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/product6-6-270x330.jpg',
    rating: 0,
    productType: 'simple'
  },
  {
    id: 121,
    title: 'Reconceptualising Feedback in Higher Education',
    price: 15.99,
    currencySymbol: '$',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/product19-3-270x330.jpg',
    rating: 0,
    productType: 'simple'
  },
  {
    id: 116,
    title: 'Responsive Web Design',
    price: 15.00,
    currencySymbol: '$',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/product7-6-270x330.jpg',
    rating: 0.8,
    productType: 'simple'
  }
];

export default FeaturedProducts;
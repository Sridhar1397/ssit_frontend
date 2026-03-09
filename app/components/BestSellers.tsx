'use client'

import React from 'react'
import ProductCard from '@/app/components/ProductCard' // Make sure this import is correct
import { Product } from '@/app/types'

interface BestSellersProps {
  products?: Product[];
}

const BestSellers: React.FC<BestSellersProps> = ({ products = defaultProducts }) => {
  const handleQuickView = (productId: number) => {
    console.log('Quick view:', productId)
  }

  const handleAddToWishlist = (productId: number) => {
    console.log('Add to wishlist:', productId)
  }

  const handleAddToCompare = (productId: number) => {
    console.log('Add to compare:', productId)
  }

  const handleAddToCart = (productId: number) => {
    console.log('Add to cart:', productId)
  }

  // Safety check for products
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="relative">
          {/* Section Header */}
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Best Sellers
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div 
                key={product.id} 
                className="transform transition-all duration-300 hover:-translate-y-2"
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
          <div className="text-center mt-10">
            <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300 group">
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
      </div>
    </section>
  )
}

const defaultProducts: Product[] = [
  {
    id: 93,
    title: 'Dominion',
    price: 13.99,
    currencySymbol: '$',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/product10-5-270x330.jpg',
    rating: 0,
    productType: 'simple'
  },
  {
    id: 24,
    title: 'Guy Kawasaki',
    price: 39.99,
    currencySymbol: '$',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/product5-2-270x330.jpg',
    rating: 0,
    sku: 'cst123',
    productType: 'simple'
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
    id: 115,
    title: 'Roller Girl',
    price: 15.99,
    currencySymbol: '$',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/product9-4-270x330.jpg',
    rating: 0.4,
    productType: 'simple'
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
    id: 106,
    title: 'The Great Gatsby',
    price: 47.99,
    currencySymbol: '$',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/product2-5-270x330.jpg',
    rating: 1,
    productType: 'simple'
  },
  {
    id: 104,
    title: 'Welcome To night Vale',
    price: 20.00,
    currencySymbol: '$',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/product1-5-270x330.jpg',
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
  }
]

export default BestSellers
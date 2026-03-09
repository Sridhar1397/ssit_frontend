'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { MenuItem } from '../types'

interface MobileMenuProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen = false, onClose }) => {
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [menuVisible, setMenuVisible] = useState(isOpen)

  useEffect(() => {
    setMenuVisible(isOpen)
  }, [isOpen])

  const toggleItem = (itemId: string) => {
    setExpandedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    )
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Searching for:', searchTerm)
  }

  const menuItems: MenuItem[] = [
    {
      id: 'home',
      label: 'Home',
      url: '/',
      icon: 'fa fa-home',
      children: [
        { id: 'home-book', label: 'Book Store', url: '/' },
        { id: 'home-digital', label: 'Digital Store', url: '/fluence2/' },
        { id: 'home-fashion', label: 'Fashion Store', url: '/fluence3/' },
        { id: 'home-kids', label: 'Kids Store', url: '/fluence4/' }
      ]
    },
    {
      id: 'non-fiction',
      label: 'Non-Fiction',
      url: '/product-category/non-fiction/',
      icon: 'fa fa-book',
      children: [
        {
          id: 'business',
          label: 'Business',
          url: '/product-category/non-fiction/business/',
          children: [
            { id: 'outliers', label: 'Outliers', url: '/product-category/non-fiction/business/outliers/' },
            { id: 'power-of-habit', label: 'Power of habit', url: '/product-category/non-fiction/business/power-of-habit/' },
            { id: 'the-big-short', label: 'The big short', url: '/product-category/non-fiction/business/the-big-short/' },
            { id: 'thinking-fast-slow', label: 'Thinking, fast and slow', url: '/product-category/non-fiction/business/thinking-fast-and-slow/' }
          ]
        },
        {
          id: 'computers',
          label: 'Computers',
          url: '/product-category/non-fiction/computers/',
          children: [
            { id: 'computer-networks', label: 'Computer Networks', url: '/product-category/non-fiction/computers/computer-networks/' },
            { id: 'software-testing', label: 'Software Testing', url: '/product-category/non-fiction/computers/software-testing/' },
            { id: 'technology-books', label: 'Technology Books', url: '/product-category/non-fiction/computers/technology-books/' },
            { id: 'web-design', label: 'web design', url: '/product-category/non-fiction/computers/web-design/' }
          ]
        },
        {
          id: 'economics',
          label: 'Economics',
          url: '/product-category/non-fiction/economics/',
          children: [
            { id: 'das-kapital', label: 'Das Kapital', url: '/product-category/non-fiction/economics/das-kapital/' },
            { id: 'no-logo', label: 'No Logo', url: '/product-category/non-fiction/economics/no-logo/' },
            { id: 'ecological-rift', label: 'The Ecological Rift', url: '/product-category/non-fiction/economics/the-ecological-rift/' },
            { id: 'thinking-fast-slow-2', label: 'Thinking, Fast & Slow', url: '/product-category/non-fiction/economics/thinking-fast-slow/' }
          ]
        },
        {
          id: 'history',
          label: 'History',
          url: '/product-category/non-fiction/history/',
          children: [
            { id: 'farewell-to-arms', label: 'A Farewell to Arms', url: '/product-category/non-fiction/history/a-farewell-to-arms/' },
            { id: 'legion-damned', label: 'Legion of the Damned', url: '/product-category/non-fiction/history/legion-of-the-damned/' },
            { id: 'face-of-battle', label: 'The Face of Battle', url: '/product-category/non-fiction/history/the-face-of-battle/' },
            { id: 'guns-of-august', label: 'The Guns of August', url: '/product-category/non-fiction/history/the-guns-of-august/' }
          ]
        }
      ]
    },
    {
      id: 'children-young-adult',
      label: "Children's & Young Adult",
      url: '/product-category/childrens-young-adult/',
      icon: 'fa fa-child',
      children: [
        {
          id: 'book-awards',
          label: 'Book Awards',
          url: '/product-category/childrens-young-adult/book-awards/',
          children: [
            { id: 'elijah-buxton', label: 'Elijah of Buxton', url: '/product-category/childrens-young-adult/book-awards/elijah-of-buxton/' },
            { id: 'hope-was-here', label: 'Hope Was Here', url: '/product-category/childrens-young-adult/book-awards/hope-was-here/' },
            { id: 'the-underneath', label: 'The Underneath', url: '/product-category/childrens-young-adult/book-awards/the-underneath/' },
            { id: 'lilys-crossing', label: "Lily's Crossing", url: '/product-category/childrens-young-adult/book-awards/lilys-crossing/' }
          ]
        },
        {
          id: 'books-children',
          label: 'Books for Children',
          url: '/product-category/childrens-young-adult/books-for-children/',
          children: [
            { id: 'designer-children', label: 'Designer', url: '/product-category/childrens-young-adult/books-for-children/designer-books-for-children/' },
            { id: 'freight-train', label: 'Freight Train', url: '/product-category/childrens-young-adult/books-for-children/freight-train/' },
            { id: 'the-arrival', label: 'The Arrival', url: '/product-category/childrens-young-adult/books-for-children/the-arrival/' },
            { id: 'cat-in-hat', label: 'The Cat in the Hat', url: '/product-category/childrens-young-adult/books-for-children/the-cat-in-the-hat/' }
          ]
        },
        {
          id: 'books-young-adult',
          label: 'Books for Young Adult',
          url: '/product-category/childrens-young-adult/books-for-young-adult/',
          children: [
            { id: 'city-of-bones', label: 'City of Bones', url: '/product-category/childrens-young-adult/books-for-young-adult/city-of-bones/' },
            { id: 'divergent', label: 'Divergent', url: '/product-category/childrens-young-adult/books-for-young-adult/divergent/' },
            { id: 'my-life-film', label: 'My Life in Film', url: '/product-category/childrens-young-adult/books-for-young-adult/my-life-in-film/' },
            { id: 'hunger-games', label: 'The Hunger Games', url: '/product-category/childrens-young-adult/books-for-young-adult/the-hunger-games/' }
          ]
        },
        {
          id: 'e-resources',
          label: 'E-Resources',
          url: '/product-category/childrens-young-adult/e-resources/',
          children: [
            { id: 'mcgraw-hill', label: 'Myilibrary-McGraw Hill', url: '/product-category/childrens-young-adult/e-resources/myilibrary-mcgraw-hill/' },
            { id: 'oxford', label: 'Oxford Scholarship', url: '/product-category/childrens-young-adult/e-resources/oxford-scholarship/' },
            { id: 'springer', label: 'Springer eBooks', url: '/product-category/childrens-young-adult/e-resources/springer-ebooks/' },
            { id: 'taylor-francis', label: 'Taylor Francis eBooks', url: '/product-category/childrens-young-adult/e-resources/taylor-francis-ebooks/' }
          ]
        }
      ]
    },
    {
      id: 'educational-software',
      label: 'Educational Software',
      url: '/product-category/educational-software/',
      icon: 'fa fa-graduation-cap'
    },
    {
      id: 'literature-fiction',
      label: 'Literature & Fiction',
      url: '/product-category/lierature-fiction/',
      icon: 'fa fa-balance-scale'
    },
    {
      id: 'academic-professional',
      label: 'Academic & Professional',
      url: '/product-category/academic-professional/',
      icon: 'fa fa-compass'
    },
    {
      id: 'indian-writing',
      label: 'Indian Writing',
      url: '/product-category/indian-writing/',
      icon: 'fa fa-desktop'
    },
    {
      id: 'business-management',
      label: 'Business & Management',
      url: '/product-category/business-management/',
      icon: 'fa fa-briefcase'
    },
    {
      id: 'comics-graphic',
      label: 'Comics & Graphic Novels',
      url: '/product-category/comics-graphic-novels/',
      icon: 'fa fa-paper-plane'
    },
    {
      id: 'entrance-exam',
      label: 'Entrance Exam',
      url: '/product-category/enterance-exam/',
      icon: 'fa fa-user'
    },
    {
      id: 'history-politics',
      label: 'History & Politics',
      url: '/product-category/history-politics/',
      icon: 'fa fa-bank'
    },
    {
      id: 'blog',
      label: 'Blog',
      url: '/blog/',
      icon: 'fa fa-rss',
      children: [
        { id: 'blog-left', label: 'Blog Left Sidebar', url: '/blog/?layout=left' },
        { id: 'blog-right', label: 'Blog Right Sidebar', url: '/blog/?layout=right' },
        { id: 'blog-full', label: 'Blog Full Width', url: '/blog/?layout=full' }
      ]
    },
    {
      id: 'pages',
      label: 'Pages',
      url: '#',
      icon: 'fa fa-file-text',
      children: [
        { id: 'about-us', label: 'About Us', url: '/about-us/' },
        { id: 'magik-search', label: 'Magik Search', url: '/magik-search/' },
        { id: 'typography', label: 'Typography', url: '/page-markup-and-formatting/' },
        { id: 'blog-page', label: 'Blog', url: '/blog/' },
        { id: 'full-width', label: 'Full Width Page', url: '/full-width-page/' },
        { id: 'left-sidebar', label: 'Page – Left Sidebar', url: '/page-left-sidbar/' },
        { id: 'right-sidebar', label: 'Page – Right Sidebar', url: '/page-right-sidebar/' },
        { id: 'three-column', label: 'Page – 3 Column', url: '/page-3-column/' },
        { id: 'pricing-table', label: 'Pricing Table', url: '/pricing-table/' },
        { id: 'contact-us', label: 'Contact Us', url: '/contact-us/' },
        { id: 'faq', label: 'FAQ Page', url: '/faq-page/' }
      ]
    },
    {
      id: 'shop',
      label: 'Shop',
      url: '/shop/',
      icon: 'fa fa-gift',
      children: [
        {
          id: 'products',
          label: 'Products',
          url: '#',
          children: [
            { id: 'single-product', label: 'Single Product', url: '/product/moby-dick/' },
            { id: 'variable-product', label: 'Variable Product', url: '/product/bpmn-modeling-and-reference-guide/' },
            { id: 'grouped-product', label: 'Grouped Product', url: '/product/normal/' },
            { id: 'external-product', label: 'External Product', url: '/product/encounters-with-police/' },
            { id: 'hot-deal', label: 'Hot Deal Product', url: '/product/fitzgerald-the-great-gatsby/' }
          ]
        },
        {
          id: 'shop-layouts',
          label: 'Shop Layouts',
          url: '#',
          children: [
            { id: 'shop-left', label: 'Shop Left Sidebar', url: '/shop/?layout=left' },
            { id: 'shop-right', label: 'Shop Right Sidebar', url: '/shop/?layout=right' },
            { id: 'shop-full', label: 'Shop Full Width', url: '/shop/?layout=full' },
            { id: 'special-products', label: 'Special Products', url: '/special-products/' }
          ]
        }
      ]
    }
  ]

  const topLinks: MenuItem[] = [
    { id: 'my-account', label: 'My Account', url: '/my-account/' },
    { id: 'shop', label: 'Shop', url: '/shop/' },
    { id: 'wishlist', label: 'Wishlist', url: '/wishlist-2-3/' },
    { id: 'checkout', label: 'Checkout', url: '/checkout/' }
  ]

  const renderMobileMenuItem = (item: MenuItem): React.ReactNode => {
    const hasChildren = item.children && item.children.length > 0
    const isExpanded = expandedItems.includes(item.id)

    return (
      <li 
        key={item.id} 
        className={`
          border-b border-gray-100 last:border-b-0
          ${hasChildren ? 'has-sub' : ''} 
          ${isExpanded ? 'active' : ''}
        `}
      >
        <div className="flex items-center justify-between">
          <Link 
            href={item.url} 
            className="flex-1 py-3 px-4 text-sm text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200"
            onClick={onClose}
          >
            {item.icon && <i className={`${item.icon} mr-2 text-gray-400`}></i>}
            {item.label}
          </Link>
          {hasChildren && (
            <button
              onClick={() => toggleItem(item.id)}
              className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-blue-600 transition-colors duration-200"
              aria-label="Toggle submenu"
            >
              <svg 
                className={`w-4 h-4 transform transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          )}
        </div>
        {hasChildren && (
          <ul 
            className={`pl-4 bg-gray-50 overflow-hidden transition-all duration-300 ${
              isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            {item.children?.map(child => renderMobileMenuItem(child))}
          </ul>
        )}
      </li>
    )
  }

  if (!menuVisible) return null

  return (
    <div className="fixed inset-0 z-50 bg-white overflow-y-auto animate-slideIn">
      {/* Mobile Search */}
      <div className="sticky top-0 bg-white border-b border-gray-200 p-4 z-10">
        <div className="relative">
          <form onSubmit={handleSearch} className="flex">
            <label htmlFor="mobile-search" className="sr-only">Search for:</label>
            <input
              id="mobile-search"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Search For Product"
              minLength={2}
            />
            <button 
              type="submit" 
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-r-md hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Search
            </button>
          </form>
          <button
            onClick={onClose}
            className="absolute -right-2 -top-2 w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors duration-200"
            aria-label="Close menu"
          >
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div id="search_autocomplete1" className="hidden"></div>
      </div>

      {/* Main Menu */}
      <div className="py-2">
        <ul className="divide-y divide-gray-100">
          {menuItems.map(item => renderMobileMenuItem(item))}
        </ul>
      </div>

      {/* Top Links */}
      <div className="border-t border-gray-200 mt-4 pt-4">
        <ul className="divide-y divide-gray-100">
          {topLinks.map(item => (
            <li key={item.id} className="border-b border-gray-100 last:border-b-0">
              <Link 
                href={item.url} 
                className="block py-3 px-4 text-sm text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200"
                onClick={onClose}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="border-b border-gray-100">
            <Link 
              href="/my-account" 
              className="block py-3 px-4 text-sm text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200"
              onClick={onClose}
            >
              Login
            </Link>
          </li>
          <li className="border-b border-gray-100 last:border-b-0">
            <Link 
              href="/my-account" 
              className="block py-3 px-4 text-sm text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200"
              onClick={onClose}
            >
              Register
            </Link>
          </li>
        </ul>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  )
}

export default MobileMenu
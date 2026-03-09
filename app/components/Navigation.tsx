'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { MenuItem } from '@/app/types'

const Navigation: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null)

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

  const renderMenuItem = (item: MenuItem, depth: number = 0): React.ReactNode => {
    const hasChildren = item.children && item.children.length > 0
    const isActive = activeMenu === item.id

    return (
      <li 
        key={item.id} 
        className={`
          group relative
          ${hasChildren ? 'has-submenu' : ''}
        `}
        onMouseEnter={() => setActiveMenu(item.id)}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <Link 
          href={item.url} 
          className={`
            flex items-center px-4 py-3 text-sm font-medium text-gray-700 
            hover:text-blue-600 transition-colors duration-200
            ${isActive ? 'text-blue-600' : ''}
          `}
        >
          {item.icon && (
            <i className={`${item.icon} mr-2 text-gray-400 group-hover:text-blue-600 transition-colors duration-200`}></i>
          )}
          <span>{item.label}</span>
          {hasChildren && (
            <svg className="w-4 h-4 ml-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </Link>
        
        {hasChildren && isActive && (
          <div className="absolute left-0 top-full z-50 w-[800px] bg-white shadow-xl border border-gray-100 rounded-lg p-6 animate-fadeIn">
            <div className="grid grid-cols-4 gap-6">
              {item.children?.map(child => (
                <div key={child.id} className="space-y-3">
                  {child.children ? (
                    <>
                      <Link 
                        href={child.url} 
                        className="block font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200 pb-1 border-b border-gray-200"
                      >
                        {child.label}
                      </Link>
                      <ul className="space-y-2">
                        {child.children.map(grandChild => (
                          <li key={grandChild.id}>
                            <Link 
                              href={grandChild.url}
                              className="text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200"
                            >
                              {grandChild.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link 
                      href={child.url}
                      className="block text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200"
                    >
                      {child.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </li>
    )
  }

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="relative">
          <ul className="flex items-center space-x-1">
            {menuItems.map(item => renderMenuItem(item))}
          </ul>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out forwards;
        }
      `}</style>
    </nav>
  )
}

export default Navigation
'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface FooterLink {
  id: string;
  label: string;
  url: string;
}

interface FooterColumn {
  id: string;
  title: string;
  links: FooterLink[];
}

const Footer: React.FC = () => {
  const footerColumns: FooterColumn[] = [
    {
      id: 'shopping-guide',
      title: 'Shopping Guide',
      links: [
        { id: 'blog', label: 'Blog', url: '#' },
        { id: 'faqs', label: 'FAQs', url: '#' },
        { id: 'payment', label: 'Payment', url: '#' },
        { id: 'shipment', label: 'Shipment', url: '#' },
        { id: 'order', label: 'Where is my order?', url: '#' },
        { id: 'return', label: 'Return policy', url: '#' }
      ]
    },
    {
      id: 'style-advisor',
      title: 'Style Advisor',
      links: [
        { id: 'account', label: 'Your Account', url: '#' },
        { id: 'information', label: 'Information', url: '#' },
        { id: 'addresses', label: 'Addresses', url: '#' },
        { id: 'discount', label: 'Discount', url: '#' },
        { id: 'orders', label: 'Orders History', url: '#' },
        { id: 'tracking', label: 'Order Tracking', url: '#' }
      ]
    },
    {
      id: 'information',
      title: 'Information',
      links: [
        { id: 'sitemap', label: 'Site Map', url: '#' },
        { id: 'search-terms', label: 'Search Terms', url: '#' },
        { id: 'advanced-search', label: 'Advanced Search', url: '#' },
        { id: 'about-us', label: 'About Us', url: '#' },
        { id: 'contact-us', label: 'Contact Us', url: '#' },
        { id: 'suppliers', label: 'Suppliers', url: '#' }
      ]
    }
  ]

  const socialLinks = [
    { id: 'fb', icon: 'facebook', url: '#', label: 'Facebook' },
    { id: 'tw', icon: 'twitter', url: '#', label: 'Twitter' },
    { id: 'googleplus', icon: 'google', url: '#', label: 'Google' },
    { id: 'rss', icon: 'rss', url: '#', label: 'RSS' },
    { id: 'pinterest', icon: 'pinterest', url: '#', label: 'Pinterest' },
    { id: 'linkedin', icon: 'linkedin', url: '#', label: 'LinkedIn' },
    { id: 'youtube', icon: 'youtube', url: '#', label: 'YouTube' }
  ]

  const paymentIcons = [
    'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/79/2016/02/payment-1.png',
  ]

  // Social icon colors mapping
  const socialIconColors: Record<string, string> = {
    facebook: 'hover:bg-[#1877F2]',
    twitter: 'hover:bg-[#1DA1F2]',
    google: 'hover:bg-[#DB4437]',
    rss: 'hover:bg-[#FFA500]',
    pinterest: 'hover:bg-[#E60023]',
    linkedin: 'hover:bg-[#0A66C2]',
    youtube: 'hover:bg-[#FF0000]'
  }

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Footer Middle - Main Content */}
      <div className="py-16 border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Footer Columns */}
            {footerColumns.map(column => (
              <div key={column.id} className="space-y-4">
                <h4 className="text-white font-bold text-lg border-b border-gray-800 pb-2">
                  {column.title}
                </h4>
                <ul className="space-y-2">
                  {column.links.map(link => (
                    <li key={link.id}>
                      <Link 
                        href={link.url} 
                        title={link.label}
                        className="text-gray-400 hover:text-white transition-colors duration-200 text-sm inline-block hover:translate-x-1 transform transition-transform"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact Us Column */}
            <div className="space-y-4">
              <h4 className="text-white font-bold text-lg border-b border-gray-800 pb-2">
                Contact Us
              </h4>
              <div className="space-y-3 text-sm">
                <address className="not-italic text-gray-400 flex items-start">
                  <svg className="w-5 h-5 mr-2 text-gray-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>
                    123 Main Street, Anytown, <br />
                    CA 12345 USA
                  </span>
                </address>
                
                <div className="flex items-center text-gray-400">
                  <svg className="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>+1 800 123 1234</span>
                </div>
                
                <div className="flex items-center text-gray-400">
                  <svg className="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <Link 
                    href="mailto:support@magikcommerce.com"
                    className="hover:text-white transition-colors duration-200"
                  >
                    support@magikcommerce.com
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Top - Social & Payment */}
      <div className="py-8 border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            {/* Social Links */}
            <div className="flex space-x-2">
              {socialLinks.map(social => (
                <Link
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  className={`
                    w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center
                    text-gray-400 transition-all duration-300
                    ${socialIconColors[social.icon] || 'hover:bg-gray-700'}
                    hover:text-white hover:scale-110
                  `}
                  aria-label={social.label}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    {social.icon === 'facebook' && (
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    )}
                    {social.icon === 'twitter' && (
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                    )}
                    {social.icon === 'google' && (
                      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                    )}
                    {social.icon === 'rss' && (
                      <path d="M5 3c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 4c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                    )}
                    {social.icon === 'pinterest' && (
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.174.271-.402.162-1.503-.698-2.44-2.894-2.44-4.658 0-3.793 2.755-7.279 7.948-7.279 4.171 0 7.413 2.972 7.413 6.944 0 4.143-2.613 7.477-6.241 7.477-1.218 0-2.366-.633-2.758-1.382l-.751 2.855c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.62 0 11.986-5.367 11.986-11.987C24 5.367 18.637 0 12.017 0z" />
                    )}
                    {social.icon === 'linkedin' && (
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    )}
                    {social.icon === 'youtube' && (
                      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                    )}
                  </svg>
                </Link>
              ))}
            </div>

            {/* Payment Icons */}
            <div className="flex items-center space-x-2">
              {paymentIcons.map((icon, index) => (
                <div key={index} className="bg-gray-800 rounded px-3 py-2">
                  <Image 
                    src={icon} 
                    alt="Payment method" 
                    width={50} 
                    height={30}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom - Copyright & Links */}
      <div className="py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
            {/* Copyright */}
            <div className="text-gray-500 order-2 sm:order-1">
              © 2016 magikthemes. All Rights Reserved.
            </div>

            {/* Footer Links */}
            <div className="order-1 sm:order-2">
              <ul className="flex flex-wrap justify-center gap-3 sm:gap-6">
                <li>
                  <Link href="#" title="Magento Themes" className="text-gray-400 hover:text-white transition-colors duration-200">
                    Magento Themes
                  </Link>
                </li>
                <li>
                  <Link href="#" title="Premium Themes" className="text-gray-400 hover:text-white transition-colors duration-200">
                    Premium Themes
                  </Link>
                </li>
                <li>
                  <Link href="#" title="Responsive Themes" className="text-gray-400 hover:text-white transition-colors duration-200">
                    Responsive Themes
                  </Link>
                </li>
                <li>
                  <Link href="#" title="Magento Extensions" className="text-gray-400 hover:text-white transition-colors duration-200">
                    Magento Extensions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
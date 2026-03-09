'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Currency, Language } from '@/app/types'
import { 
  MagnifyingGlassIcon, 
  ShoppingBagIcon, 
  UserIcon,
  ChevronDownIcon,
  Bars3Icon 
} from '@heroicons/react/24/outline'

interface HeaderProps {
  logo?: string;
  siteTitle?: string;
}

const Header: React.FC<HeaderProps> = ({ 
  logo = "http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2017/08/logo.png",
  siteTitle = "Fluence Demo"
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState<Language>({
    code: 'en',
    name: 'English',
    flag: 'http://wpdemo.magikthemes.com/fluence/wp-content/themes/fluence/images/english.png'
  })
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>({
    code: 'USD',
    symbol: '$',
    name: 'Dollar'
  })
  const [cartCount, setCartCount] = useState(0)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const languages: Language[] = [
    { code: 'en', name: 'English', flag: 'http://wpdemo.magikthemes.com/fluence/wp-content/themes/fluence/images/english.png' },
    { code: 'fr', name: 'French', flag: 'http://wpdemo.magikthemes.com/fluence/wp-content/themes/fluence/images/francais.png' },
    { code: 'de', name: 'German', flag: 'http://wpdemo.magikthemes.com/fluence/wp-content/themes/fluence/images/german.png' }
  ]

  const currencies: Currency[] = [
    { code: 'USD', symbol: '$', name: 'Dollar' },
    { code: 'GBP', symbol: '£', name: 'Pound' }
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Searching for:', searchTerm)
  }

  const handleDropdown = (dropdown: string | null) => {
    setOpenDropdown(dropdown)
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
            <Bars3Icon className="h-6 w-6 text-gray-600" />
          </button>

          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image 
                alt={siteTitle} 
                src={logo} 
                height={22} 
                width={103} 
                priority
                className="h-auto w-auto"
              />
            </Link>
          </div>

          {/* Categories & Search - Desktop */}
          <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
            <div className="flex w-full">
              {/* Categories Button */}
              <button className="flex items-center gap-2 px-4 bg-gray-100 hover:bg-gray-200 rounded-l-lg border-r border-gray-300">
                <Bars3Icon className="h-5 w-5" />
                <span className="text-sm font-medium">All Categories</span>
              </button>

              {/* Search Form */}
              <form onSubmit={handleSearch} className="flex-1 flex">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search for products..."
                  className="flex-1 px-4 py-2 border border-gray-300 focus:outline-none focus:border-blue-500 text-sm"
                />
                <button 
                  type="submit" 
                  className="px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-r-lg flex items-center gap-2 transition-colors"
                >
                  <MagnifyingGlassIcon className="h-5 w-5" />
                  <span>Search</span>
                </button>
              </form>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Language Dropdown */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => handleDropdown(openDropdown === 'language' ? null : 'language')}
                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Image 
                  src={selectedLanguage.flag} 
                  alt={selectedLanguage.name} 
                  width={20} 
                  height={15}
                  className="object-cover"
                />
                <span className="text-sm hidden md:block">{selectedLanguage.code.toUpperCase()}</span>
                <ChevronDownIcon className="h-4 w-4 text-gray-500" />
              </button>
              
              {openDropdown === 'language' && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-1 z-50">
                  {languages.map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setSelectedLanguage(lang)
                        handleDropdown(null)
                      }}
                      className="flex items-center gap-3 w-full px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                    >
                      <Image src={lang.flag} alt={lang.name} width={20} height={15} className="object-cover" />
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Currency Dropdown */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => handleDropdown(openDropdown === 'currency' ? null : 'currency')}
                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <span className="text-sm font-medium">{selectedCurrency.code}</span>
                <ChevronDownIcon className="h-4 w-4 text-gray-500" />
              </button>
              
              {openDropdown === 'currency' && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-1 z-50">
                  {currencies.map(currency => (
                    <button
                      key={currency.code}
                      onClick={() => {
                        setSelectedCurrency(currency)
                        handleDropdown(null)
                      }}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-medium">{currency.symbol}</span>
                      <span>{currency.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Cart */}
            <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ShoppingBagIcon className="h-6 w-6 text-gray-600" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Account Dropdown */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => handleDropdown(openDropdown === 'account' ? null : 'account')}
                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <UserIcon className="h-5 w-5 text-gray-600" />
                <span className="text-sm hidden md:block">Account</span>
                <ChevronDownIcon className="h-4 w-4 text-gray-500" />
              </button>
              
              {openDropdown === 'account' && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-1 z-50">
                  {['My Account', 'Shop', 'Wishlist', 'Checkout'].map(item => (
                    <Link
                      key={item}
                      href={`/${item.toLowerCase().replace(' ', '-')}`}
                      className="block px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                      onClick={() => handleDropdown(null)}
                    >
                      {item}
                    </Link>
                  ))}
                  <div className="border-t my-1"></div>
                  <Link
                    href="/my-account"
                    className="block px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                    onClick={() => handleDropdown(null)}
                  >
                    Login
                  </Link>
                  <Link
                    href="/my-account"
                    className="block px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                    onClick={() => handleDropdown(null)}
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Search - Visible only on mobile */}
        <div className="lg:hidden pb-4">
          <form onSubmit={handleSearch} className="flex">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for products..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:border-blue-500 text-sm"
            />
            <button 
              type="submit" 
              className="px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-r-lg transition-colors"
            >
              <MagnifyingGlassIcon className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>

      {/* Optional: Close dropdowns when clicking outside */}
      {openDropdown && (
        <div 
          className="fixed inset-0 z-40"
          onClick={() => handleDropdown(null)}
        />
      )}
    </header>
  )
}

export default Header
'use client'

import Header from './components/Header'
import Navigation from './components/Navigation'
import HeroSlider from '@/app/components/HeroSlider'
import BestSellers from '@/app/components/BestSellers'
import BannerSection from '@/app/components/BannerSection'
import FeaturedProducts from '@/app/components/FeaturedProducts'
import Testimonials from '@/app/components/Testimonials'
import CustomSlider from '@/app/components/CustomSlider'
import BlogSection from '@/app/components/BlogSection'
import Newsletter from '@/app/components/Newsletter'
import Footer from './components/Footer'
import MobileMenu from '@/app/components/MobileMenu'
import QuickViewModal from '@/app/components/QuickViewModal'

export default function Home() {
  return (
    <div id="page" className="page">
      <Header />
      <div className="home-section">
        <Navigation />
        <div className="right-screen">
          <div className="main-fullscreen">
            <HeroSlider />
            <BestSellers />
            <BannerSection />
            <FeaturedProducts />
            <Testimonials />
            <CustomSlider />
            <BlogSection />
          </div>
        </div>
      </div>
      <Newsletter />
      <Footer />
      <MobileMenu />
      <QuickViewModal />
    </div>
  )
}
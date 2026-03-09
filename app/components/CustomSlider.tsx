'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface Slide {
  id: number;
  image: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

interface CustomSliderProps {
  autoPlay?: boolean;
  interval?: number;
}

const CustomSlider: React.FC<CustomSliderProps> = ({ 
  autoPlay = true, 
  interval = 5000 
}) => {
  const [activeIndex, setActiveIndex] = useState(0)

  const slides: Slide[] = [
    {
      id: 1,
      image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2017/08/custom-slide1.jpg',
      title: 'Brighter Books',
      description: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet.',
      buttonText: 'Buy Now',
      buttonLink: '#'
    },
    {
      id: 2,
      image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2017/08/custom-slide2.jpg',
      title: 'Book collection',
      description: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet.',
      buttonText: 'View collection',
      buttonLink: '#'
    },
    {
      id: 3,
      image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2017/08/custom-slide3.jpg',
      title: 'Huge sale',
      description: 'save up to 70% OFF Book collection Shop now',
      buttonText: 'Shop Now',
      buttonLink: '#'
    }
  ]

  useEffect(() => {
    if (autoPlay) {
      const timer = setInterval(() => {
        handleNext()
      }, interval)
      return () => clearInterval(timer)
    }
  }, [autoPlay, interval, activeIndex])

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            {/* Carousel Container */}
            <div className="relative aspect-[16/9] md:aspect-[19/9] bg-gray-900">
              {/* Slides */}
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    index === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                >
                  {/* Background Image */}
                  <div className="relative w-full h-full">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      className="object-cover"
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 1024px"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                    
                    {/* Caption */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white transform transition-transform duration-700 translate-y-0">
                      <div className="max-w-2xl mx-auto text-center">
                        <h3 className="text-2xl md:text-4xl font-bold mb-3 animate-fadeInUp">
                          <Link 
                            href={slide.buttonLink}
                            className="hover:text-yellow-400 transition-colors duration-200"
                          >
                            {slide.title}
                          </Link>
                        </h3>
                        <p className={`text-sm md:text-base text-gray-200 mb-6 max-w-xl mx-auto animate-fadeInUp animation-delay-200 ${
                          index === activeIndex ? 'block' : 'hidden md:block'
                        }`}>
                          {slide.description}
                        </p>
                        <Link 
                          href={slide.buttonLink}
                          className="inline-flex items-center px-6 py-3 bg-yellow-500 text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 animate-fadeInUp animation-delay-400 group"
                        >
                          <span>{slide.buttonText}</span>
                          <svg 
                            className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Navigation Arrows */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-yellow-500"
                aria-label="Previous slide"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-yellow-500"
                aria-label="Next slide"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Indicators/Dots */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                      index === activeIndex
                        ? 'w-8 h-2 bg-yellow-500'
                        : 'w-2 h-2 bg-white/50 hover:bg-white'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Progress Bar (optional) */}
              {autoPlay && (
                <div className="absolute bottom-0 left-0 z-20 h-1 bg-yellow-500 animate-progress"></div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes progress {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
        
        .animate-progress {
          animation: progress ${interval}ms linear infinite;
        }
      `}</style>
    </section>
  )
}

export default CustomSlider
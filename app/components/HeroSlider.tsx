'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Slide } from '@/app/types'

interface HeroSliderProps {
  autoPlay?: boolean;
  interval?: number;
}

const HeroSlider: React.FC<HeroSliderProps> = ({ autoPlay = true, interval = 5000 }) => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides: Slide[] = [
    {
      id: 1,
      image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2017/08/slide-img1.jpg',
      title: 'Collection 2016',
      subtitle: 'Holiday Season',
      description: 'In augue urna, nunc, tincidunt, augue, augue facilisis facilisis.',
      buttonText: 'Shop Now',
      buttonLink: '#'
    },
    {
      id: 2,
      image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2017/08/slide-img3.jpg',
      title: 'Clearance Sale',
      subtitle: 'COLLECTION',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      buttonText: 'Buy Now',
      buttonLink: '#'
    }
  ]

  useEffect(() => {
    if (autoPlay) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
      }, interval)
      return () => clearInterval(timer)
    }
  }, [autoPlay, interval, slides.length])

  return (
    <div className="relative w-full overflow-hidden bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap">
          <div className="w-full px-4">
            <div className="relative w-full">
              <div className="relative w-full h-[600px] overflow-hidden">
                {slides.map((slide, index) => (
                  <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                  >
                    <div className="relative w-full h-full">
                      <Image
                        src={slide.image}
                        alt=""
                        fill
                        className="object-cover object-left-top"
                        priority={index === 0}
                      />
                      <div className={`absolute inset-0 flex items-center ${
                        index === 1 ? 'justify-end pr-16' : 'justify-start pl-16'
                      }`}>
                        <div className={`max-w-lg text-white ${
                          index === 1 ? 'text-right' : 'text-left'
                        }`}>
                          <div className="animate-[slideInUp_0.5s_ease-in-out]">
                            <h2 className="text-4xl font-light mb-2">
                              <span className="inline-block">{slide.title}</span>
                            </h2>
                          </div>
                          <div className="animate-[slideInLeft_0.5s_ease-in-out_0.2s_both]">
                            <h1 className="text-6xl font-bold mb-4">
                              <span className="inline-block">{slide.subtitle}</span>
                            </h1>
                          </div>
                          <div className="animate-[slideInRight_0.5s_ease-in-out_0.4s_both]">
                            <p className="text-lg mb-8 text-gray-200">
                              {slide.description}
                            </p>
                          </div>
                          <div className="animate-[fadeIn_0.5s_ease-in-out_0.6s_both]">
                            <Link 
                              href={slide.buttonLink || '#'} 
                              className="inline-block px-8 py-3 bg-white text-gray-900 font-semibold rounded hover:bg-gray-100 transition-colors duration-300"
                            >
                              {slide.buttonText}
                            </Link>
                          </div>
                        </div>
                      </div>
                      <Link 
                        href={slide.buttonLink || '#'} 
                        className="absolute inset-0 z-20"
                        aria-label="Learn more"
                      ></Link>
                    </div>
                  </div>
                ))}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-yellow-400 animate-[timer_5s_linear_infinite]"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes timer {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
      `}</style>
    </div>
  )
}

export default HeroSlider
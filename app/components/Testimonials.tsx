'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Testimonial } from '@/app/types'

interface TestimonialsProps {
  testimonials?: Testimonial[];
  autoPlay?: boolean;
  interval?: number;
}

const Testimonials: React.FC<TestimonialsProps> = ({ 
  testimonials = defaultTestimonials,
  autoPlay = true,
  interval = 5000 
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (autoPlay) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % testimonials.length);
      }, interval);
      return () => clearInterval(timer);
    }
  }, [autoPlay, interval, testimonials.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  // Safety check
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 relative inline-block">
              What Our Customers Say
              <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-blue-600 rounded-full"></span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base mt-4">
              Real feedback from our valued customers
            </p>
          </div>

          {/* Testimonials Carousel */}
          <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12">
            {/* Quote Icon */}
            <div className="absolute top-6 left-6 text-6xl text-blue-100 font-serif">"</div>
            
            {/* Testimonials Content */}
            <div className="relative z-10">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`transition-all duration-500 ${
                    index === currentSlide 
                      ? 'opacity-100 translate-x-0' 
                      : 'opacity-0 translate-x-full absolute top-0 left-0'
                  }`}
                  style={{ display: index === currentSlide ? 'block' : 'none' }}
                >
                  <div className="flex flex-col items-center text-center">
                    {/* Avatar */}
                    <div className="relative mb-6">
                      <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden ring-4 ring-blue-100">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 80px, 96px"
                        />
                      </div>
                      <div className="absolute -bottom-2 -right-2 bg-blue-600 rounded-full p-1.5">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </div>
                    </div>

                    {/* Testimonial Content */}
                    <blockquote className="mb-6">
                      <p className="text-gray-700 text-lg md:text-xl italic leading-relaxed">
                        "{testimonial.content}"
                      </p>
                    </blockquote>

                    {/* Author Info */}
                    <div className="flex items-center justify-center space-x-3">
                      <div className="h-px w-8 bg-gray-300"></div>
                      <div>
                        <Link 
                          href={testimonial.link || '#'} 
                          target="_blank"
                          className="font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200 text-lg"
                        >
                          {testimonial.name}
                        </Link>
                      </div>
                      <div className="h-px w-8 bg-gray-300"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Previous testimonial"
            >
              <svg className="w-5 h-5 text-gray-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Next testimonial"
            >
              <svg className="w-5 h-5 text-gray-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Dots Navigation */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    index === currentSlide
                      ? 'w-8 h-2 bg-blue-600'
                      : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const defaultTestimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Saraha Smith',
    content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, Lid est laborum dolo rumes fugats untras. dolore magna aliquam erat volutpat.',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/03/member1.jpg',
    link: '#'
  },
  {
    id: 2,
    name: 'Mark doe',
    content: 'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nam sapien nunc, convallis in sollicitudin in, ullamcorper ad eulibero.',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/03/member2.jpg',
    link: '#'
  },
  {
    id: 3,
    name: 'John Doe',
    content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/03/member3.jpg',
    link: '#'
  },
  {
    id: 4,
    name: 'Stephen Doe',
    content: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/03/member4.jpg',
    link: '#'
  }
];

export default Testimonials;
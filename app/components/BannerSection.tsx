import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Banner {
  id: string;
  image: string;
  title?: string;
  subtitle?: string;
  description?: string;
  buttonText?: string;
  link: string;
  className?: string;
}

const BannerSection: React.FC = () => {
  const leftBanner: Banner = {
    id: 'left-banner',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/03/img-5-1.jpg',
    title: 'Holiday season sale',
    subtitle: 'Off Up To 45% For All Books',
    buttonText: 'Buy Now',
    link: '/'
  };

  const rightBanners: Banner[][] = [
    [
      {
        id: 'free-delivery',
        image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/03/img-bg.png',
        title: 'Free Delivery',
        description: 'on orders over $99.',
        link: '/'
      },
      {
        id: 'photography-books',
        image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/03/img-bg.png',
        title: 'photography books',
        subtitle: 'featured',
        link: '/'
      }
    ],
    [
      {
        id: 'keep-reading',
        image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/03/img-bg.png',
        title: 'Keep Reading',
        description: 'Reading is the best for get idea',
        link: '/'
      },
      {
        id: 'new-books',
        image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/03/img-bg.png',
        title: 'New Books',
        subtitle: '70% off',
        buttonText: 'See more',
        link: '/',
        className: 'bg-gradient-to-r from-purple-600 to-purple-800'
      }
    ]
  ];

  const renderTitleWithBold = (title: string) => {
    const words = title.split(' ');
    return words.map((word, i) => {
      if (word === 'Delivery' || word === 'Reading' || word === 'Books') {
        return <span key={i} className="font-bold">{word} </span>;
      }
      return <span key={i}>{word} </span>;
    });
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Banner */}
          <div className="lg:w-1/2 group">
            <Link href={leftBanner.link} className="block relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative h-[400px] md:h-[500px] w-full">
                <Image
                  src={leftBanner.image}
                  alt={leftBanner.title || 'Offer banner'}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex items-center">
                  <div className="p-8 text-white">
                    <h3 className="text-2xl font-light mb-2 animate-fadeInUp">
                      {leftBanner.title}
                    </h3>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fadeInUp animation-delay-200">
                      {leftBanner.subtitle}
                    </h2>
                    <span className="inline-block px-8 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-300 animate-fadeInUp animation-delay-400">
                      {leftBanner.buttonText} →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Right Banners */}
          <div className="lg:w-1/2 space-y-6">
            {rightBanners.map((row, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {row.map((banner) => (
                  <div key={banner.id} className="group">
                    <Link 
                      href={banner.link} 
                      className={`block relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 h-[200px] ${banner.className || ''}`}
                    >
                      <div className="relative w-full h-full">
                        <Image
                          src={banner.image}
                          alt={banner.title || 'Offer banner'}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent flex items-center">
                          <div className="p-6 text-white">
                            {banner.subtitle && (
                              <h4 className="text-sm uppercase tracking-wider mb-2 opacity-90">
                                {banner.subtitle}
                              </h4>
                            )}
                            <h3 className="text-xl font-bold mb-2">
                              {banner.title && renderTitleWithBold(banner.title)}
                            </h3>
                            {banner.description && (
                              <p className="text-sm opacity-90 mb-3">
                                {banner.description}
                              </p>
                            )}
                            {banner.buttonText && (
                              <span className="inline-block text-sm font-semibold border-b-2 border-white pb-1 group-hover:border-yellow-300 transition-colors duration-200">
                                {banner.buttonText} →
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            ))}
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
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
      `}</style>
    </section>
  );
};

export default BannerSection;
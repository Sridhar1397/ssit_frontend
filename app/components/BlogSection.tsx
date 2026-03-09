'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { BlogPost } from '../types'

interface BlogSectionProps {
  posts?: BlogPost[];
}

const BlogSection: React.FC<BlogSectionProps> = ({ posts = defaultPosts }) => {
  // Safety check
  if (!posts || posts.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 relative inline-block">
            Latest Blog
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-blue-600 rounded-full"></span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base mt-4">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article 
              key={post.id} 
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              {/* Blog Image */}
              <div className="relative h-48 md:h-56 overflow-hidden">
                <Link href={`/blog/${post.slug}`} className="block w-full h-full">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </Link>
                
                {/* Date Badge */}
                <div className="absolute top-4 left-4 bg-blue-600 text-white rounded-lg p-2 text-center min-w-[60px]">
                  <span className="block text-lg font-bold">{new Date(post.date).getDate()}</span>
                  <span className="block text-xs uppercase">{new Date(post.date).toLocaleString('default', { month: 'short' })}</span>
                </div>
              </div>

              {/* Blog Content */}
              <div className="p-6">
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Post Meta */}
                <div className="border-t border-gray-100 pt-4">
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span>Posted by </span>
                      <Link href="#" className="ml-1 text-blue-600 hover:text-blue-700 hover:underline transition-colors duration-200">
                        {post.author}
                      </Link>
                    </li>
                    
                    <li className="flex items-center">
                      <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      <Link href={`/blog/${post.slug}#comments`} className="text-blue-600 hover:text-blue-700 hover:underline transition-colors duration-200">
                        {post.commentCount} Comments
                      </Link>
                    </li>
                    
                    <li className="flex items-center">
                      <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{post.date}</span>
                    </li>
                  </ul>

                  {/* Read More Button */}
                  <div className="mt-4">
                    <Link 
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200 group/btn"
                    >
                      <span>Read More</span>
                      <svg 
                        className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-1 transition-transform duration-200" 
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
            </article>
          ))}
        </div>

        {/* View All Posts Button */}
        <div className="text-center mt-12">
          <Link 
            href="/blog"
            className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg group"
          >
            <span>View All Posts</span>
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
    </section>
  )
}

const defaultPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Pellentesque habitant morbi',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum et mi vulputate gen vehicula maximus sagittis rhoncus tortor. Class aptent taciti sociosqu ad litora torquent perconubia nostra, per inceptos himenaeos. Sed vel nisi orci. Pellentesque sed dignissim dolor, sit amet gravida orci. Suspendisse imperdiet ex vel lacus imperdiet mollis. Sed feugiat enim sed eros interdum, [...]',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/blog-img1-3.jpg',
    date: 'Jan 04, 2016',
    author: 'MagikThemes',
    commentCount: 5,
    slug: 'my-test-example-post'
  },
  {
    id: 2,
    title: 'Standard blog post with photo',
    excerpt: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Donec mollis. Quis quefgh convallis libero in sapien pharetra tincidunt. Aliquam elit ante, malesuada id, tempor eu, gravidaid. Maecenas suscipit, risus et eleifend imperdiet, nisi orci ullamcorper massa, et adipiscing orci velit quis magna. Praesent sit amet ligula id orci venenatis auctor. Phasellus porttitor, metus non tincidunt [...]',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/blog-img2-2.jpg',
    date: 'Jan 02, 2016',
    author: 'MagikThemes',
    commentCount: 4,
    slug: 'hello-world-2-2'
  },
  {
    id: 3,
    title: 'Hello world our first post',
    excerpt: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Donec mollis. Quisque convallis libero in sapien pharetra tincidunt. Aliquam elit ante, malesuada id, tempor eu. Maecenas suscipit, risus et eleifend imperdiet, nisi orci ullamcorper massa, et adipiscing orci velit quis magna. Praesent sit amet ligula id orci venenatis auctor.Phasellus porttitor, metus non tincidunt dapibus, orci pede [...]',
    image: 'http://wpdemo.magikthemes.com/fluence/wp-content/uploads/sites/22/2016/01/blog-img3-2.jpg',
    date: 'Nov 10, 2015',
    author: 'MagikThemes',
    commentCount: 4,
    slug: 'hello-world-3'
  }
]

export default BlogSection
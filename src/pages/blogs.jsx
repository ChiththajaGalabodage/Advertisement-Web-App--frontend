import React from 'react';
import BlogCard from '../components/BlogCard';

const BlogsPage = () => {
  const blogPosts = [
    {
      title: 'The Future of Web Development',
      summary: 'A look into the latest trends and technologies shaping the web development landscape.',
      imageUrl: 'https://via.placeholder.com/600x400',
      date: 'May 20, 2024',
    },
    {
      title: 'Getting Started with MERN Stack',
      summary: 'An introductory guide for beginners to building full-stack applications with MongoDB, Express, React, and Node.js.',
      imageUrl: 'https://via.placeholder.com/600x400',
      date: 'May 15, 2024',
    },
    {
      title: 'Styling React Apps with Tailwind CSS',
      summary: 'Learn how to use Tailwind CSS utility classes to create beautiful, responsive React components quickly.',
      imageUrl: 'https://via.placeholder.com/600x400',
      date: 'May 10, 2024',
    },
    // Add more blog posts here
  ];

  return (
    <div className="bg-gray-100 py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Latest Articles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <BlogCard
              key={index}
              title={post.title}
              summary={post.summary}
              imageUrl={post.imageUrl}
              date={post.date}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogsPage;
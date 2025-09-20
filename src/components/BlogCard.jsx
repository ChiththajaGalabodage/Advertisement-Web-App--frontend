import React from 'react';

const BlogCard = ({ title, summary, imageUrl, date }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <span className="text-xs font-semibold text-gray-500 uppercase">{date}</span>
        <h3 className="text-xl font-bold text-gray-800 my-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{summary}</p>
        <a href="#" className="text-blue-500 hover:text-blue-700 font-semibold transition-colors duration-300">
          Read More &rarr;
        </a>
      </div>
    </div>
  );
};

export default BlogCard;
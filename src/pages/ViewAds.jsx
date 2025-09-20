import React from 'react';
import AdCard from '../components/AdCard';

const ViewAdsPage = () => {
  const ads = [
    {
      title: 'New Product Launch',
      description: 'Check out our latest innovation and get an exclusive discount for early birds.',
      imageUrl: 'https://via.placeholder.com/600x400',
      company: 'Tech Innovators Co.',
    },
    {
      title: 'Summer Sale!',
      description: 'Enjoy up to 50% off on all items for a limited time. Don\'t miss out!',
      imageUrl: 'https://via.placeholder.com/600x400',
      company: 'Fashion Outlet',
    },
    {
      title: 'Hiring Event',
      description: 'Looking for a new career? We\'re hiring for multiple roles across our company.',
      imageUrl: 'https://via.placeholder.com/600x400',
      company: 'Global Solutions',
    },
    // Add more ad data here
  ];

  return (
    <div className="bg-gray-100 py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Browse Advertisements</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {ads.map((ad, index) => (
            <AdCard
              key={index}
              title={ad.title}
              description={ad.description}
              imageUrl={ad.imageUrl}
              company={ad.company}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ViewAdsPage;
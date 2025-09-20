import React, { useState } from 'react';
import { Search, MapPin, Filter, Heart, MessageCircle, Star, ChevronDown, Menu } from 'lucide-react';

const AdCard = ({ title, price, location, category, imageUrl, isFeatured, isHot, country }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-40 object-cover"
        />
        
        <div className="absolute top-2 left-2">
          <div className="bg-white/80 rounded-full p-1.5 hover:bg-white transition-colors">
            <Heart className="w-4 h-4 text-red-500" />
          </div>
        </div>
        
        {isFeatured && (
          <div className="absolute bottom-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded text-xs font-bold">
            FEATURED
          </div>
        )}
        {isHot && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
            HOT
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-orange-500 font-bold text-lg">
            ₹ {price}
          </span>
          <div className="bg-gray-100 rounded-full p-1.5 hover:bg-gray-200 transition-colors cursor-pointer">
            <MessageCircle className="w-4 h-4 text-gray-600" />
          </div>
        </div>
        
        <h3 className="text-gray-800 font-medium mb-2 text-sm line-clamp-2 hover:text-blue-600 transition-colors cursor-pointer">
          {title}
        </h3>
        
        <div className="flex items-center text-gray-500 text-xs mb-2">
          <MapPin className="w-3 h-3 mr-1" />
          <span>{country}</span>
        </div>
        
        <div className="text-gray-500 text-xs mb-2 bg-gray-100 px-2 py-1 rounded inline-block">
          {category}
        </div>
        
        <div className="text-gray-400 text-xs">
          1 year ago
        </div>
      </div>
    </div>
  );
};

const HomePage = () => {
  const [activeTab, setActiveTab] = useState('All');

  const ads = [
    { title: 'Plastic Table674', price: '1116', location: 'France', country: 'France', category: 'Home & Living', imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'Jeep Grand Cherokee...', price: '2654', location: 'Algeria', country: 'Algeria', category: 'Vehicles', imageUrl: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'Resistance Band Set S-in...', price: '2696', location: 'Namibia', country: 'Namibia', category: 'Hobbies, Sports & Kids', imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'Jeep Grand Cherokee...', price: '5930', location: 'Italy', country: 'Italy', category: 'Vehicles', imageUrl: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'UEFA EURO-2020 Machin...', price: '5849', location: 'South Georgia', country: 'South Georgia', category: 'Hobbies, Sports & Kids', imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    
    { title: 'Tesla Roadster244', price: '1419', location: 'South Africa', country: 'South Africa', category: 'Vehicles', imageUrl: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'HP Pavilion 15-...', price: '3994', location: 'Egypt', country: 'Egypt', category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'Acura RDX for sale(TO)', price: '5735', location: 'Jamaica', country: 'Jamaica', category: 'Vehicles', imageUrl: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'Jeep Grand Cherokee...', price: '1173', location: 'North Korea', country: 'North Korea', category: 'Vehicles', imageUrl: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'Villa for Rent in New...', price: '1302', location: 'French Southern and...', country: 'French Southern', category: 'Business & Industry', imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    
    { title: 'TVS Raider 125TD', price: '5413', location: 'Oman', country: 'Oman', category: 'Vehicles', imageUrl: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'Chester Machine Stitche...', price: '3044', location: 'Eritrea', country: 'Eritrea', category: 'Hobbies, Sports & Kids', imageUrl: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'MacBook Pro160', price: '476', location: 'Niger', country: 'Niger', category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'Starex 19 NB Wide Led T...', price: '4541', location: 'Namibia', country: 'Namibia', category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'Dell Core i5 6th Gen|HDD...', price: '1097', location: 'Canada', country: 'Canada', category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop', isFeatured: true, isHot: false },
    
    { title: 'Dell Core i5 6th Gen|HDD...', price: '4040', location: 'El Salvador', country: 'El Salvador', category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'Premium Quality Riding...', price: '4169', location: 'Vanuatu', country: 'Vanuatu', category: 'Hobbies, Sports & Kids', imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'Fitness Biceps Equipment...', price: '4993', location: 'China', country: 'China', category: 'Hobbies, Sports & Kids', imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'Buy yoga Gym Ball and G...', price: '5955', location: 'Martinique', country: 'Martinique', category: 'Hobbies, Sports & Kids', imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    { title: 'Hero Ignitor - Techno BS...', price: '5421', location: 'Bosnia and Herzegovina', country: 'Bosnia and Herzegovina', category: 'Vehicles', imageUrl: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=300&h=200&fit=crop', isFeatured: false, isHot: false },
    
    { title: 'Chevrolet Equinox (2022)...', price: '466', location: 'United Kingdom', country: 'United Kingdom', category: 'Vehicles', imageUrl: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=300&h=200&fit=crop', isFeatured: true, isHot: false },
    { title: 'Samsung Galaxy S20 (S...', price: '3132', location: 'Bermuda', country: 'Bermuda', category: 'Mobile Phone', imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop', isFeatured: true, isHot: false },
    { title: 'Huawei Mate 30 6.62 No...', price: '3239', location: 'Paraguay', country: 'Paraguay', category: 'Mobile Phone', imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop', isFeatured: true, isHot: false }
  ];

  const tabs = ['All', 'Featured', 'Urgent', 'Latest'];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Breadcrumb */}
      <div className="bg-white px-4 py-3 border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex items-center text-sm text-gray-600">
          <span className="hover:text-blue-600 cursor-pointer transition-colors">Home</span>
          <span className="mx-2 text-gray-400">&gt;</span>
          <span className="text-blue-600">Ads</span>
        </div>
      </div>

      {/* Search Section */}
      <section className="bg-white py-6 px-4 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex items-center w-full lg:w-auto bg-white rounded-lg border border-gray-300 overflow-hidden shadow-sm">
              <button className="bg-gray-100 text-gray-700 px-4 py-3 hover:bg-gray-200 transition-colors flex items-center border-r border-gray-300">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </button>
              <input
                type="text"
                placeholder="Search"
                className="flex-1 lg:w-80 px-4 py-3 text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Location"
                className="w-full lg:w-60 px-4 py-3 text-gray-700 placeholder-gray-500 focus:outline-none border-l border-gray-300"
              />
            </div>
            
            <div className="flex space-x-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ads Grid */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {ads.map((ad, index) => (
              <AdCard
                key={index}
                title={ad.title}
                price={ad.price}
                location={ad.location}
                country={ad.country}
                category={ad.category}
                imageUrl={ad.imageUrl}
                isFeatured={ad.isFeatured}
                isHot={ad.isHot}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-white border border-gray-300 text-gray-700 font-medium py-3 px-8 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
              Load more
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-6 lg:mb-0">
              <div className="bg-blue-600 p-2 rounded-lg">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-bold">Adlisting</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-300 mb-6 lg:mb-0">
              <a href="#" className="hover:text-white transition-colors">Listing</a>
              <a href="#" className="hover:text-white transition-colors">About us</a>
              <a href="#" className="hover:text-white transition-colors">Blog</a>
              <a href="#" className="hover:text-white transition-colors">Pricing Plan</a>
            </div>
            
            <div className="flex space-x-4">
              <button className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-700 transition-colors flex items-center">
                <span className="mr-2">📱</span>
                App Store
              </button>
              <button className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-700 transition-colors flex items-center">
                <span className="mr-2">▶️</span>
                Google Play
              </button>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-gray-800 text-center text-sm text-gray-500">
            Copyright 2024 Louzex Labs. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
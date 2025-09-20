import React from 'react';

const AdCard = ({ title, description, imageUrl, company }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <span className="text-xs font-semibold text-blue-500 uppercase">{company}</span>
        <h3 className="text-xl font-bold text-gray-800 my-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        <button className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md w-full hover:bg-blue-700 transition-colors duration-300">
          View Ad
        </button>
      </div>
    </div>
  );
};

export default AdCard;
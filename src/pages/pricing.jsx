import React from 'react';

const PricingPage = () => {
  const plans = [
    {
      name: 'Basic Plan',
      price: '$19',
      features: ['5GB storage', '50 email accounts', '24/7 support'],
      isPopular: false,
    },
    {
      name: 'Standard Plan',
      price: '$49',
      features: ['20GB storage', '200 email accounts', '24/7 support', 'Advanced analytics'],
      isPopular: true,
    },
    {
      name: 'Premium Plan',
      price: '$99',
      features: ['Unlimited storage', 'Unlimited email accounts', 'Priority support', 'Custom features'],
      isPopular: false,
    },
  ];

  return (
    <div className="bg-gray-50 py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Choose the Right Plan</h2>
        <p className="text-gray-600 mb-12">
          Select a plan that best fits your needs, whether you're a small business or a large enterprise.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white p-8 rounded-lg shadow-lg relative ${plan.isPopular ? 'border-4 border-blue-500 transform scale-105' : ''}`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-0 -mt-4 -mr-4 px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full transform rotate-12">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
              <p className="text-4xl font-extrabold text-blue-600 mb-4">{plan.price}</p>
              <ul className="text-gray-600 text-left mb-6 space-y-2">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-md font-semibold transition-colors duration-300 ${plan.isPopular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
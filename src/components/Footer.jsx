import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-8 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        {/* Left Section: Copyright */}
        <div className="text-center md:text-left mb-4 md:mb-0">
          <p className="text-sm">&copy; 2024 Your Company. All Rights Reserved.</p>
        </div>

        {/* Right Section: Social Media Icons (placeholders) */}
        <div className="flex space-x-4">
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">
            {/* Facebook Icon */}
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.871v-6.985h-2.54V12h2.54V9.794c0-2.508 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.77l-.44 2.89h-2.33v6.985C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">
            {/* Twitter Icon */}
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8.29 20.251c7.265 0 11.23-6.007 11.23-11.23 0-.17-.003-.34-.01-.508A8.026 8.026 0 0022 5.09c-.8.355-1.66.594-2.558.705a4.12 4.12 0 001.8-2.457c-.848.502-1.786.868-2.784 1.066a4.095 4.095 0 00-6.958 3.737A11.693 11.693 0 013 4.288c-1.21.05-2.38.25-3.486.582a4.094 4.094 0 001.272 5.462A4.096 4.096 0 01.996 9.5v.05A4.097 4.097 0 004.288 13.6c-.63.172-1.29.208-1.97.078a4.114 4.114 0 003.83 2.845A8.157 8.157 0 010 18.296c1.192.368 2.454.555 3.754.555 4.502 0 8.75-3.84 8.75-8.75 0-.134-.002-.268-.005-.4a6.234 6.234 0 001.52-1.583 4.112 4.112 0 001.192-.748 4.097 4.097 0 00-1.192-.748c.11.262.202.53.277.804A8.095 8.095 0 0119.5 7.15c.18 0 .356-.01.53-.02a.864.864 0 01.32-.016a4.097 4.097 0 00-1.644-1.248z" />
            </svg>
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition duration-300">
            {/* Instagram Icon */}
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M12.315 2.446a6.83 6.83 0 00-2.63 0C6.678 2.5 4.9 4.27 4.9 6.83c0 2.56.002 5.122 0 7.684a6.83 6.83 0 002.446 5.204 6.83 6.83 0 005.204 0c2.562-.002 5.124 0 7.684.002a6.83 6.83 0 005.204-2.446c-.002-2.562 0-5.124.002-7.684a6.83 6.83 0 00-5.204-5.204c-2.562.002-5.124 0-7.684-.002zM12 18.5a6.5 6.5 0 100-13 6.5 6.5 0 000 13zm0-10.5a4 4 0 100 8 4 4 0 000-8zm5-2.5a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
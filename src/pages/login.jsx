import React, { useState } from 'react';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('customer@mail.com');
  const [password, setPassword] = useState('••••••••');

  const handleLogin = () => {
    console.log('Login attempted with:', { email, password });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Removed Navbar */}

      <div className="flex items-center justify-center py-16 px-4">
        <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">
          <h2 className="text-2xl font-semibold text-center text-gray-800 mb-8">
            Login to your account
          </h2>

          <div className="space-y-6">
            <div>
              <label className="block text-gray-600 text-sm mb-2">
                Email
              </label>
              <input
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="customer@mail.com"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-gray-600 text-sm">
                  Password
                </label>
                <a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                  Forgot Password
                </a>
              </div>
              <div className="relative">
                <input
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700 pr-12"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              className="w-full bg-black text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-800 transition-colors flex items-center justify-center"
              onClick={handleLogin}
            >
              Login
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button className="w-full inline-flex justify-center py-3 px-4 border border-gray-300 rounded-lg bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <span className="text-blue-600 mr-2">in</span>
                LinkedIn
              </button>
              <button className="w-full inline-flex justify-center py-3 px-4 border border-gray-300 rounded-lg bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <span className="mr-2">🐙</span>
                Github
              </button>
            </div>
          </div>

          <p className="text-center text-gray-600 text-sm mt-8">
            Don't have an account?{" "}
            <a href="#" className="font-semibold text-gray-800 hover:text-blue-600 transition-colors">
              Create Account
            </a>
          </p>
        </div>
      </div>

      {/* Floating elements */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3">
        <button className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors flex items-center">
          Purchase Now
          <span className="ml-2">🛒</span>
        </button>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center">
          Chat with us
          <span className="ml-2">👋</span>
        </button>
      </div>
    </div>
  );
};

export default LoginPage;

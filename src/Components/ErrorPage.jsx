import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, MoveLeft, AlertTriangle } from 'lucide-react';

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-lg mx-auto">
        
        {/* Icon & 404 Text */}
        <div className="flex justify-center mb-6">
          <AlertTriangle className="h-24 w-24 text-orange-500 opacity-80" />
        </div>
        
        <h1 className="text-8xl font-extrabold text-gray-800 mb-2 tracking-tighter">
          4<span className="text-orange-500">0</span>4
        </h1>
        
        <h2 className="text-3xl font-bold text-gray-700 mb-4">
          Oops! Page Not Found
        </h2>
        
        <p className="text-gray-500 mb-8 text-lg">
          Lagta hai aap raasta bhatak gaye hain. Jo page aap dhund rahe hain wo ya to hata diya gaya hai ya uska naam badal gaya hai.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* Go Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center px-6 py-3 border border-gray-300 text-gray-700 bg-white rounded-lg hover:bg-gray-50 hover:text-orange-500 transition-all shadow-sm font-medium"
          >
            <MoveLeft className="mr-2 h-5 w-5" />
            Go Back
          </button>

          {/* Go Home Button */}
          <Link
            to="/"
            className="flex items-center justify-center px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-all shadow-md font-medium"
          >
            <Home className="mr-2 h-5 w-5" />
            Back to Home
          </Link>
        </div>
      </div>

      {/* Footer Text */}
      <div className="mt-12 text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Donvik Tech. All rights reserved.
      </div>
    </div>
  );
};

export default ErrorPage;
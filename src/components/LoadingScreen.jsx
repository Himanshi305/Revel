import { useState, useEffect } from "react";

export default function LoadingScreen({ children, duration = 2000 }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="text-center fade-in-up">
          <div className="relative">
            {/* Animated loading spinner with glow effect */}
            <div className="relative w-20 h-20 mx-auto mb-6">
              <div className="w-20 h-20 border-4 border-gray-700 border-t-white rounded-full animate-spin"></div>
              <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-t-white rounded-full animate-spin" style={{ animationDuration: '1.5s' }}></div>
              <div className="absolute inset-2 w-16 h-16 border-4 border-transparent border-t-white rounded-full animate-spin" style={{ animationDuration: '2s' }}></div>
            </div>
            
            {/* Brand name with enhanced styling */}
            <div className="text-white text-3xl font-bold mb-2 tracking-wider">
              REVEL
            </div>
            
            {/* Loading text with shimmer effect */}
            <div className="text-gray-400 text-sm tracking-wide">
              Loading your Marvel experience...
            </div>
            
            {/* Progress bar */}
            <div className="w-48 h-1 bg-gray-700 rounded-full mt-6 mx-auto overflow-hidden">
              <div className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full animate-pulse" style={{ width: '60%' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return children;
}

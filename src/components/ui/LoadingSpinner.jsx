import React from "react";

const LoadingSpinner = () => {
  return (
    <>
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <div className="w-14 h-14 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
        <p className="text-lg font-semibold text-gray-600">Loading...</p>
      </div>
    </>
  );
};

export default LoadingSpinner;

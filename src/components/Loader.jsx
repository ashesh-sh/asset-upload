import React from "react";

function Loader() {
  return (
    <div className="absolute inset-0 min-h-[100svh] p-5 bg-gray-100 min-w-screen">
      <div className="flex min-h-[100svh] min-w-screen items-center justify-center space-x-2 animate-pulse">
        <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
        <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
        <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
      </div>
    </div>
  );
}

export default Loader;

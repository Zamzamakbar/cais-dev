// src/components/Shared/Loader.jsx

import React from 'react';

function Loader  ()  {
  return (
    <div className="flex justify-center items-center py-8">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      <p className="ml-4 text-gray-600">Memuat...</p>
    </div>
  );
};

export default Loader;
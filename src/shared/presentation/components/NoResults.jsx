// src/components/Shared/NoResults.jsx

import React from 'react';

function NoResults  ()  {
  return (
    <div className="flex justify-center items-center py-8">
      <div className="text-center text-gray-500">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.172 16.172A4 4 0 0112 15a4 4 0 012.828 1.172M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8 4h.01"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">
          Tidak ada aktivitas yang ditemukan
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Coba sesuaikan filter pencarian Anda.
        </p>
      </div>
    </div>
  );
};

export default NoResults;
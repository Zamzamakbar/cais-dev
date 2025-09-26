// src/components/Title.jsx

import React from 'react';

const headingClasses = {
  h1: 'text-4xl md:text-5xl lg:text-6xl',
  h2: 'text-3xl md:text-4xl',
  h3: 'text-2xl md:text-3xl',
  h4: 'text-xl md:text-2xl',
  h5: 'text-lg md:text-xl',
  h6: 'text-base md:text-lg',
};

function Title({ as = 'h3', className = '', children, subtitle }) {
  const Tag = as;
  const sizeClass = headingClasses[Tag] || headingClasses.h1;

  return (
    <div className={`mb-4 ${className}`}>
      <Tag className={`font-bold dark:text-white ${sizeClass}`}>
        {children}
      </Tag>
      {subtitle && (
        <p className="text-lg md:text-xl text-gray-500 mt-2 dark:text-gray-300">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default Title;
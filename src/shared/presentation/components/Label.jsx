// src/components/Label.jsx

import React from 'react';

function Label({ htmlFor, text, className, children }) {
  return (
    <label htmlFor={htmlFor} className={`block text-gray-500 text-sm font-semibold mb-1  dark:text-white ${className}`}>
      {text}
      {children}
    </label>
  );
}

export default Label;
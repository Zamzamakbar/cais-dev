import React from 'react';

const FormSection = ({ title, children }) => {
  return (
    <div>
      <h6 className="text-lg font-bold mb-4 text-gray-800">{title}</h6>
      {children}
    </div>
  );
};

export default FormSection;
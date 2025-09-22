import React from 'react';

function FormSection({ title, children }) {
  return (
    <div className="mb-6">
      <h6 className="text-lg font-medium mb-4">{title}</h6>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
}

export default FormSection;
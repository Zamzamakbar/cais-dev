import React, { useState } from "react";

const ToggleButton = ({ initialValue = 0, onChange }) => {
  const [isActive, setIsActive] = useState(initialValue === 1);

  const handleToggle = () => {
    const newValue = !isActive ? 1 : 0;
    setIsActive(!isActive);
    if (onChange) onChange(newValue);
  };

  return (
    <div
      className="relative inline-flex flex items-center  cursor-pointer"
      onClick={handleToggle}
    >
      <div
        className={`w-9 h-5 bg-accent rounded-full border-2  border-accent transition-all duration-300 ease-in-out ${
          isActive ? "bg-green-500" : "bg-gray-300"
        }`}
      >
        <div
          className={`absolute w-4 h-4 bg-white rounded-full shadow-md transform transition-all duration-300 ease-in-out  ${
            isActive ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </div>
    </div>
  );
};

export default ToggleButton;
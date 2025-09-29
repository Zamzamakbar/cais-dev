import React from "react";

const ToggleButton = ({ value = 0, onChange, disabled = false }) => {
  // Remove local state, use value prop directly
  const isActive = value === 1; // Convert to boolean based on value

  const handleToggle = () => {
    if (disabled) return;
    const newValue = !isActive ? 1 : 0;
    if (onChange) onChange(newValue);
  };

  return (
    <div
      className="relative inline-flex items-center cursor-pointer"
      onClick={handleToggle}
    >
      <div
        className={`w-9 h-5 bg-accent rounded-full border-2 border-accent transition-all duration-300 ease-in-out ${
          isActive ? "bg-green-500" : "bg-gray-300"
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        <div
          className={`absolute w-4 h-4 bg-white rounded-full shadow-md transform transition-all duration-300 ease-in-out ${
            isActive ? "translate-x-4" : "translate-x-0"
          } ${disabled ? "cursor-not-allowed" : ""}`}
        />
      </div>
    </div>
  );
};

export default ToggleButton;
import React from "react";

function Button({
  children,
  type = "button",
  bgColor = "bg-blue-500",
  textColor = "text-white",
  className = "px-4 py-2 text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition duration-200",
  ...props
}) {
  return (
    <button
      className={`px-2 py-2 rounded-lg ${bgColor} ${textColor} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;

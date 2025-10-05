import React from "react";
import PropTypes from "prop-types";

function Input({
  label,
  type,
  placeholder,
  error,
  helperText,
  required,
  value,
  onChange,
  icon,
  rightIcon,
  ...rest
}) {
  return (
    <div className="w-full mb-4">
      {label && (
        <label className="block mb-1 font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={`w-full border-2 rounded-lg px-3 py-2 focus:outline-none focus:border-vibrant-teal focus:ring-2 focus:ring-vibrant-teal transition-all duration-200 ${
            icon ? "pl-10" : ""
          } ${rightIcon ? "pr-10" : ""} ${error ? "border-red-500" : "border-gray-300"}`}
          {...rest}
        />
        {rightIcon && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">{rightIcon}</span>
        )}
      </div>
      {helperText && !error && (
        <div className="text-sm text-gray-500 mt-1">{helperText}</div>
      )}
      {error && (
        <div className="text-sm text-red-500 mt-1">{error}</div>
      )}
    </div>
  );
}

Input.propTypes = {
  label: PropTypes.string,
  type: PropTypes.string,
  placeholder: PropTypes.string,
  error: PropTypes.string,
  helperText: PropTypes.string,
  required: PropTypes.bool,
  value: PropTypes.any,
  onChange: PropTypes.func,
  icon: PropTypes.node,
  rightIcon: PropTypes.node,
};

Input.defaultProps = {
  type: "text",
  required: false,
};

export default Input;

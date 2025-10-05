import React from "react";
import PropTypes from "prop-types";

const VARIANT_STYLES = {
  primary: "bg-deep-navy text-white hover:bg-opacity-90",
  secondary: "border-2 border-deep-navy text-deep-navy hover:bg-deep-navy hover:text-white",
  accent: "bg-vibrant-teal text-white hover:bg-opacity-90",
};

const SIZE_STYLES = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

const Spinner = () => (
  <span className="inline-block w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin mr-2" />
);

function Button({
  variant,
  size,
  disabled,
  loading,
  onClick,
  children,
  className,
  type,
  ...rest
}) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-vibrant-teal disabled:opacity-50 disabled:cursor-not-allowed";
  const variantStyle = VARIANT_STYLES[variant] || VARIANT_STYLES.primary;
  const sizeStyle = SIZE_STYLES[size] || SIZE_STYLES.md;
  return (
    <button
      type={type}
      className={`${base} ${variantStyle} ${sizeStyle} ${className || ""}`}
      disabled={disabled || loading}
      onClick={onClick}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}

Button.propTypes = {
  variant: PropTypes.oneOf(["primary", "secondary", "accent"]),
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  onClick: PropTypes.func,
  children: PropTypes.node,
  className: PropTypes.string,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
};

Button.defaultProps = {
  variant: "primary",
  size: "md",
  disabled: false,
  loading: false,
  type: "button",
};

export default Button;

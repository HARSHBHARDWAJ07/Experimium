import React from "react";
import PropTypes from "prop-types";

const PADDING_STYLES = {
  none: "p-0",
  sm: "p-2",
  md: "p-4",
  lg: "p-6",
};

function Card({ children, className, hoverable, padding, onClick, ...rest }) {
  const base = "bg-white rounded-lg shadow-md";
  const paddingStyle = PADDING_STYLES[padding] || PADDING_STYLES.md;
  const hover = hoverable
    ? "hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
    : "";
  const cursor = onClick ? "cursor-pointer" : "";
  return (
    <div
      className={`${base} ${paddingStyle} ${hover} ${cursor} ${className || ""}`}
      onClick={onClick}
      {...rest}
    >
      {children}
    </div>
  );
}

Card.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  hoverable: PropTypes.bool,
  padding: PropTypes.oneOf(["none", "sm", "md", "lg"]),
  onClick: PropTypes.func,
};

Card.defaultProps = {
  hoverable: false,
  padding: "md",
};

export default Card;

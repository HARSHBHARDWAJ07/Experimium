import React, { useState } from "react";
import PropTypes from "prop-types";

const STAR_FULL = "★";
const STAR_EMPTY = "☆";

function Rating({ value, max, readonly, onChange, showValue, size }) {
  const [hovered, setHovered] = useState(null);
  const displayValue = hovered !== null ? hovered : value;
  const sizeClass = size === "lg" ? "text-lg" : size === "sm" ? "text-sm" : "text-base";

  const handleClick = (i) => {
    if (!readonly && onChange) onChange(i + 1);
  };

  const handleMouseEnter = (i) => {
    if (!readonly) setHovered(i + 1);
  };

  const handleMouseLeave = () => {
    if (!readonly) setHovered(null);
  };

  return (
    <div className={`inline-flex items-center gap-1 ${sizeClass}`}>
      {[...Array(max)].map((_, i) => {
        const filled = displayValue >= i + 1;
        return (
          <span
            key={i}
            className={`cursor-pointer select-none ${filled ? "text-yellow-400" : "text-gray-300"} transition-colors duration-200"`}
            onClick={() => handleClick(i)}
            onMouseEnter={() => handleMouseEnter(i)}
            onMouseLeave={handleMouseLeave}
            aria-label={`Rate ${i + 1}`}
            tabIndex={readonly ? -1 : 0}
            role={readonly ? undefined : "button"}
          >
            {filled ? STAR_FULL : STAR_EMPTY}
          </span>
        );
      })}
      {showValue && (
        <span className="ml-2 text-gray-600">{value.toFixed(1)}/{max.toFixed(1)}</span>
      )}
    </div>
  );
}

Rating.propTypes = {
  value: PropTypes.number.isRequired,
  max: PropTypes.number,
  readonly: PropTypes.bool,
  onChange: PropTypes.func,
  showValue: PropTypes.bool,
  size: PropTypes.oneOf(["sm", "md", "lg"]),
};

Rating.defaultProps = {
  max: 5,
  readonly: false,
  showValue: false,
  size: "md",
};

export default Rating;

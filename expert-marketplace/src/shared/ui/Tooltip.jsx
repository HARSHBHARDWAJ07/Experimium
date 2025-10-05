import React, { useState, useRef } from "react";
import PropTypes from "prop-types";

function Tooltip({ content, children, position }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  // Position classes
  const posClass = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  }[position] || posClass.top;

  return (
    <span
      className="relative group"
      ref={ref}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      tabIndex={0}
    >
      {children}
      <span
        className={`pointer-events-none absolute z-50 whitespace-nowrap bg-gray-900 text-white text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${posClass}`}
        style={{ visibility: visible ? "visible" : "hidden" }}
        role="tooltip"
      >
        {content}
        {/* Arrow */}
        <span className="absolute left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45" style={{ bottom: position === "top" ? "-4px" : undefined, top: position === "bottom" ? "-4px" : undefined, right: position === "left" ? "-4px" : undefined, left: position === "right" ? "-4px" : undefined }} />
      </span>
    </span>
  );
}

Tooltip.propTypes = {
  content: PropTypes.node.isRequired,
  children: PropTypes.node.isRequired,
  position: PropTypes.oneOf(["top", "bottom", "left", "right"]),
};

Tooltip.defaultProps = {
  position: "top",
};

export default Tooltip;

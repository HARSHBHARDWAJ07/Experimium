import React from "react";
import PropTypes from "prop-types";
// Example: import { FaStar } from "react-icons/fa";

function getScoreColor(score) {
  if (score >= 90) return "bg-green-100 text-green-800";
  if (score >= 80) return "bg-blue-100 text-blue-800";
  if (score >= 70) return "bg-yellow-100 text-yellow-800";
  return "bg-red-100 text-red-800";
}

function Badge({ score, variant, size, children, icon }) {
  const colorClass = score !== undefined ? getScoreColor(score) : "bg-gray-100 text-gray-800";
  const base = "inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold transition-all duration-200";
  const sizeClass = size === "lg" ? "text-base px-4 py-2" : "";
  return (
    <span className={`${base} ${colorClass} ${sizeClass}`}>
      {icon && <span className="mr-1">{icon}</span>}
      {children ? children : score !== undefined ? `${score}/100` : null}
    </span>
  );
}

Badge.propTypes = {
  score: PropTypes.number,
  variant: PropTypes.string,
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  children: PropTypes.node,
  icon: PropTypes.node,
};

Badge.defaultProps = {
  size: "md",
};

export default Badge;

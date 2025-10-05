import React from "react";
import PropTypes from "prop-types";

const SIZE_MAP = {
  xs: 24,
  sm: 32,
  md: 48,
  lg: 64,
  xl: 96,
  "2xl": 128,
};

const STATUS_COLORS = {
  online: "bg-green-500",
  offline: "bg-gray-400",
  away: "bg-yellow-500",
};

function getInitials(name) {
  if (!name) return "?";
  const parts = name.split(" ");
  return parts.length === 1
    ? parts[0][0]
    : parts[0][0] + parts[parts.length - 1][0];
}

function Avatar({ src, alt, name, size, status, bordered }) {
  const dimension = SIZE_MAP[size] || SIZE_MAP.md;
  const initials = getInitials(name);
  return (
    <div className="relative inline-block" style={{ width: dimension, height: dimension }}>
      {src ? (
        <img
          src={src}
          alt={alt || name}
          className={`rounded-full object-cover w-full h-full ${bordered ? "ring-2 ring-white" : ""}`}
        />
      ) : (
        <div
          className={`rounded-full w-full h-full flex items-center justify-center font-bold text-white bg-gradient-to-br from-deep-navy to-vibrant-teal ${bordered ? "ring-2 ring-white" : ""}`}
        >
          {initials}
        </div>
      )}
      {status && (
        <span
          className={`absolute bottom-1 right-1 w-3 h-3 rounded-full border-2 border-white ${STATUS_COLORS[status]}`}
        />
      )}
    </div>
  );
}

Avatar.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string,
  name: PropTypes.string,
  size: PropTypes.oneOf(["xs", "sm", "md", "lg", "xl", "2xl"]),
  status: PropTypes.oneOf(["online", "offline", "away"]),
  bordered: PropTypes.bool,
};

Avatar.defaultProps = {
  size: "md",
  bordered: false,
};

export default Avatar;

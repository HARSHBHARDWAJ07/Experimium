import React from "react";
import PropTypes from "prop-types";

function Skeleton({ variant, width, height, count, className }) {
  const base = "bg-gray-200 animate-pulse";
  const style = {
    width: width || (variant === "text" ? "100%" : variant === "circle" ? height : "auto"),
    height: height || (variant === "text" ? "1rem" : variant === "circle" ? width : "2rem"),
    borderRadius:
      variant === "circle"
        ? "9999px"
        : variant === "rectangle"
        ? "0.5rem"
        : "0.25rem",
  };
  const skeletonEl = (
    <div
      className={`${base} ${className || ""}`}
      style={style}
    />
  );
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <React.Fragment key={i}>{skeletonEl}</React.Fragment>
      ))}
    </>
  );
}

Skeleton.propTypes = {
  variant: PropTypes.oneOf(["text", "circle", "rectangle"]),
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  count: PropTypes.number,
  className: PropTypes.string,
};

Skeleton.defaultProps = {
  variant: "text",
  count: 1,
};

export default Skeleton;

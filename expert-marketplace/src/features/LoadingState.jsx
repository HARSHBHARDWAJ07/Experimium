import React from "react";

function LoadingState({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-vibrant-teal mb-4" />
      <span className="text-lg text-gray-700">{message || "Loading..."}</span>
    </div>
  );
}

export default LoadingState;

import React from "react";
import Button from "../shared/ui/Button";

function EmptyState({ message, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <span className="text-4xl mb-4">😕</span>
      <p className="text-lg text-gray-700 mb-2">{message || "No data found."}</p>
      {actionLabel && <Button variant="accent" size="md" onClick={onAction}>{actionLabel}</Button>}
    </div>
  );
}

export default EmptyState;

import React, { useRef } from "react";
import PropTypes from "prop-types";

function Tabs({ tabs, activeTab, onTabChange }) {
  const tabListRef = useRef(null);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    const idx = tabs.findIndex((t) => t.id === activeTab);
    if (e.key === "ArrowRight") {
      const next = tabs[(idx + 1) % tabs.length];
      onTabChange(next.id);
    } else if (e.key === "ArrowLeft") {
      const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
      onTabChange(prev.id);
    }
  };

  return (
    <div className="w-full">
      <div
        className="flex border-b"
        ref={tabListRef}
        role="tablist"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`px-4 py-2 font-medium transition-colors duration-200 border-b-2 focus:outline-none ${
              tab.id === activeTab
                ? "border-vibrant-teal text-vibrant-teal"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
            onClick={() => onTabChange(tab.id)}
            role="tab"
            aria-selected={tab.id === activeTab}
            tabIndex={tab.id === activeTab ? 0 : -1}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}

Tabs.propTypes = {
  tabs: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      label: PropTypes.node.isRequired,
    })
  ).isRequired,
  activeTab: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  onTabChange: PropTypes.func.isRequired,
};

export default Tabs;

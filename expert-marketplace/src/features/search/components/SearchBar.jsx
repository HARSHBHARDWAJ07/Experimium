import React, { useState, useRef, useEffect } from "react";
import PropTypes from "prop-types";
import { FiSearch, FiFilter, FiX } from "react-icons/fi";
import Button from "../../../shared/ui/Button";

const mockSuggestions = [
  "International Expansion",
  "Sales Strategy",
  "Product Development",
];

function SearchBar({ onSearch, placeholder, className }) {
  const [value, setValue] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [filtered, setFiltered] = useState(mockSuggestions);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) &&
          inputRef.current && !inputRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInput = (e) => {
    const inputValue = e.target.value;
    setValue(inputValue);
    setShowDropdown(true);
    setFiltered(
      mockSuggestions.filter((s) =>
        s.toLowerCase().includes(inputValue.toLowerCase())
      )
    );
  };

  const handleSuggestionClick = (s) => {
    setValue(s);
    setShowDropdown(false);
    if (onSearch) onSearch(s);
  };

  const handleSearch = () => {
    if (onSearch) onSearch(value);
    setShowDropdown(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") setShowDropdown(false);
    if (e.key === "Enter") handleSearch();
  };

  const clearSearch = () => {
    setValue("");
    setShowDropdown(false);
    if (onSearch) onSearch("");
    inputRef.current?.focus();
  };

  return (
    <div className={`relative w-full max-w-4xl mx-auto ${className || ""}`}>
      <div className="relative">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl z-10" />
        
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleInput}
          onFocus={() => setShowDropdown(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || "What challenge are you trying to solve?"}
          className="w-full h-14 sm:h-16 pl-12 pr-32 rounded-2xl border-2 border-gray-200 focus:border-vibrant-teal focus:ring-4 focus:ring-vibrant-teal/20 focus:outline-none text-base sm:text-lg transition-all duration-200 bg-white shadow-sm"
        />

        {value && (
          <button
            onClick={clearSearch}
            className="absolute right-28 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
            aria-label="Clear search"
          >
            <FiX className="w-5 h-5" />
          </button>
        )}

        <button
          className="absolute right-20 top-1/2 -translate-y-1/2 text-gray-400 hover:text-vibrant-teal text-xl transition-colors p-2"
          aria-label="Filter by category"
        >
          <FiFilter className="w-5 h-5" />
        </button>

        <Button
          variant="accent"
          size="sm"
          className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-3 rounded-xl font-semibold"
          onClick={handleSearch}
        >
          Search
        </Button>
      </div>

      {/* Autocomplete dropdown */}
      {showDropdown && filtered.length > 0 && (
        <div 
          ref={dropdownRef}
          className="absolute left-0 right-0 mt-3 bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 z-20 max-h-64 overflow-y-auto"
        >
          {filtered.map((s, index) => (
            <div
              key={s}
              className="px-6 py-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors group"
              onClick={() => handleSuggestionClick(s)}
            >
              <div className="flex items-center gap-3">
                <FiSearch className="w-4 h-4 text-gray-400 group-hover:text-vibrant-teal transition-colors" />
                <span className="text-gray-700 group-hover:text-gray-900 font-medium">
                  {s}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

SearchBar.propTypes = {
  onSearch: PropTypes.func,
  placeholder: PropTypes.string,
  className: PropTypes.string,
};

export default SearchBar;
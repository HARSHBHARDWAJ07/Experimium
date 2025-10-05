import React, { useState } from "react";
import PropTypes from "prop-types";
import { FiChevronDown, FiChevronUp, FiX } from "react-icons/fi";
import Button from "../../../shared/ui/Button";
import Badge from "../../../shared/ui/Badge";

function FilterSection({ title, children, defaultOpen = true }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-200 last:border-b-0 pb-6 last:pb-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-left"
      >
        <h4 className="font-semibold text-gray-900 text-lg">{title}</h4>
        {isOpen ? (
          <FiChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <FiChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </button>
      {isOpen && <div className="mt-4">{children}</div>}
    </div>
  );
}

function FilterPanel({ filters, onFilterChange, onClearAll }) {
  const [specialtySearch, setSpecialtySearch] = useState("");
  const [showMoreSpecialties, setShowMoreSpecialties] = useState(false);

  const specialties = [
    { name: "Marketing", count: 23 },
    { name: "Product", count: 18 },
    { name: "Sales", count: 12 },
    { name: "Leadership", count: 8 },
    { name: "Finance", count: 6 },
    { name: "Operations", count: 5 },
    { name: "Technology", count: 4 },
  ];

  const visibleSpecialties = showMoreSpecialties 
    ? specialties 
    : specialties.slice(0, 4);

  const activeFilters = Object.entries(filters).filter(([_, val]) => val);

  return (
    <aside className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 sticky top-6">
      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Active Filters</h3>
            <Button 
              variant="secondary" 
              size="sm" 
              className="text-red-600 hover:text-red-700"
              onClick={onClearAll}
            >
              Clear all
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {activeFilters.map(([key, val]) => (
              <span 
                key={key} 
                className="inline-flex items-center gap-2 bg-vibrant-teal text-white px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer hover:bg-vibrant-teal/90 transition-colors group"
                onClick={() => onFilterChange(key, null)}
              >
                {key}: {val}
                <FiX className="w-3 h-3 group-hover:scale-110 transition-transform" />
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-6">
        {/* Specialty Filter */}
        <FilterSection title="Expertise Area">
          <input 
            type="text" 
            placeholder="Search specialties..." 
            value={specialtySearch}
            onChange={(e) => setSpecialtySearch(e.target.value)}
            className="w-full mb-3 px-3 py-2 border border-gray-300 rounded-lg focus:border-vibrant-teal focus:ring-2 focus:ring-vibrant-teal/20 focus:outline-none transition-all"
          />
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {visibleSpecialties.map((specialty) => (
              <label key={specialty.name} className="flex items-center justify-between group cursor-pointer p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 text-vibrant-teal border-gray-300 rounded focus:ring-vibrant-teal/20" 
                  />
                  <span className="text-gray-700 group-hover:text-gray-900">{specialty.name}</span>
                </div>
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {specialty.count}
                </span>
              </label>
            ))}
          </div>
          {specialties.length > 4 && (
            <button
              onClick={() => setShowMoreSpecialties(!showMoreSpecialties)}
              className="w-full mt-3 text-center text-vibrant-teal hover:text-vibrant-teal/80 font-medium text-sm transition-colors"
            >
              {showMoreSpecialties ? "Show less" : `+${specialties.length - 4} more`}
            </button>
          )}
        </FilterSection>

        {/* Price Range Filter */}
        <FilterSection title="Budget Range">
          <div className="space-y-4">
            <div className="flex gap-3 mb-2">
              <div className="flex-1">
                <label className="block text-sm text-gray-600 mb-1">Min $</label>
                <input 
                  type="number" 
                  placeholder="0" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-vibrant-teal focus:ring-2 focus:ring-vibrant-teal/20 focus:outline-none transition-all"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm text-gray-600 mb-1">Max $</label>
                <input 
                  type="number" 
                  placeholder="500" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-vibrant-teal focus:ring-2 focus:ring-vibrant-teal/20 focus:outline-none transition-all"
                />
              </div>
            </div>
            
            <div className="flex gap-2">
              {["$0-100", "$100-200", "$200+"].map((range) => (
                <button
                  key={range}
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:border-vibrant-teal hover:text-vibrant-teal transition-colors"
                >
                  {range}
                </button>
              ))}
            </div>
            
            <div className="pt-2">
              <input 
                type="range" 
                min={0} 
                max={500} 
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-vibrant-teal"
              />
            </div>
          </div>
        </FilterSection>

        {/* Availability Filter */}
        <FilterSection title="Availability">
          <div className="space-y-3">
            <input 
              type="date" 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-vibrant-teal focus:ring-2 focus:ring-vibrant-teal/20 focus:outline-none transition-all"
            />
            <div className="flex gap-3">
              {["Morning", "Afternoon", "Evening"].map((time) => (
                <label key={time} className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 text-vibrant-teal border-gray-300 rounded focus:ring-vibrant-teal/20" 
                  />
                  <span className="text-sm text-gray-700">{time}</span>
                </label>
              ))}
            </div>
            <button className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg hover:border-vibrant-teal hover:text-vibrant-teal transition-colors">
              Next 7 days
            </button>
          </div>
        </FilterSection>

        {/* Reliability Score Filter */}
        <FilterSection title="Trust Score">
          <div className="space-y-4">
            <div className="text-center">
              <Badge score={90} className="text-lg" />
            </div>
            <input 
              type="range" 
              min={70} 
              max={100} 
              defaultValue={85}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-vibrant-teal"
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>70+</span>
              <span>85+</span>
              <span>100</span>
            </div>
          </div>
        </FilterSection>

        {/* Experience Level Filter */}
        <FilterSection title="Experience Level">
          <div className="space-y-2">
            {[
              { value: "all", label: "All" },
              { value: "entry", label: "Entry (1-3 yrs)" },
              { value: "mid", label: "Mid (4-7 yrs)" },
              { value: "senior", label: "Senior (8+ yrs)" }
            ].map(({ value, label }) => (
              <label key={value} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <input 
                  type="radio" 
                  name="exp" 
                  value={value}
                  className="w-4 h-4 text-vibrant-teal border-gray-300 focus:ring-vibrant-teal/20"
                />
                <span className="text-gray-700">{label}</span>
              </label>
            ))}
          </div>
        </FilterSection>
      </div>
    </aside>
  );
}

FilterPanel.propTypes = {
  filters: PropTypes.object.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  onClearAll: PropTypes.func.isRequired,
};

export default FilterPanel;
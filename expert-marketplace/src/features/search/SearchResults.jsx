import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import FilterPanel from "./components/FilterPanel";
import ExpertCard from "./components/ExpertCard";
import Skeleton from "../../shared/ui/Skeleton";
import Button from "../../shared/ui/Button";
import mockExperts from "../../data/mockExperts";
import { FiGrid, FiList, FiChevronRight, FiFilter } from "react-icons/fi";

function SearchResults() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState("relevance");
  const [view, setView] = useState("grid");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    setLoading(true);
    let filtered = mockExperts.filter((e) =>
      !query || e.name.toLowerCase().includes(query.toLowerCase())
    );
    
    setTimeout(() => {
      setResults(filtered);
      setLoading(false);
    }, 500);
  }, [query, filters, sort]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span className="hover:text-vibrant-teal cursor-pointer transition-colors">Home</span>
            <FiChevronRight className="w-4 h-4" />
            <span className="hover:text-vibrant-teal cursor-pointer transition-colors">Search</span>
            {query && (
              <>
                <FiChevronRight className="w-4 h-4" />
                <span className="text-vibrant-teal font-medium truncate max-w-[200px]">
                  {query}
                </span>
              </>
            )}
          </div>
        </nav>

        {/* Header Section */}
        <header className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 leading-tight">
                Experts Ready to Solve Your Challenge
              </h1>
              <p className="text-gray-600 text-base sm:text-lg max-w-3xl leading-relaxed">
                All results are ranked by relevance to your specific need, backed by verified credentials and real success stories.
              </p>
            </div>
            
            {/* Results Count & Controls */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <span className="text-sm text-gray-500 bg-white px-3 py-2 rounded-lg border">
                Found {results.length} experts
              </span>
              <div className="flex items-center gap-3">
                {/* Mobile Filter Toggle */}
                <button 
                  onClick={() => setShowMobileFilters(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:border-vibrant-teal transition-colors"
                >
                  <FiFilter className="w-4 h-4" />
                  <span>Filters</span>
                </button>

                {/* Sort Dropdown */}
                <select 
                  value={sort} 
                  onChange={(e) => setSort(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:border-vibrant-teal focus:ring-2 focus:ring-vibrant-teal/20 focus:outline-none transition-all"
                >
                  <option value="relevance">Relevance</option>
                  <option value="price-low">Price (Low-High)</option>
                  <option value="price-high">Price (High-Low)</option>
                  <option value="rating">Rating</option>
                  <option value="response">Response Time</option>
                </select>

                {/* View Toggle */}
                <div className="flex bg-white border border-gray-300 rounded-lg p-1">
                  <button 
                    onClick={() => setView("grid")}
                    className={`p-2 rounded-md transition-all ${
                      view === "grid" 
                        ? "bg-vibrant-teal text-white" 
                        : "text-gray-500 hover:text-vibrant-teal"
                    }`}
                  >
                    <FiGrid className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setView("list")}
                    className={`p-2 rounded-md transition-all ${
                      view === "list" 
                        ? "bg-vibrant-teal text-white" 
                        : "text-gray-500 hover:text-vibrant-teal"
                    }`}
                  >
                    <FiList className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <SearchBar onSearch={setQuery} />
        </header>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filter Panel - Desktop */}
          <div className="hidden lg:block lg:w-1/4">
            <div className="sticky top-6">
              <FilterPanel
                filters={filters}
                onFilterChange={(key, val) => setFilters((f) => ({ ...f, [key]: val }))}
                onClearAll={() => setFilters({})}
              />
            </div>
          </div>

          {/* Filter Panel - Mobile Overlay */}
          {showMobileFilters && (
            <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50">
              <div className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-white overflow-y-auto">
                <div className="p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold">Filters</h2>
                    <button 
                      onClick={() => setShowMobileFilters(false)}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                  <FilterPanel
                    filters={filters}
                    onFilterChange={(key, val) => setFilters((f) => ({ ...f, [key]: val }))}
                    onClearAll={() => setFilters({})}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Results Grid */}
          <div className={`lg:w-3/4 ${
            view === "grid" 
              ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6" 
              : "flex flex-col gap-6"
          }`}>
            {loading ? (
              <div className="col-span-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                <Skeleton variant="rectangle" count={6} height={280} />
              </div>
            ) : results.length === 0 ? (
              <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                  <span className="text-3xl">😕</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No experts found
                </h3>
                <p className="text-gray-600 mb-6 max-w-md">
                  Try adjusting your search criteria or filters to find more results.
                </p>
                <Button 
                  variant="accent" 
                  size="md"
                  onClick={() => {
                    setFilters({});
                    setQuery("");
                  }}
                >
                  Clear all filters
                </Button>
              </div>
            ) : (
              results.map((expert) => (
                <ExpertCard 
                  key={expert.id} 
                  expert={expert} 
                  layout={view}
                />
              ))
            )}
          </div>
        </div>

        {/* Pagination */}
        {results.length > 0 && (
          <div className="flex justify-center mt-12">
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((p) => (
                <button 
                  key={p}
                  className="w-10 h-10 rounded-lg bg-white border border-gray-300 hover:border-vibrant-teal hover:bg-vibrant-teal hover:text-white flex items-center justify-center transition-all duration-200 font-medium"
                >
                  {p}
                </button>
              ))}
              <span className="mx-2 text-gray-500">...</span>
              <button className="px-4 py-2 rounded-lg bg-white border border-gray-300 hover:border-vibrant-teal hover:bg-vibrant-teal hover:text-white transition-all duration-200 font-medium">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchResults;
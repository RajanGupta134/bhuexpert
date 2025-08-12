


import React, { useContext, useState } from "react";
import { PropertyContext } from "../contexts/PropertyContext";

const propertyTypes = ["Apartment", "Villa", "Independent", "Plot"];
const sortOptions = [
  { value: "", label: "Sort by" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "date_asc", label: "Date Listed: Oldest" },
  { value: "date_desc", label: "Date Listed: Newest" },
];

export default function SearchForm() {
  const { filters, setFilters, setCurrentPage } = useContext(PropertyContext);

  const [localFilters, setLocalFilters] = useState(filters);

  const handleChange = (e) => {
    // Update local state only
    setLocalFilters({ ...localFilters, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // On submit update the global filters and reset page
    setFilters(localFilters);
    setCurrentPage(1);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-4 justify-center mb-8">
      <input
        type="text"
        name="city"
        placeholder="City"
        value={localFilters.city || ""}
        onChange={handleChange}
        className="px-4 py-2 rounded border border-gray-300 w-48 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        type="number"
        name="minPrice"
        placeholder="Min Price"
        min="0"
        value={localFilters.minPrice || ""}
        onChange={handleChange}
        className="px-4 py-2 rounded border border-gray-300 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        type="number"
        name="maxPrice"
        placeholder="Max Price"
        min="0"
        value={localFilters.maxPrice || ""}
        onChange={handleChange}
        className="px-4 py-2 rounded border border-gray-300 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        name="propertyType"
        value={localFilters.propertyType || ""}
        onChange={handleChange}
        className="px-4 py-2 rounded border border-gray-300 w-48 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Types</option>
        {propertyTypes.map((pt) => (
          <option key={pt} value={pt}>
            {pt}
          </option>
        ))}
      </select>

      <input
        type="number"
        name="minBedrooms"
        placeholder="Min Bedrooms"
        min="0"
        value={localFilters.minBedrooms || ""}
        onChange={handleChange}
        className="px-4 py-2 rounded border border-gray-300 w-40 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Sorting dropdown */}
      <select
        name="sortBy"
        value={localFilters.sortBy || ""}
        onChange={handleChange}
        className="px-4 py-2 rounded border border-gray-300 w-48 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition cursor-pointer"
      >
        Search
      </button>
    </form>
  );
}

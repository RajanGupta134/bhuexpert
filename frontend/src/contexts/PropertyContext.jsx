import React, { createContext, useState } from "react";

export const PropertyContext = createContext();

export function PropertyProvider({ children }) {
  const [filters, setFilters] = useState({});
  const [properties, setProperties] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [amenities, setAmenities] = useState(null);
  const [amenitiesLoading, setAmenitiesLoading] = useState(false);

  return (
    <PropertyContext.Provider
      value={{
        filters, setFilters,
        properties, setProperties,
        currentPage, setCurrentPage,
        totalPages, setTotalPages,
        loading, setLoading,
        error, setError,
        selectedProperty, setSelectedProperty,
        amenities, setAmenities,
        amenitiesLoading, setAmenitiesLoading,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
}


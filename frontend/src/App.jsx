import React, { useState, useEffect } from "react";
import SearchForm from "./components/SearchForm";
import PropertyGrid from "./components/PropertyGrid";
import Pagination from "./components/Pagination";
import AmenityList from "./components/AmenityList";
// import PropertyMap from './components/PropertyMap'; // Optional: Enable if you use a Map

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

export default function App() {
  const [filters, setFilters] = useState({});
  const [properties, setProperties] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [selectedProperty, setSelectedProperty] = useState(null);
  const [amenities, setAmenities] = useState(null);
  const [amenitiesLoading, setAmenitiesLoading] = useState(false);

  // Fetch properties
  useEffect(() => {
    async function fetchProperties() {
      setLoading(true);
      setError("");
      setAmenities(null);
      setSelectedProperty(null);
      try {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, val]) => { if (val) params.append(key, val); });
        params.append("page", currentPage);
        params.append("limit", 10);
        const res = await fetch(`${BACKEND_URL}/api/properties/search?${params.toString()}`);
        if (!res.ok) throw new Error(`Error ${res.status}`);
        const data = await res.json();
        setProperties(data.data);
        setTotalPages(data.totalPages);
      } catch (e) {
        setError(e.message || "Failed to load properties");
      } finally {
        setLoading(false);
      }
    }
    fetchProperties();
  }, [filters, currentPage]);

  // Fetch amenities for selected property
  const fetchAmenities = async (propertyId) => {
    setAmenitiesLoading(true);
    setSelectedProperty(properties.find((x) => x._id === propertyId));
    try {
      const types = ["school", "hospital", "restaurant", "shopping_mall", "park"].join(",");
      const res = await fetch(
        `${BACKEND_URL}/api/properties/${propertyId}/nearby-amenities?types=${types}&radius=5000&limit=10`
      );
      if (!res.ok) throw new Error(`Error ${res.status}`);
      const data = await res.json();
      setAmenities(data.amenities);
    } catch {
      setAmenities(null);
      alert("Failed to fetch amenities");
    }
    setAmenitiesLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">BhuExpert Property Search</h1>
      <SearchForm onSearch={(f) => { setFilters(f); setCurrentPage(1); }} />
      {/* <PropertyMap properties={properties} selectedProperty={selectedProperty} nearbyAmenities={amenities} onPropertySelect={id => setSelectedProperty(properties.find(x => x._id === id))} /> */}
      {loading ? (
        <p className="text-center my-4 text-gray-600">Loading properties...</p>
      ) : error ? (
        <p className="text-center my-4 text-red-500">{error}</p>
      ) : (
        <>
          <PropertyGrid
            properties={properties}
            onShowAmenities={fetchAmenities}
            onPropertySelect={id => setSelectedProperty(properties.find(x => x._id === id))}
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      {selectedProperty && (
        <div className="mt-10">
          <h2 className="text-2xl font-semibold mb-4">Nearby Amenities</h2>
          {amenitiesLoading
            ? <p>Loading...</p>
            : amenities && <AmenityList amenities={amenities} />}
        </div>
      )}
    </div>
  );
}

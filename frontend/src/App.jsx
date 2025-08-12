
import React, { useEffect, useContext, useState, useRef } from "react";
import SearchForm from "./components/SearchForm";
import PropertyGrid from "./components/PropertyGrid";
import Pagination from "./components/Pagination";
import AmenityList from "./components/AmenityList";
import PlaceDetails from "./components/PlaceDetails";
import { PropertyContext } from "./contexts/PropertyContext";
import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

export default function App() {
  const {
    filters,
    setFilters,
    properties,
    setProperties,
    currentPage,
    setCurrentPage,
    totalPages,
    setTotalPages,
    loading,
    setLoading,
    error,
    setError,
    selectedProperty,
    setSelectedProperty,
    amenities,
    setAmenities,
    amenitiesLoading,
    setAmenitiesLoading,
  } = useContext(PropertyContext);

  const [selectedPlaceId, setSelectedPlaceId] = useState(null);
  const [placeDetails, setPlaceDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState(null);

  const amenitiesRef = useRef(null);

  // Fetch properties on filters or page change


  useEffect(() => {
    async function fetchProperties() {
      setLoading(true);
      setError("");
      setAmenities(null);
      setSelectedProperty(null);

      try {

        const params = { ...filters, page: currentPage, limit: 10 };


        const res = await axios.get(`${BACKEND_URL}/api/properties/search`, { params });


        setProperties(res.data?.data || []);
        setTotalPages(res.data?.totalPages || 1);

      } catch (e) {
        setError(e.response?.data?.error || e.message || "Failed to load properties");
      } finally {
        setLoading(false);
      }
    }

    fetchProperties();
  }, [filters, currentPage, setProperties, setTotalPages, setLoading, setError, setAmenities, setSelectedProperty]);



  // Fetch amenities for a property and scroll to them
  const fetchAmenities = async (propertyId) => {
    setAmenitiesLoading(true);
    setSelectedProperty(properties.find((x) => x._id === propertyId));
    setSelectedPlaceId(null);
    setPlaceDetails(null);

    try {
      const types = ["school", "hospital", "restaurant", "shopping_mall", "park"].join(",");

      // Axios will handle query params automatically
      const res = await axios.get(`${BACKEND_URL}/api/properties/${propertyId}/nearby-amenities`, {
        params: { types, radius: 2000, limit: 4 },
      });

      setAmenities(res.data.amenities);

      // Scroll to amenities list after rendering
      setTimeout(() => {
        amenitiesRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } catch (e) {
      console.error(e);
      setAmenities(null);
      alert(e.response?.data?.error || "Failed to fetch amenities");
    } finally {
      setAmenitiesLoading(false);
    }
  };

  // When user selects a place, fetch place details
  useEffect(() => {
    if (!selectedPlaceId) return;

    async function fetchPlaceDetails() {
      setDetailsLoading(true);
      setDetailsError(null);
      setPlaceDetails(null);

      try {
        const res = await axios.get(
          `${BACKEND_URL}/api/properties/places/${selectedPlaceId}/details`
        );

        setPlaceDetails(res.data.details);
      } catch (e) {
        console.error(e);
        setDetailsError(e.response?.data?.error || e.message);
      } finally {
        setDetailsLoading(false);
      }
    }

    fetchPlaceDetails();
  }, [selectedPlaceId]);



  const closePlaceDetails = () => {
    setSelectedPlaceId(null);
    setPlaceDetails(null);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">BhuExpert Property Search</h1>

      <SearchForm onSearch={(f) => { setFilters(f); setCurrentPage(1); }} />

      {loading ? (
        <p className="text-center my-4 text-gray-600">Loading properties...</p>
      ) : error ? (
        <p className="text-center my-4 text-red-500">{error}</p>
      ) : (
        <>
          <PropertyGrid
            properties={properties}
            onShowAmenities={fetchAmenities}
            onPropertySelect={(id) => setSelectedProperty(properties.find(x => x._id === id))}
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      {selectedProperty && (
        <div ref={amenitiesRef} className="mt-10">
          <h2 className="text-2xl font-semibold mb-4">Nearby Amenities</h2>
          {amenitiesLoading ? (
            <p>Loading amenities...</p>
          ) : amenities ? (
            <AmenityList amenities={amenities} onSelectPlace={setSelectedPlaceId} />
          ) : (
            <p>No amenities available.</p>
          )}
        </div>
      )}

      {selectedPlaceId && (
        <>
          {detailsLoading && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
              <p className="text-white text-lg">Loading place details...</p>
            </div>
          )}

          {detailsError && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
              <p className="text-red-500 text-lg">{detailsError}</p>
              <button onClick={closePlaceDetails} className="ml-4 px-3 py-1 bg-red-600 text-white rounded">
                Close
              </button>
            </div>
          )}

          {placeDetails && (
            <PlaceDetails details={placeDetails} onClose={closePlaceDetails} />
          )}
        </>
      )}
    </div>
  );
}

import React from "react";
import PropertyCard from "./PropertyCard";

export default function PropertyGrid({ properties, onShowAmenities, onPropertySelect }) {
  if (!properties || properties.length === 0) {
    return <p className="text-center text-gray-600">No properties found.</p>;
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {properties.map((property) => (
        <PropertyCard
          key={property._id}
          property={property}
          onShowAmenities={onShowAmenities}
          onClick={onPropertySelect}
        />
      ))}
    </div>
  );
}

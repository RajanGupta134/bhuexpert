import React, { useContext } from "react";
import { PropertyContext } from "../contexts/PropertyContext";

export default function PropertyCard({ property, onShowAmenities }) {
  const { setSelectedProperty } = useContext(PropertyContext);

  return (
    <div
      className="flex flex-col bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform transition-transform hover:scale-[1.03] hover:shadow-2xl"
      onClick={() => setSelectedProperty(property)}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => {
        if (e.key === "Enter") setSelectedProperty(property);
      }}
    >
      {/* Image area */}
      <div className="relative w-full h-56 md:h-48 lg:h-56 overflow-hidden">
        <img
          src={property.images?.[0] || "/placeholder.jpg"}
          alt={property.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Content block */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold text-gray-900 mb-1 truncate" title={property.title}>
          {property.title}
        </h3>

        <p className="text-sm text-gray-600 mb-2">
          {property.location?.city}, {property.location?.state}
        </p>

        <p className="text-lg font-bold text-indigo-700 mb-3">
          ₹{property.price?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
        </p>

        <p className="text-gray-700 text-sm mb-6">
          <span className="mr-3 font-semibold">{property.bedrooms} BHK</span> |{" "}
          <span className="ml-3 font-semibold">{property.area} sqft</span>
        </p>

        {/* Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (onShowAmenities) onShowAmenities(property._id);
          }}
          className="mt-auto inline-block px-5 py-3 text-center rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-semibold shadow-md hover:from-indigo-700 hover:to-indigo-600 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition"
          aria-label={`Show nearby amenities for ${property.title}`}
        >
          Show Nearby Amenities
        </button>
      </div>
    </div>
  );
}

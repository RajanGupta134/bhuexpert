import React from "react";

export default function PropertyCard({ property, onShowAmenities, onClick }) {
  return (
    <div className="bg-white shadow rounded p-4 flex flex-col hover:border-blue-600 border transition cursor-pointer" tabIndex={0} onClick={() => onClick(property._id)}>
      <img
        src={property.images?.[0] || "/placeholder.jpg"}
        alt={property.title}
        className="w-full h-48 object-cover rounded mb-4"
      />
      <h3 className="font-semibold text-xl mb-1">{property.title}</h3>
      <p className="text-gray-600 mb-1">{property.location.city}, {property.location.state}</p>
      <p className="font-semibold text-lg mb-1">₹{property.price.toLocaleString()}</p>
      <p className="mb-3 text-gray-700">{property.bedrooms} BHK | {property.area} sqft</p>
      <button
        onClick={e => { e.stopPropagation(); onShowAmenities(property._id); }}
        className="mt-auto px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
      >
        Show Nearby Amenities
      </button>
    </div>
  )
}

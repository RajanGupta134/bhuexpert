import React from "react";

export default function AmenityList({ amenities }) {
  if (!amenities || Object.keys(amenities).length === 0)
    return <p className="text-gray-600">No amenities data available.</p>;
  return (
    <div className="space-y-6">
      {Object.entries(amenities).map(([type, places]) => (
        <div key={type} className="bg-white shadow rounded p-4">
          <h4 className="text-xl font-semibold mb-2 capitalize">{type}</h4>
          <ul className="list-disc pl-5 space-y-1 text-gray-700">
            {places.sort((a, b) => a.distance.localeCompare(b.distance)).map((place) => (
              <li key={place.placeId}>
                <span className="font-semibold">{place.name}</span> — {place.address}
                <br />
                <small>Distance: {place.distance} | Duration: {place.duration}</small>
                {place.rating && (
                  <span className="ml-2 text-sm text-yellow-600">⭐{place.rating} ({place.userRatingsTotal} ratings)</span>
                )}
                <a
                  className="ml-2 text-blue-600 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://www.google.com/maps/search/?api=1&query=Google&query_place_id=${place.placeId}`}
                >Directions</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

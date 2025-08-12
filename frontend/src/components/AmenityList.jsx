import React from 'react';

export default function AmenityList({ amenities, onSelectPlace }) {
  if (!amenities) return null;

  const categoriesToShow = ["school", "hospital", "restaurant", "shopping_mall", "park"];

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 py-6 px-2 sm:px-0">
      {categoriesToShow.flatMap((category) => {
        const places = amenities[category] || [];
        if (places.length === 0) {
          // Optionally include a placeholder card for empty category or skip
          return [];
        }
        return places.map((place) => {
          const {
            place_id,
            name,
            vicinity,
            rating,
            user_ratings_total,
            opening_hours,
            icon,
            photos,
          } = place;

          const photoUrl = photos?.length
            ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${photos[0].photo_reference}&key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}`
            : null;

          return (
            <article
              key={place_id}
              className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden flex flex-col cursor-pointer group transition-transform hover:scale-[1.03] hover:shadow-2xl"
              tabIndex={0}
              role="button"
              onClick={() => onSelectPlace(place_id)}
              onKeyDown={e => e.key === 'Enter' && onSelectPlace(place_id)}
              title={`View details about ${name}`}
            >
              <div className="relative w-full h-48 sm:h-44 overflow-hidden">
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt={`${name} photo`}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-indigo-100 to-purple-200">
                    <img src={icon} alt={`${name} icon`} className="w-16 h-16" />
                  </div>
                )}
                <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md capitalize">
                  {category}
                </span>
              </div>

              <div className="flex-grow p-4 flex flex-col justify-between">
                <div>
                  <h4
                    className="text-lg font-extrabold text-gray-900 mb-1 truncate"
                    title={name}
                  >
                    {name}
                  </h4>
                  <p className="text-gray-600 mb-2 line-clamp-2">{vicinity}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    {rating != null && (
                      <span className="inline-flex items-center bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-1 rounded-full shadow-sm">
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M12 17.3l6.18 3.73-1.64-7.03L21 9.24l-7.19-.62L12 2 10.19 8.62 3 9.24l5.46 4.76-1.63 7.03z" />
                        </svg>
                        {rating}
                        {user_ratings_total ? (
                          <span className="ml-1 text-gray-500">({user_ratings_total})</span>
                        ) : null}
                      </span>
                    )}
                  </div>
                  {opening_hours && (
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full shadow-sm whitespace-nowrap ${
                        opening_hours.open_now
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {opening_hours.open_now ? "Open Now" : "Closed"}
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        });
      })}
    </div>
  );
}

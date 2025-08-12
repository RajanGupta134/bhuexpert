import React from "react";

export default function PlaceDetails({ details, onClose }) {
  if (!details) return null;

  const {
    name,
    formatted_address,
    formatted_phone_number,
    international_phone_number,
    website,
    opening_hours,
    business_status,
    icon,
    photos,
    url,
    wheelchair_accessible_entrance,
  } = details;

  const photoUrl =
    photos?.length > 0
      ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=1000&photoreference=${photos[0].photo_reference}&key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}`
      : null;

  return (
    <div
      className="fixed inset-0 w-screen h-screen z-50 flex justify-center items-center bg-black/70 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="place-details-title"
    >
      <div
        className="relative w-full h-full m-0 flex justify-center items-center"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-8 z-10 text-gray-600 hover:text-gray-900 bg-white/70 rounded-full p-2 shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          aria-label="Close place details"
          type="button"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Details Card */}
        <div
          className="w-[96vw] h-[95vh] max-w-5xl bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden border border-indigo-100"
        >
          {/* Image */}
          <div className="flex-shrink-0 w-full md:w-1/2 h-64 md:h-full relative bg-gradient-to-br from-indigo-100 to-purple-200">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={`${name} photo`}
                className="w-full h-full object-cover object-center transition-transform duration-500"
                loading="lazy"
              />
            ) : (
              icon && (
                <div className="flex w-full h-full items-center justify-center">
                  <img src={icon} alt={`${name} icon`} className="w-28 h-28" />
                </div>
              )
            )}
            {business_status && (
              <span
                className={`absolute top-5 left-6 px-4 py-1 rounded-full font-semibold text-sm shadow-lg ${
                  business_status === "OPERATIONAL"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {business_status}
              </span>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col px-6 py-8 overflow-y-auto max-h-full">
            <h2
              id="place-details-title"
              className="text-4xl font-extrabold tracking-tight mb-2 text-indigo-800"
              title={name}
            >
              {name}
            </h2>

            {/* Main Details */}
            <div className="space-y-4 text-sm md:text-base leading-relaxed max-w-full break-words mb-4">
              <div>
                <h3 className="font-semibold text-lg mb-1 text-indigo-600">
                  Address
                </h3>
                <address className="not-italic">{formatted_address}</address>
              </div>
              {(formatted_phone_number || international_phone_number) && (
                <div>
                  {formatted_phone_number && (
                    <p>
                      <strong>Phone:</strong> {formatted_phone_number}
                    </p>
                  )}
                  {international_phone_number && (
                    <p>
                      <strong>International Phone:</strong> {international_phone_number}
                    </p>
                  )}
                </div>
              )}
              {website && (
                <div>
                  <h3 className="font-semibold text-lg mb-1 text-indigo-600">
                    Website
                  </h3>
                  <a
                    href={website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:underline break-all block"
                  >
                    {website}
                  </a>
                </div>
              )}
              {url && (
                <div>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition whitespace-nowrap"
                  >
                    View on Google Maps
                  </a>
                </div>
              )}
              {opening_hours && (
                <div>
                  <h3 className="font-semibold text-lg mb-1 text-indigo-600">
                    Opening Hours
                  </h3>
                  <ul className="list-disc list-inside space-y-0.5 text-gray-700 max-w-full break-all">
                    {opening_hours.weekday_text.map((line, index) => (
                      <li key={index}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}
              {typeof wheelchair_accessible_entrance === "boolean" && (
                <p className="mt-3 font-semibold">
                  Wheelchair Accessible Entrance:{" "}
                  <span
                    className={`font-bold ${
                      wheelchair_accessible_entrance
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {wheelchair_accessible_entrance ? "Yes" : "No"}
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

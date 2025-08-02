import React, { useEffect, useRef } from "react";
import useGoogleMaps from "../hooks/useGoogleMaps";

// For clustering, install: npm install @googlemaps/markerclusterer
// and uncomment relevant parts below

// import { MarkerClusterer } from "@googlemaps/markerclusterer"; 

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API; // Use your key!

export default function PropertyMap({
  properties,
  selectedProperty,
  nearbyAmenities,
  onPropertySelect,
  amenityTypesToShow = ['school','hospital','restaurant','shopping_mall','park'],
}) {
  const mapRef = useRef(null);
  const mapObj = useRef(null);
  const mapsLoaded = useGoogleMaps(GOOGLE_MAPS_API_KEY);

  // Reset on new render
  useEffect(() => {
    if (!mapsLoaded || !properties.length) return;
    // Clear old map
    if (mapObj.current) mapObj.current = null;

    // Map Center
    const center = selectedProperty?.coordinates || properties[0].coordinates || { lat: 20, lng: 78 };

    // Create Map
    mapObj.current = new window.google.maps.Map(mapRef.current, {
      center,
      zoom: 11,
    });

    // Store markers for cleanup
    let propertyMarkers = [];
    let amenityMarkers = [];
    let radiusCircle = null;

    // Add property markers
    properties.forEach((property) => {
      const marker = new window.google.maps.Marker({
        position: property.coordinates,
        map: mapObj.current,
        title: property.title,
        icon: property._id === selectedProperty?._id
          ? "http://maps.google.com/mapfiles/ms/icons/red-dot.png"
          : "http://maps.google.com/mapfiles/ms/icons/blue-dot.png",
        zIndex: property._id === selectedProperty?._id ? 2 : 1,
      });
      marker.addListener("click", () => onPropertySelect(property._id));
      propertyMarkers.push(marker);
    });

    // Draw amenities as markers (with custom icons/colors by type)
    if (selectedProperty && nearbyAmenities) {
      amenityTypesToShow.forEach(type => {
        if (!nearbyAmenities[type]) return;
        nearbyAmenities[type].forEach(place => {
          const marker = new window.google.maps.Marker({
            position: place.geometry ? place.geometry.location : place.coordinates || { lat: place.lat, lng: place.lng },
            map: mapObj.current,
            title: place.name,
            icon: getAmenityIcon(type),
            zIndex: 3,
          });
          marker.addListener("click", () => {
            // popup (info window) with name/address?
            // optionally highlight or pan
            new window.google.maps.InfoWindow({
              content: `<div><strong>${place.name}</strong><br/>${place.address || place.vicinity}<br/>Distance: ${place.distance}</div>`
            }).open(mapObj.current, marker);
          });
          amenityMarkers.push(marker);
        });
      });
    }

    // Draw circle around selected property
    if (selectedProperty && nearbyAmenities) {
      radiusCircle = new window.google.maps.Circle({
        map: mapObj.current,
        center: selectedProperty.coordinates,
        radius: 5000,
        strokeColor: "#3b82f6",
        fillColor: "#bfdbfe",
        fillOpacity: 0.19,
      });
    }

    // Cluster property markers for performance (optional)
    // if (propertyMarkers.length > 0) {
    //   new MarkerClusterer({ map: mapObj.current, markers: propertyMarkers });
    // }

    // Cleanup function
    return () => {
      propertyMarkers.forEach(m => m.setMap(null));
      amenityMarkers.forEach(m => m.setMap(null));
      if (radiusCircle) radiusCircle.setMap(null);
    };
    // eslint-disable-next-line
  }, [mapsLoaded, properties, selectedProperty, nearbyAmenities, onPropertySelect]);

  return <div ref={mapRef} style={{ height: 400, width: "100%" }} />;
}

// Simple function for coloring amenity markers
function getAmenityIcon(type) {
  switch(type) {
    case "hospital": return "http://maps.google.com/mapfiles/ms/icons/hospitals.png";
    case "school": return "http://maps.google.com/mapfiles/ms/icons/yellow-dot.png";
    case "park": return "http://maps.google.com/mapfiles/ms/icons/green-dot.png";
    case "restaurant": return "http://maps.google.com/mapfiles/ms/icons/orange-dot.png";
    case "shopping_mall": return "http://maps.google.com/mapfiles/ms/icons/purple-dot.png";
    default: return "http://maps.google.com/mapfiles/ms/icons/red-dot.png";
  }
}

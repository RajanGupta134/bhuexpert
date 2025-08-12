



import React, { useRef, useEffect, useContext } from "react";
import useGoogleMaps from "../hooks/useGoogleMaps";
import { PropertyContext } from "../contexts/PropertyContext";

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

export default function PropertyMap() {
  const mapRef = useRef(null);
  const { properties, selectedProperty, setSelectedProperty } = useContext(PropertyContext);
  const loaded = useGoogleMaps(GOOGLE_MAPS_API_KEY);

  useEffect(() => {
    if (!loaded || !properties.length) return;
    const center = selectedProperty?.coordinates || properties[0].coordinates || { lat: 20, lng: 78 };
    const map = new window.google.maps.Map(mapRef.current, { center, zoom: 11 });
    const markers = properties.map((p) => {
      const marker = new window.google.maps.Marker({
        position: p.coordinates,
        map,
        title: p.title,
        icon:
          p._id === selectedProperty?._id
            ? "http://maps.google.com/mapfiles/ms/icons/red-dot.png"
            : "http://maps.google.com/mapfiles/ms/icons/blue-dot.png",
      });
      marker.addListener("click", () => setSelectedProperty(p));
      return marker;
    });
    return () => markers.forEach((m) => m.setMap(null));
  }, [loaded, properties, selectedProperty, setSelectedProperty]);

  return <div ref={mapRef} style={{ height: 400, width: "100%" }} />;
}

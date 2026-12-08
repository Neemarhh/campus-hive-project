import React, { useState } from "react";
import { MapPin, Map } from "lucide-react";

function MapPanel({ properties = [] }) {
  return (
    <section className="map-panel">
      <div className="map-heading">
        <div>
          <h2>Explore Accommodation Locations</h2>
          <p>See where available properties are located.</p>
        </div>

        <Map size={24} />
      </div>

      <div className="map-placeholder">
        <MapPin size={36} />

        <h3>Campus Hive Map</h3>

        <p>
          Property locations will appear here when verified
          addresses and coordinates are available.
        </p>

        <span>{properties.length} properties available</span>
      </div>
    </section>
  );
}

export default MapPanel;

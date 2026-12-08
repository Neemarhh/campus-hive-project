import React, { useMemo, useState } from "react";
import { Map, List } from "lucide-react";
import PropertyCard from "../components/properties/PropertyCard";
import PropertyFilters from "../components/properties/PropertyFilters";
import MapPanel from "../components/properties/MapPanel";

import { properties } from "../data/properties";

function Listings({
  savedProperties = [],
  onToggleSave,
  onSelectProperty,
  initialType = "All"
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState(initialType);
  const [selectedOccupancy, setSelectedOccupancy] = useState("All");
  const [maxBudget, setMaxBudget] = useState("All");
  const [viewMode, setViewMode] = useState("list");

  // Filter properties based on the selected search options
  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const search = searchQuery.toLowerCase().trim();

      const matchesSearch =
        property.title.toLowerCase().includes(search) ||
        property.area.toLowerCase().includes(search) ||
        property.type.toLowerCase().includes(search);

      const matchesType =
        selectedType === "All" ||
        property.type === selectedType;

      const matchesOccupancy =
        selectedOccupancy === "All" ||
        property.occupancy === selectedOccupancy;

      const matchesBudget =
        maxBudget === "All" ||
        property.price <= Number(maxBudget);

      return (
        matchesSearch &&
        matchesType &&
        matchesOccupancy &&
        matchesBudget
      );
    });
  }, [searchQuery, selectedType, selectedOccupancy, maxBudget]);

  return (
    <main className="listings-page" id="listings">

      <section className="listings-heading">
        <span className="section-tag">
          Find your accommodation
        </span>

        <h1>Explore Available Properties</h1>

        <p>
          Search and compare accommodation options around your campus.
        </p>
      </section>

      <PropertyFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        selectedOccupancy={selectedOccupancy}
        setSelectedOccupancy={setSelectedOccupancy}
        maxBudget={maxBudget}
        setMaxBudget={setMaxBudget}
      />

      <div className="listings-toolbar">
        <p>
          <strong>{filteredProperties.length}</strong>{" "}
          properties found
        </p>

        <div className="view-toggle">
          <button
            type="button"
            className={viewMode === "list" ? "active" : ""}
            onClick={() => setViewMode("list")}
          >
            <List size={18} />
            List
          </button>

          <button
            type="button"
            className={viewMode === "map" ? "active" : ""}
            onClick={() => setViewMode("map")}
          >
            <Map size={18} />
            Map
          </button>
        </div>
      </div>

      {viewMode === "list" ? (
        filteredProperties.length > 0 ? (
          <div className="properties-grid">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onSelect={onSelectProperty}
                isSaved={savedProperties.includes(property.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No properties found</h3>
            <p>
              Try changing your search or filters to see more results.
            </p>
          </div>
        )
      ) : (
        <MapPanel properties={filteredProperties} />
      )}

    </main>
  );
}

export default Listings;

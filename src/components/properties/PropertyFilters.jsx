import React, { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { accommodationTypes } from "../../data/properties";

function PropertyFilters({
  searchQuery,
  setSearchQuery,
  selectedType,
  setSelectedType,
  selectedOccupancy,
  setSelectedOccupancy,
  maxBudget,
  setMaxBudget
}) {
  return (
    <section className="property-filters">
      <div className="filter-search">
        <Search size={20} />

        <input
          type="text"
          placeholder="Search by location or property name..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </div>

      <div className="filter-options">
        <label>
          Property type
          <select
            value={selectedType}
            onChange={(event) => setSelectedType(event.target.value)}
          >
            <option value="All">All property types</option>

            {accommodationTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label>
          Occupancy
          <select
            value={selectedOccupancy}
            onChange={(event) => setSelectedOccupancy(event.target.value)}
          >
            <option value="All">Any occupancy</option>
            <option value="1 person">1 person</option>
            <option value="2 people">2 people</option>
            <option value="1–2 people">1–2 people</option>
          </select>
        </label>

        <label>
          Maximum budget
          <select
            value={maxBudget}
            onChange={(event) => setMaxBudget(event.target.value)}
          >
            <option value="All">Any budget</option>
            <option value="100000">₦100,000</option>
            <option value="150000">₦150,000</option>
            <option value="200000">₦200,000</option>
            <option value="300000">₦300,000</option>
            <option value="500000">₦500,000</option>
          </select>
        </label>

        <SlidersHorizontal size={20} className="filter-icon" />
      </div>
    </section>
  );
}

export default PropertyFilters;

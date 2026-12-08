import React, { useState } from "react";
import { MapPin, Users, Heart, CheckCircle } from "lucide-react";
import { formatPrice } from "../../data/properties";

function PropertyCard({ property, onSelect, isSaved, onToggleSave }) {
  return (
    <article className="property-card">
      <div className="property-image">
        <img
          src={property.image}
          alt={property.title}
        />

        <span className="verified-badge">
          <CheckCircle size={14} />
          Verified
        </span>

        <button
          type="button"
          className={`save-button ${isSaved ? "saved" : ""}`}
          onClick={() => onToggleSave(property.id)}
          aria-label={isSaved ? "Remove from saved" : "Save property"}
        >
          <Heart
            size={20}
            fill={isSaved ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="property-info">
        <span className="property-type">{property.type}</span>

        <h3>{property.title}</h3>

        <p className="property-location">
          <MapPin size={15} />
          {property.area}
        </p>

        <p className="property-occupancy">
          <Users size={15} />
          {property.occupancy}
        </p>

        <div className="property-features">
          {property.features.map((feature) => (
            <span key={feature}>{feature}</span>
          ))}
        </div>

        <div className="property-card-footer">
          <div className="property-price">
            <strong>{formatPrice(property.price)}</strong>
            <small>per {property.period}</small>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onSelect(property)}
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;

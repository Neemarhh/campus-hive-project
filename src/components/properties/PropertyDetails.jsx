import React, { useState } from "react";
import { MapPin, Users, X, Phone, MessageCircle } from "lucide-react";
import { formatPrice } from "../../data/properties";

function PropertyDetails({ property, onClose, onRequest }) {
  if (!property) return null;

  return (
    <div className="details-overlay">
      <section
        className="property-details"
        role="dialog"
        aria-modal="true"
        aria-labelledby="property-details-title"
      >
        <button
          type="button"
          className="close-details"
          onClick={onClose}
          aria-label="Close property details"
        >
          <X size={22} />
        </button>

        <div className="details-image">
          <img src={property.image} alt={property.title} />
        </div>

        <div className="details-content">
          <span className="property-type">{property.type}</span>

          <h2 id="property-details-title">{property.title}</h2>

          <p className="property-location">
            <MapPin size={17} />
            {property.area}
          </p>

          <h3 className="details-price">
            {formatPrice(property.price)}
            <small> per {property.period}</small>
          </h3>

          <div className="details-section">
            <h3>About this accommodation</h3>
            <p>{property.description}</p>
          </div>

          <div className="details-section">
            <h3>Occupancy</h3>
            <p>
              <Users size={17} />
              {property.occupancy}
            </p>
          </div>

         
{property.roomTypes && (
  <div className="details-section">
    <h3>Room Types & Availability</h3>

    {property.roomTypes.map((roomType) => (
      <div className="room-type-group" key={roomType.id}>
        <div className="room-type-heading">
          <div>
            <h4>{roomType.name}</h4>
            <p>{roomType.capacity} students per room</p>
          </div>

          <strong className="room-type-price">
            {formatPrice(roomType.pricePerPerson)}
            <small> per person / session</small>
          </strong>
        </div>

        <div className="room-availability-grid">
          {roomType.rooms.map((room) => {
            const remainingSpaces =
              roomType.capacity - room.occupiedSpaces;

            const isAvailable = remainingSpaces > 0;

            return (
              <div className="room-card" key={room.id}>
                <div className="room-card-top">
                  <h5>{room.name}</h5>

                  <span className={isAvailable ? "room-status available" : "room-status occupied"}>
                    {isAvailable ? "Available" : "Fully Occupied"}
                  </span>
                </div>

                <p>
                  {room.occupiedSpaces} of {roomType.capacity} spaces occupied
                </p>

                <div className="room-progress">
                  <div
                    className="room-progress-fill"
                    style={{
                      width: `${(room.occupiedSpaces / roomType.capacity) * 100}%`
                    }}
                  />
                </div>

                <strong className="room-spaces">
                  {remainingSpaces > 0
                    ? `${remainingSpaces} space${remainingSpaces === 1 ? "" : "s"} remaining`
                    : "No spaces remaining"}
                </strong>
              </div>
            );
          })}
        </div>
      </div>
    ))}
  </div>
)}

             

          <div className="details-section">
            <h3>Facilities and features</h3>

            <div className="property-features">
              {property.features.map((feature) => (
                <span key={feature}>{feature}</span>
              ))}
            </div>
          </div>

          <div className="details-map">
            <h3>Location</h3>
            <p>Location map will be displayed here once the property's verified coordinates are available.</p>
          </div>

          <div className="details-actions">
            <button type="button" className="btn btn-outline">
              <Phone size={17} />
              Contact Property Manager
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onRequest(property)}
            >
              <MessageCircle size={17} />
              Request Accommodation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PropertyDetails;

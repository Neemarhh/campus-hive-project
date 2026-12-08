
import React, { useState } from "react";
import { ArrowLeft, Building2, BedDouble } from "lucide-react";

import { accommodationTypes } from "../data/properties";

// Available room arrangements and their maximum occupancy.
const roomOptions = [
  { value: "Single Occupancy", capacity: 1 },
  { value: "Double Occupancy", capacity: 2 },
  { value: "Triple Occupancy", capacity: 3 },
  { value: "Four-Person Occupancy", capacity: 4 }
];

function AddProperty({ onBack, onSubmit }) {
  const [selectedRooms, setSelectedRooms] = useState([]);

  // Add or remove a room arrangement.
  const handleRoomSelection = (roomName) => {
    setSelectedRooms((previousRooms) => {
      const alreadySelected = previousRooms.some(
        (room) => room.name === roomName
      );

      if (alreadySelected) {
        return previousRooms.filter(
          (room) => room.name !== roomName
        );
      }

      return [
        ...previousRooms,
        {
          name: roomName,
          numberOfRooms: "",
          pricePerRoom: ""
        }
      ];
    });
  };

  // Update the details of a selected room arrangement.
  const handleRoomDetailsChange = (roomName, field, value) => {
    setSelectedRooms((previousRooms) =>
      previousRooms.map((room) =>
        room.name === roomName
          ? { ...room, [field]: value }
          : room
      )
    );
  };

  
  // Collect the property information and send it to App.jsx.
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    // Prepare the property details for submission.
    const propertyData = {
      title: formData.get("propertyName"),
      type: formData.get("propertyType"),
      address: formData.get("address"),
      institution: formData.get("institution"),
      description: formData.get("description"),

      // Convert room numbers and prices into numbers.
      roomConfigurations: selectedRooms.map((room) => ({
        ...room,
        numberOfRooms: Number(room.numberOfRooms),
        pricePerRoom: Number(room.pricePerRoom)
      }))
    };

    // Send the completed property information to App.jsx.
    onSubmit(propertyData);
  };

  return (
    <main className="add-property-page">

      {/* Page heading and dashboard navigation. */}
      <div className="add-property-header">
        <button
          type="button"
          className="back-dashboard-btn"
          onClick={onBack}
        >
          <ArrowLeft size={18} />
          <span>Back to Dashboard</span>
        </button>

        <span className="section-tag">Property Manager</span>

        <h1>Add a New Property</h1>

        <p>
          Provide the details of your accommodation so students
          can discover your property.
        </p>
      </div>

      {/* Main form container. */}
      <section className="add-property-container">

        {/* Basic property information. */}
        <div className="property-form-section">
          <div className="property-section-heading">
            <div className="property-section-icon">
              <Building2 size={23} />
            </div>

            <div>
              <h2>Property Information</h2>
              <p>
                Let's start with the basic information about your property.
              </p>
            </div>
          </div>

          <form className="property-form" onSubmit={handleSubmit}>

            <div className="property-form-grid">

              <label className="property-field">
                <span>Property Name</span>
                <input
                  type="text"
                  name="propertyName"
                  placeholder="e.g. Royal Crest Hostel"
                  required
                />
              </label>

              <label className="property-field">
                <span>Property Type</span>
                <select name="propertyType" defaultValue="" required>
                  <option value="" disabled>
                    Select property type
                  </option>

                  {accommodationTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="property-field property-field-full">
                <span>Full Property Address</span>
                <input
                  type="text"
                  name="address"
                  placeholder="Enter the complete property address"
                  required
                />
              </label>

              <label className="property-field property-field-full">
                <span>Nearest Institution / Campus</span>
                <input
                  type="text"
                  name="institution"
                  placeholder="e.g. Kaduna State University"
                  required
                />
              </label>

              <label className="property-field property-field-full">
                <span>Property Description</span>
                <textarea
                  name="description"
                  rows="5"
                  placeholder="Describe the property and what makes it suitable for students..."
                  required
                />
              </label>

            </div>

            {/* Room arrangement selection. */}
            <div className="room-configuration">

              <div className="property-section-heading">
                <div className="property-section-icon">
                  <BedDouble size={23} />
                </div>

                <div>
                  <h2>Room Configuration</h2>
                  <p>
                    Select the room arrangements available in this property.
                  </p>
                </div>
              </div>

              <div className="room-option-list">
                {roomOptions.map((option) => (
                  <label
                    key={option.value}
                    className={`room-option ${
                      selectedRooms.some(
                        (room) => room.name === option.value
                      )
                        ? "room-option-selected"
                        : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedRooms.some(
                        (room) => room.name === option.value
                      )}
                      onChange={() => handleRoomSelection(option.value)}
                    />

                    <span>{option.value}</span>
                  </label>
                ))}
              </div>

              {/* Show room details fields for selected arrangements. */}
              {selectedRooms.map((room) => (
                <div className="room-config-card" key={room.name}>
                  <h3>{room.name}</h3>

                  <div className="property-form-grid">
                    <label className="property-field">
                      <span>Number of Rooms</span>
                      <input
                        type="number"
                        min="1"
                        placeholder="Enter number of rooms"
                        value={room.numberOfRooms}
                        onChange={(event) =>
                          handleRoomDetailsChange(
                            room.name,
                            "numberOfRooms",
                            event.target.value
                          )
                        }
                        required
                      />
                    </label>

                    <label className="property-field">
                      <span>Price Per Room (₦)</span>
                      <input
                        type="number"
                        min="1"
                        placeholder="Enter price per room"
                        value={room.pricePerRoom}
                        onChange={(event) =>
                          handleRoomDetailsChange(
                            room.name,
                            "pricePerRoom",
                            event.target.value
                          )
                        }
                        required
                      />
                    </label>
                  </div>

                  <p className="room-price-hint">
                    Price will be recorded per room per session.
                  </p>
                </div>
              ))}

              {selectedRooms.length === 0 && (
                <p className="room-selection-hint">
                  Select at least one room arrangement to continue.
                </p>
              )}

            </div>

            <div className="property-form-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={onBack}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={selectedRooms.length === 0}
              >
                Save Property Information
              </button>
            </div>

          </form>
        </div>
      </section>
    </main>
  );
}

export default AddProperty;

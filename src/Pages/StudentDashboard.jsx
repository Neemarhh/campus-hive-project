import React, { useState } from "react";
import { Heart, ClipboardList, UserRound } from "lucide-react";
import PropertyCard from "../components/properties/PropertyCard";
import { properties } from "../data/properties";

function StudentDashboard({
  savedProperties = [],
  onToggleSave,
  onSelectProperty
}) {
  const savedListings = properties.filter((property) =>
    savedProperties.includes(property.id)
  );

  return (
    <main className="dashboard-page">
      <section className="dashboard-heading">
        <span className="section-tag">Student Dashboard</span>
        <h1>Welcome to Your Dashboard</h1>
        <p>Manage your saved accommodation and requests.</p>
      </section>

      <section className="dashboard-stats">
        <article className="dashboard-stat-card">
          <Heart size={24} />
          <div>
            <h3>{savedListings.length}</h3>
            <p>Saved Properties</p>
          </div>
        </article>

        <article className="dashboard-stat-card">
          <ClipboardList size={24} />
          <div>
            <h3>0</h3>
            <p>Accommodation Requests</p>
          </div>
        </article>

        <article className="dashboard-stat-card">
          <UserRound size={24} />
          <div>
            <h3>Student</h3>
            <p>Account Type</p>
          </div>
        </article>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <h2>Your Saved Properties</h2>
          <p>Accommodation listings you have saved.</p>
        </div>

        {savedListings.length > 0 ? (
          <div className="properties-grid">
            {savedListings.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onSelect={onSelectProperty}
                isSaved={true}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Heart size={30} />
            <h3>No saved properties yet</h3>
            <p>
              Browse accommodation listings and save the ones
              you would like to consider.
            </p>
          </div>
        )}
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <h2>Your Accommodation Requests</h2>
          <p>Keep track of your accommodation enquiries.</p>
        </div>

        <div className="empty-state">
          <ClipboardList size={30} />
          <h3>No requests yet</h3>
          <p>Your submitted accommodation requests will appear here.</p>
        </div>
      </section>
    </main>
  );
}

export default StudentDashboard;


import React from "react";
import {
  Building2,
  ClipboardList,
  PlusCircle,
  MapPin,
  BedDouble,
  Clock3
} from "lucide-react";

function PMDashboard({ properties = [], onAddProperty }) {
  // Count properties awaiting admin review.
  const pendingCount = properties.filter(
    (property) => property.status === "Pending Review"
  ).length;

  return (
    <main className="dashboard-page">

      {/* Dashboard introduction. */}
      <section className="dashboard-heading">
        <span className="section-tag">
          Property Manager Dashboard
        </span>

        <h1>Welcome to Campus Hive</h1>

        <p>
          Manage your properties, monitor accommodation
          requests and keep your listings updated.
        </p>
      </section>

      {/* Dashboard statistics update automatically. */}
      <section className="dashboard-stats">

        <article className="dashboard-stat-card">
          <Building2 size={24} />
          <div>
            <h3>{properties.length}</h3>
            <p>My Properties</p>
          </div>
        </article>

        <article className="dashboard-stat-card">
          <ClipboardList size={24} />
          <div>
            <h3>0</h3>
            <p>Accommodation Requests</p>
          </div>
        </article>

      </section>

      {/* Display properties submitted by this PM. */}
      <section className="dashboard-section">

        <div className="dashboard-section-heading">
          <div>
            <h2>My Properties</h2>
            <p>
              Add and manage your accommodation listings.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={onAddProperty}
          >
            <PlusCircle size={18} />
            Add Property
          </button>
        </div>

        {properties.length === 0 ? (
          <div className="empty-state">
            <Building2 size={32} />

            <h3>No properties added yet</h3>

            <p>
              You haven't added any properties.
              Start by submitting your first property.
            </p>
          </div>
        ) : (
          <div className="pm-property-list">

            {properties.map((property) => (
              <article
                className="pm-property-card"
                key={property.id}
              >

                <div className="pm-property-details">
                  <span className="section-tag">
                    {property.type}
                  </span>

                  <h3>{property.title}</h3>

                  <p className="pm-property-location">
                    <MapPin size={16} />
                    {property.address}
                  </p>

                  <p>
                    Nearest institution: {property.institution}
                  </p>

                  <p className="pm-room-summary">
                    <BedDouble size={16} />
                    {property.roomConfigurations.length} room arrangement(s)
                  </p>
                </div>

                <div className="pm-property-status">
                  <span className="pending-status">
                    <Clock3 size={15} />
                    {property.status}
                  </span>

                  <p>
                    Awaiting administrator review before publication.
                  </p>
                </div>

              </article>
            ))}

          </div>
        )}

      </section>

      {/* Accommodation requests section. */}
      <section className="dashboard-section">

        <div className="section-heading">
          <h2>Accommodation Requests</h2>

          <p>
            Review and respond to accommodation requests
            from students.
          </p>
        </div>

        <div className="empty-state">
          <ClipboardList size={30} />

          <h3>No accommodation requests yet</h3>

          <p>
            Student requests will appear here when received.
          </p>
        </div>

      </section>

    </main>
  );
}

export default PMDashboard;

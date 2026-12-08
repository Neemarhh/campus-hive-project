import React, { useState } from "react";
import {ShieldCheck,Users,Building2,ClipboardCheck} from "lucide-react";
function AdminDashboard() {
  return (
    <main className="dashboard-page">
      <section className="dashboard-heading">
        <span className="section-tag">Administration</span>
        <h1>Admin Dashboard</h1>
        <p>
          Manage Campus Hive users, property managers and accommodation listings.
        </p>
      </section>

      <section className="dashboard-stats">
        <article className="dashboard-stat-card">
          <Users size={24} />
          <div>
            <h3>0</h3>
            <p>Registered Users</p>
          </div>
        </article>

        <article className="dashboard-stat-card">
          <Building2 size={24} />
          <div>
            <h3>0</h3>
            <p>Property Listings</p>
          </div>
        </article>

        <article className="dashboard-stat-card">
          <ShieldCheck size={24} />
          <div>
            <h3>0</h3>
            <p>Pending Verifications</p>
          </div>
        </article>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <h2>Property Manager Verification</h2>
          <p>Review identity and property management authorisation.</p>
        </div>

        <div className="empty-state">
          <ShieldCheck size={32} />
          <h3>No pending verifications</h3>
          <p>
            Property Manager verification submissions will appear here.
          </p>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <h2>Property Listing Reviews</h2>
          <p>Review listings before they become publicly available.</p>
        </div>

        <div className="empty-state">
          <ClipboardCheck size={32} />
          <h3>No listings awaiting review</h3>
          <p>
            Submitted properties will appear here for approval,
            rejection or requests for changes.
          </p>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <h2>User Management</h2>
          <p>Manage registered students and property managers.</p>
        </div>

        <div className="empty-state">
          <Users size={32} />
          <h3>No user records available</h3>
          <p>Registered accounts will appear here once connected to the backend.</p>
        </div>
      </section>
    </main>
  );
}

export default AdminDashboard;

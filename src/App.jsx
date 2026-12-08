
import React, { useEffect, useState } from "react";

import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import Home from "./Pages/Home";
import Listings from "./Pages/Listings";

import SignupModal from "./components/Forms/SignupModal";
import LoginModal from "./components/forms/LoginModal";

import PropertyDetails from "./components/properties/PropertyDetails";
import PMDashboard from "./Pages/PMDashboard";
import AddProperty from "./Pages/AddProperty";

function App() {
  const [activePage, setActivePage] = useState("home");
  const [activeModal, setActiveModal] = useState(null);
  const [pendingSection, setPendingSection] = useState(null);
  const [signupType, setSignupType] = useState("student");
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [savedProperties, setSavedProperties] = useState([]);
  const [selectedType, setSelectedType] = useState("All");

  // Store properties submitted by Property Managers.
  const [pmProperties, setPmProperties] = useState([]);

  // Open the signup modal with the selected account type.
  const handleSignup = (accountType = "student") => {
    setSignupType(accountType);
    setActiveModal("signup");
  };

  // Open the login modal.
  const handleLogin = () => {
    setActiveModal("login");
  };

  // Close the authentication modal.
  const closeModal = () => {
    setActiveModal(null);
  };

  // Handle successful frontend registration.
  const handleSignupSuccess = (accountType, userDetails) => {
    setCurrentUser({
      ...userDetails,
      accountType
    });

    setActiveModal(null);

    if (accountType === "pm") {
      setActivePage("pm-dashboard");
    }
  };

  // Save a newly submitted property and return to the PM dashboard.
  const handleAddProperty = (propertyData) => {
    const newProperty = {
      id: Date.now(),
      ...propertyData,
      status: "Pending Review",
      createdAt: new Date().toISOString()
    };

    setPmProperties((previousProperties) => [
      ...previousProperties,
      newProperty
    ]);

    setActivePage("pm-dashboard");
  };

  // Navigate to accommodation listings.
  const handleBrowseListings = (type = "All") => {
    setSelectedType(type);
    setActivePage("listings");
    setSelectedProperty(null);
  };

  // Require signup before saving a property.
  const handleToggleSave = (propertyId) => {
    setActiveModal("signup");
  };

  // Open selected property details.
  const handleSelectProperty = (property) => {
    setSelectedProperty(property);
  };

  // Close property details.
  const handleCloseProperty = () => {
    setSelectedProperty(null);
  };

  // Require signup before requesting accommodation.
  const handleAccommodationRequest = () => {
    setActiveModal("signup");
  };

  // Handle navigation between pages and homepage sections.
  const handleNavigation = (section) => {
    if (section === "home") {
      setPendingSection(null);
      setActivePage("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (section === "listings") {
      setPendingSection(null);
      handleBrowseListings("All");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setPendingSection(section);
    setActivePage("home");
  };

  // Scroll to the requested homepage section after it renders.
  useEffect(() => {
    if (activePage === "home" && pendingSection) {
      const section = document.getElementById(pendingSection);

      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
        setPendingSection(null);
      }
    }
  }, [activePage, pendingSection]);

  return (
    <div className="app">

      {/* Shared website navigation. */}
      <Header
        onLogin={handleLogin}
        onSignup={() => handleSignup("student")}
        onNavigate={handleNavigation}
      />

      {/* Homepage. */}
      {activePage === "home" && (
        <Home
          savedProperties={savedProperties}
          onToggleSave={handleToggleSave}
          onSelectProperty={handleSelectProperty}
          onSignup={() => handleSignup("pm")}
          onBrowseListings={handleBrowseListings}
        />
      )}

      {/* Public accommodation listings. */}
      {activePage === "listings" && (
        <Listings
          savedProperties={savedProperties}
          onToggleSave={handleToggleSave}
          onSelectProperty={handleSelectProperty}
          initialType={selectedType}
        />
      )}

      {/* Property Manager dashboard. */}
      {activePage === "pm-dashboard" && (
        <PMDashboard
          properties={pmProperties}
          onAddProperty={() => setActivePage("add-property")}
        />
      )}

      {/* Property submission form. */}
      {activePage === "add-property" && (
        <AddProperty
          onBack={() => setActivePage("pm-dashboard")}
          onSubmit={handleAddProperty}
        />
      )}

      <Footer />

      {/* Signup modal. */}
      {activeModal === "signup" && (
        <SignupModal
          onClose={closeModal}
          onLogin={handleLogin}
          onSignupSuccess={handleSignupSuccess}
          initialAccountType={signupType}
        />
      )}

      {/* Login modal. */}
      {activeModal === "login" && (
        <LoginModal
          onClose={closeModal}
          onSignup={() => handleSignup("student")}
        />
      )}

      {/* Selected property details. */}
      {selectedProperty && (
        <PropertyDetails
          property={selectedProperty}
          onClose={handleCloseProperty}
          onRequest={handleAccommodationRequest}
        />
      )}

    </div>
  );
}

export default App;

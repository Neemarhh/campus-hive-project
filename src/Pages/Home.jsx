import React from "react";
import hostelExterior from "../assets/images/hostel-exterior.png";
import { ArrowRight,Search,GraduationCap,Building2,House,Star,MapPin,Users} from "lucide-react";
import PropertyCard from "../components/properties/PropertyCard";
import { properties } from "../data/properties";

function Home({
  savedProperties,
  onToggleSave,
  onSelectProperty,
  onSignup,
  onBrowseListings
}) {
  const featuredProperties = properties.slice(0, 3);

  const categories = [
    {
      title: "Hostels",
      description: "1, 2, 3, 4 per room",
      icon: Building2,
      type: "Hostel"
    },
    {
      title: "Self-Contained",
      description: "With or without kitchen",
      icon: House,
      type: "Self-contained"
    },
    {
      title: "Apartments",
      description: "Single and shared",
      icon: Building2,
      type: "All"
    },
    {
      title: "Special Rooms",
      description: "Private toilet and kitchen",
      icon: Star,
      type: "All"
    }
  ];

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero" id="home">

        <div className="home-hero-content">

          <span className="hero-tag">
            <GraduationCap size={16} />
            Student Accommodation
          </span>

          <h1>
            Your Perfect Campus Stay,
            <span> All in One Place</span>
          </h1>

          <p>
            Discover comfortable and affordable accommodation
            around your campus. Your next home is just a search away.
          </p>

          <div className="home-hero-actions">

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onBrowseListings()}
            >
              <Search size={17} />
              Browse Listings
              <ArrowRight size={17} />
            </button>

            <button
              type="button"
              className="btn btn-outline"
              onClick={onSignup}
            >
              <Building2 size={17} />
              Post a Property
            </button>

          </div>

          <div className="home-hero-benefits">

            <span>
              <Search size={15} />
              Easy Property Search
            </span>

            <span>
              <MapPin size={15} />
              Campus Proximity
            </span>

            <span>
              <Users size={15} />
              Student Focused
            </span>

          </div>

        </div>

        <div className="home-hero-image">

          <img
              src={hostelExterior}
              alt="Exterior view of an off-campus student hostel"
           />

          <div className="hero-building-label">
            <strong>Find a place to call home</strong>
            <span>Explore accommodation around your campus</span>
          </div>

        </div>

      </section>


      {/* ACCOMMODATION CATEGORIES */}
      <section className="home-categories" id="categories">

        <div className="categories-heading">
          <h2>Browse by Category</h2>

          <button
            type="button"
            onClick={() => onBrowseListings()}
          >
            View All <ArrowRight size={15} />
          </button>
        </div>

        <div className="home-category-grid">

          {categories.map((category) => {
            const CategoryIcon = category.icon;

            return (
              <button
                type="button"
                className="home-category-card"
                key={category.title}
                onClick={() => onBrowseListings(category.type)}
              >

                <span className="home-category-icon">
                  <CategoryIcon size={25} />
                </span>

                <span className="home-category-info">
                  <strong>{category.title}</strong>
                  <small>{category.description}</small>
                </span>

              </button>
            );
          })}

        </div>

      </section>


      {/* FEATURED PROPERTIES */}
      <section className="home-featured" id="listings">

        <div className="featured-heading">

          <div>
            <h2>Featured Properties</h2>
            <p>Explore accommodation options around your campus.</p>
          </div>

          <button
            type="button"
            className="featured-view-all"
            onClick={() => onBrowseListings()}
          >
            View All <ArrowRight size={15} />
          </button>

        </div>

        <div className="home-featured-grid">

          {featuredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onSelect={onSelectProperty}
              isSaved={savedProperties.includes(property.id)}
              onToggleSave={onToggleSave}
            />
          ))}

        </div>

        <button
          type="button"
          className="btn btn-outline home-view-listings"
          onClick={() => onBrowseListings()}
        >
          Explore All Properties
          <ArrowRight size={17} />
        </button>

      </section>


      {/* ABOUT CAMPUS HIVE */}
      <section className="home-about" id="about">

        <div>
          <span className="section-tag">About Campus Hive</span>

          <h2>
            Making Student Accommodation Easier
          </h2>
        </div>

        <p>
          Campus Hive connects students with accommodation
          options around their institutions. Discover available
          spaces, compare facilities and connect with property
          managers in one place.
        </p>

      </section>


      {/* HOW IT WORKS */}
      <section className="home-guide" id="guide">

        <div className="section-heading">
          <span className="section-tag">Getting started</span>
          <h2>How Campus Hive Works</h2>
          <p>Finding your next accommodation is simple.</p>
        </div>

        <div className="home-guide-grid">

          <article className="home-guide-card">
            <span>01</span>
            <h3>Explore Listings</h3>
            <p>
              Browse accommodation options and compare
              available properties.
            </p>
          </article>

          <article className="home-guide-card">
            <span>02</span>
            <h3>View Property Details</h3>
            <p>
              Check pictures, prices, facilities and
              property locations.
            </p>
          </article>

          <article className="home-guide-card">
            <span>03</span>
            <h3>Make a Request</h3>
            <p>
              Create an account and connect with the
              property manager.
            </p>
          </article>

        </div>

      </section>


      {/* CONTACT SECTION */}
      <section className="home-contact" id="contact">

        <h2>Ready to Find Your Campus Stay?</h2>

        <p>
          Start exploring accommodation options with Campus Hive.
        </p>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onBrowseListings()}
        >
          Browse Listings
          <ArrowRight size={17} />
        </button>

      </section>

    </main>
  );
}

export default Home;

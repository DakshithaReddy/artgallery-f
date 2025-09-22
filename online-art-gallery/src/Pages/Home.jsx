import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css"; // optional styles

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  return (
    <div className="home-container">
      <nav className="top-right-nav">
        <Link to="/about">About Us</Link>&nbsp;&nbsp;| &nbsp;&nbsp;
        <Link to="/wishlist">Wishlist</Link>&nbsp;&nbsp;| &nbsp;&nbsp;
        <Link to="/contact">Contact</Link>&nbsp;&nbsp;| &nbsp;&nbsp;

      </nav>

      <div className="intro-section">
        <h1>Welcome to the Online Art Gallery</h1>
        <p>Explore, admire, and collect amazing artwork from talented artists around the world.</p>
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Search categories..." 
          value={searchQuery} 
          onChange={handleSearchChange} 
        />
      </div>

      <div className="gallery-section">
        <div className="gallery-row">
          <img src="home-image.jpg" alt="Art 1" />
          <img src="art1.jpg" alt="Art 2" />
        </div>
        <div className="gallery-row">
          <img src="art2.jpg" alt="Art 3" />
        </div>
      </div>
    </div>
  );
};
export default Home;
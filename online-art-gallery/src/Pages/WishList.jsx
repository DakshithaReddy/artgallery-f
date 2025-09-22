import React from 'react';
import './Pages.css';

const Wishlist = () => {
  return (
    <div className="page-container">
      <h1>Your Wishlist</h1>
      <p>Save your favorite artworks here. Your selections will appear below.</p>
      <div className="wishlist-placeholder">
        <p>No items added yet.</p>
      </div>
    </div>
  );
};

export default Wishlist;
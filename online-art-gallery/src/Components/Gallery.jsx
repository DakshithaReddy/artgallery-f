import React, { useState, useEffect } from "react";
import "./Gallery.css";

const Gallery = () => {
  const [artPieces, setArtPieces] = useState([]);

  const mockArtPieces = [
    { id: 1, title: "Mona Lisa", artist: "Leonardo da Vinci", imageUrl: "/images/mona-lisa.jpg" },
    { id: 2, title: "Starry Night", artist: "Vincent van Gogh", imageUrl: "/images/starry-night.jpg" },
    // Add more mock data as needed
  ];

  useEffect(() => {
    setArtPieces(mockArtPieces);
  }, []);

  const addToWishlist = (artPiece) => {
    const current = JSON.parse(localStorage.getItem("wishlist")) || [];
    const exists = current.find((item) => item.id === artPiece.id);
    if (!exists) {
      current.push(artPiece);
      localStorage.setItem("wishlist", JSON.stringify(current));
      alert(`${artPiece.title} added to wishlist!`);
    } else {
      alert("Already in wishlist");
    }
  };

  return (
    <div className="gallery">
      <h2>Explore Our Collection</h2>
      <div className="gallery-container">
        {artPieces.map((artPiece) => (
          <div key={artPiece.id} className="art-piece-card">
            <img src={artPiece.imageUrl} alt={artPiece.title} className="art-image" />
            <div className="art-piece-info">
              <h3>{artPiece.title}</h3>
              <p>{artPiece.artist}</p>
              <button onClick={() => addToWishlist(artPiece)}>Add to Wishlist</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;

import React from 'react';

const ArtPiece = ({ art }) => {
  return (
    <div className="art-piece">
      <img src={art.imageUrl} alt={art.title} />
      <h3>{art.title}</h3>
      <p>{art.artist}</p>
      <p>{art.description}</p>
    </div>
  );
};

export default ArtPiece;

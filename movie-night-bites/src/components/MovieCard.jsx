// MovieCard.jsx - displays a single movie in the search results grid

import React from 'react';
import { styles } from '../styles/styles';
import { getPosterUrl } from '../utils/api';

const MovieCard = ({ movie, onClick }) => {
  // hover effect handlers
  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = "translateY(-6px) scale(1.02)";
    e.currentTarget.style.borderColor = "#c8ee45";
    e.currentTarget.style.boxShadow = "0 12px 32px rgba(200, 238, 69, 0.2)";
    const title = e.currentTarget.querySelector('h3');
    if (title) title.style.color = "#c8ee45";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0) scale(1)";
    e.currentTarget.style.borderColor = "#2a2a35";
    e.currentTarget.style.boxShadow = "none";
    const title = e.currentTarget.querySelector('h3');
    if (title) title.style.color = "#fff";
  };

  return (
    <div 
      style={styles.movieCard} 
      onClick={() => onClick(movie)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* movie poster */}
      {movie.poster_path ? (
        <img 
          src={getPosterUrl(movie.poster_path)} 
          alt={movie.title} 
          style={styles.moviePoster} 
        />
      ) : (
        <div style={styles.noPoster}>No Image</div>
      )}
      
      {/* movie info */}
      <div style={styles.movieInfo}>
        <h3 style={styles.movieTitle}>{movie.title}</h3>
        <span style={styles.movieYear}>
          {movie.release_date?.split("-")[0]}
        </span>
      </div>
    </div>
  );
};

export default MovieCard;

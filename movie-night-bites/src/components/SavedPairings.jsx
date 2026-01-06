// SavedPairings.jsx - displays saved movie-recipe pairings

import React from 'react';
import { styles } from '../styles/styles';
import { getPosterUrl } from '../utils/api';

const SavedPairings = ({ pairings, onPlanNight, onRemove, onDiscover }) => {
  // empty state when no pairings saved
  if (pairings.length === 0) {
    return (
      <div style={styles.emptyState}>
        <h3 style={styles.emptyTitle}>No saved pairings yet</h3>
        <p style={styles.emptyText}>
          Discover movies and save your favorite food pairings
        </p>
        <button onClick={onDiscover} style={styles.ctaButton}>
          Start Discovering
        </button>
      </div>
    );
  }

  return (
    <div style={styles.savedGrid}>
      {pairings.map((pairing) => (
        <div key={pairing.id} style={styles.savedCard}>
          {/* movie + recipe images */}
          <div style={styles.savedImages}>
            {pairing.movie.poster && (
              <img 
                src={getPosterUrl(pairing.movie.poster, "w200")} 
                alt={pairing.movie.title} 
                style={styles.savedMovieImg} 
              />
            )}
            <span style={styles.plusIcon}>+</span>
            <img 
              src={pairing.recipe.image} 
              alt={pairing.recipe.name} 
              style={styles.savedRecipeImg} 
            />
          </div>
          
          {/* pairing info */}
          <div style={styles.savedInfo}>
            <h4 style={styles.savedMovieTitle}>{pairing.movie.title}</h4>
            <span style={styles.pairingWith}>pairs with</span>
            <p style={styles.savedRecipeName}>{pairing.recipe.name}</p>
            <span style={styles.savedCuisine}>{pairing.recipe.cuisine} Cuisine</span>
          </div>
          
          {/* action buttons */}
          <div style={styles.savedActions}>
            <button 
              onClick={() => onPlanNight(pairing)} 
              style={styles.inviteButton}
            >
              Plan Movie Night
            </button>
            <button 
              onClick={() => onRemove(pairing.id)} 
              style={styles.removeButton}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SavedPairings;

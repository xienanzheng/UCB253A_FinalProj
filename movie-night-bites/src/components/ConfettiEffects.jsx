// ConfettiEffects.jsx - handles all confetti animations

import React from 'react';
import { styles } from '../styles/styles';
import Icon from './Icon';

// gold confetti for saving pairings - falls from top
export const GoldConfetti = ({ show }) => {
  if (!show) return null;
  
  return (
    <div style={styles.confettiContainer}>
      {[...Array(40)].map((_, i) => (
        <div 
          key={i} 
          style={{ 
            ...styles.goldDot, 
            left: `${Math.random() * 100}%`, 
            animationDelay: `${Math.random() * 0.5}s`, 
            animationDuration: `${1.5 + Math.random() * 1.5}s`, 
            width: `${6 + Math.random() * 8}px`, 
            height: `${6 + Math.random() * 8}px` 
          }} 
        />
      ))}
    </div>
  );
};

// colorful confetti for loading complete - bursts from center
export const LoadConfetti = ({ show }) => {
  if (!show) return null;
  
  const colors = ["#c8ee45", "#ff6b6b", "#4ecdc4", "#ffe66d", "#a78bfa", "#f472b6", "#60a5fa"];
  
  return (
    <div style={styles.confettiContainer}>
      {[...Array(20)].map((_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        const distance = 30 + Math.random() * 50;
        return (
          <div 
            key={i} 
            style={{ 
              position: "absolute", 
              top: "45%", 
              left: "50%", 
              width: `${3 + Math.random() * 3}px`, 
              height: `${3 + Math.random() * 3}px`, 
              background: colors[Math.floor(Math.random() * colors.length)], 
              borderRadius: "50%", 
              opacity: 0, 
              animation: `confettiPop 1.2s ease-out forwards`, 
              animationDelay: `${Math.random() * 0.15}s`, 
              "--tx": `${Math.cos(angle) * distance}px`, 
              "--ty": `${Math.sin(angle) * distance}px` 
            }} 
          />
        );
      })}
    </div>
  );
};

// colorful confetti for sharing - falls from top like gold confetti
export const ShareConfetti = ({ show }) => {
  if (!show) return null;
  
  const colors = ["#c8ee45", "#ff6b6b", "#4ecdc4", "#ffe66d", "#a78bfa", "#f472b6", "#60a5fa"];
  
  return (
    <div style={styles.confettiContainer}>
      {[...Array(40)].map((_, i) => (
        <div 
          key={i} 
          style={{ 
            position: "absolute", 
            top: "-20px", 
            left: `${Math.random() * 100}%`, 
            width: `${6 + Math.random() * 8}px`, 
            height: `${6 + Math.random() * 8}px`, 
            background: colors[Math.floor(Math.random() * colors.length)], 
            borderRadius: "50%", 
            animation: `confettiFall ${1.5 + Math.random() * 1.5}s ease-out forwards`, 
            animationDelay: `${Math.random() * 0.5}s` 
          }} 
        />
      ))}
    </div>
  );
};

// save notification modal with checkmark
export const SaveNotification = ({ notification, isClosing }) => {
  if (!notification) return null;
  
  return (
    <div 
      style={{ 
        ...styles.notificationOverlay, 
        animation: isClosing 
          ? "fadeOutScale 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards" 
          : "fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)" 
      }}
    >
      <div 
        style={{ 
          ...styles.notificationModal, 
          animation: isClosing 
            ? "popOut 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards" 
            : "popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)" 
        }}
      >
        <div style={styles.notificationIconLarge}>
          <Icon name="check" size={64} color="#c8ee45" />
        </div>
        <h3 style={styles.notificationTitle}>Pairing Saved!</h3>
        <p style={styles.notificationText}>
          <span style={styles.notificationMovie}>{notification.movie}</span>
          <span style={styles.notificationPlus}>+</span>
          <span style={styles.notificationRecipe}>{notification.recipe}</span>
        </p>
      </div>
    </div>
  );
};

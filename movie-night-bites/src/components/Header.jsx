// Header.jsx - app header with logo and tagline

import React from "react";
import { styles } from "../styles/styles";

const Header = () => {
  return (
    <header style={styles.header}>
      <div style={{ fontSize: "36px", marginBottom: "12px" }}>🎬 + 🍽️</div>
      <h1 style={styles.logo}>Movie Night Bites</h1>
      <p style={styles.tagline}>
        Find the perfect recipe to pair with your movie selection
      </p>
    </header>
  );
};

export default Header;

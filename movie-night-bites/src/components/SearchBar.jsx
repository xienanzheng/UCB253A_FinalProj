// SearchBar.jsx - movie search input with film icon and trending suggestions

import React from "react";
import { styles } from "../styles/styles";

const SearchBar = ({
  searchQuery,
  setSearchQuery,
  onSearch,
  onSearchWithQuery,
}) => {
  // handle enter key press
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onSearch();
    }
  };

  // trending suggestions
  const suggestions = [
    "Pixar",
    "Marvel",
    "Studio Ghibli",
    "Christopher Nolan",
    "Romantic Comedy",
    "Horror",
  ];

  // handle suggestion click - search directly with the suggestion
  const handleSuggestionClick = (suggestion) => {
    if (onSearchWithQuery) {
      onSearchWithQuery(suggestion);
    } else {
      setSearchQuery(suggestion);
      onSearch();
    }
  };

  // hover handlers for suggestion chips
  const handleChipMouseEnter = (e) => {
    e.currentTarget.style.borderColor = "#c8ee45";
    e.currentTarget.style.color = "#c8ee45";
  };

  const handleChipMouseLeave = (e) => {
    e.currentTarget.style.borderColor = "#2a2a35";
    e.currentTarget.style.color = "#a0a0a0";
  };

  return (
    <section style={styles.searchSection}>
      <div style={styles.searchContainer}>
        {/* film strip icon */}
        <div style={styles.searchIconLeft}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={20}
            height={20}
            fill="#c8ee45"
            viewBox="0 0 512 512"
          >
            <path d="M0 96C0 60.7 28.7 32 64 32l384 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm368-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm368-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM416 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM160 128l0 64c0 17.7 14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-64c0-17.7-14.3-32-32-32L192 96c-17.7 0-32 14.3-32 32zm32 160c-17.7 0-32 14.3-32 32l0 64c0 17.7 14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-64c0-17.7-14.3-32-32-32l-128 0z" />
          </svg>
        </div>

        {/* search input */}
        <input
          type="text"
          placeholder="Search movies, actors, or studios..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          style={styles.searchInput}
        />

        {/* search button */}
        <button onClick={onSearch} style={styles.searchButton}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={18}
            height={18}
            fill="#0a0a0f"
            viewBox="0 0 512 512"
          >
            <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z" />
          </svg>
        </button>
      </div>

      {/* trending suggestions */}
      <div style={styles.searchSuggestions}>
        <span
          style={{
            color: "#606060",
            fontSize: "13px",
            fontWeight: 500,
          }}
        >
          Try:
        </span>
        {suggestions.map((suggestion, idx) => (
          <button
            key={idx}
            style={styles.suggestionChip}
            onClick={() => handleSuggestionClick(suggestion)}
            onMouseEnter={handleChipMouseEnter}
            onMouseLeave={handleChipMouseLeave}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </section>
  );
};

export default SearchBar;

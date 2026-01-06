// MovieDetail.jsx - displays selected movie with full details and pills

import React, { useState } from "react";
import { styles } from "../styles/styles";
import { getPosterUrl } from "../utils/api";
import { getMood, formatRuntime } from "../utils/helpers";
import Icon from "./Icon";

const MovieDetail = ({ movie, movieDetails, onBack }) => {
  const [showFullOverview, setShowFullOverview] = useState(false);

  // hover effect handlers for back button
  const handleBackMouseEnter = (e) => {
    e.currentTarget.style.borderColor = "#c8ee45";
    e.currentTarget.style.color = "#c8ee45";
  };

  const handleBackMouseLeave = (e) => {
    e.currentTarget.style.borderColor = "#2a2a35";
    e.currentTarget.style.color = "#808080";
  };

  // get values and check if they exist
  const year = movie.release_date?.split("-")[0];
  const rating = movieDetails?.vote_average || movie.vote_average;
  const runtime = movieDetails?.runtime || movie.runtime;
  const studio = movieDetails?.studio || movie.studio;

  // lime accent pill style
  const limePillStyle = {
    ...styles.pill,
    background: "rgba(200, 238, 69, 0.15)",
    border: "1px solid rgba(200, 238, 69, 0.4)",
    color: "#c8ee45",
  };

  // check if overview needs truncation
  const overview = movie.overview || "No description available.";
  const needsTruncation = overview.length > 180;
  const displayOverview =
    showFullOverview || !needsTruncation
      ? overview
      : `${overview.slice(0, 180)}...`;

  // read more button style
  const readMoreStyle = {
    background: "none",
    border: "none",
    color: "#c8ee45",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    padding: "0",
    marginLeft: "6px",
    fontFamily: "'Inter', sans-serif",
  };

  return (
    <section>
      {/* back button */}
      <button
        onClick={onBack}
        style={styles.backButton}
        onMouseEnter={handleBackMouseEnter}
        onMouseLeave={handleBackMouseLeave}
      >
        ← Back
      </button>

      {/* movie details card */}
      <div style={styles.selectedMovieCard}>
        {/* poster */}
        {movie.poster_path && (
          <img
            src={getPosterUrl(movie.poster_path)}
            alt={movie.title}
            style={styles.selectedMoviePoster}
          />
        )}

        {/* movie info */}
        <div style={styles.selectedMovieInfo}>
          <h2 style={styles.selectedMovieTitle}>{movie.title}</h2>
          <p style={styles.selectedMovieOverview}>
            {displayOverview}
            {needsTruncation && (
              <button
                style={readMoreStyle}
                onClick={() => setShowFullOverview(!showFullOverview)}
              >
                {showFullOverview ? "Show less" : "Read more"}
              </button>
            )}
          </p>

          {/* info pills - only show when data exists */}
          <div style={styles.pillsContainer}>
            {/* mood pill */}
            <span style={limePillStyle}>
              <Icon name="masks" size={12} style={{ marginRight: "6px" }} />
              {getMood(movie)}
            </span>

            {/* year pill - only if year exists */}
            {year && (
              <span style={limePillStyle}>
                <Icon
                  name="calendar"
                  size={12}
                  style={{ marginRight: "6px" }}
                />
                {year}
              </span>
            )}

            {/* rating pill - only if rating exists and > 0 */}
            {rating > 0 && (
              <span style={limePillStyle}>
                <Icon name="star" size={12} style={{ marginRight: "6px" }} />
                {rating.toFixed(1)}
              </span>
            )}

            {/* runtime pill - only if runtime exists and > 0 */}
            {runtime > 0 && (
              <span style={limePillStyle}>
                <Icon name="clock" size={12} style={{ marginRight: "6px" }} />
                {formatRuntime(runtime)}
              </span>
            )}

            {/* studio pill - only if studio exists */}
            {studio && (
              <span style={limePillStyle}>
                <Icon name="film" size={12} style={{ marginRight: "6px" }} />
                {studio}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MovieDetail;

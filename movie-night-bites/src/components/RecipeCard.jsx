// RecipeCard.jsx - displays a recipe recommendation with expandable details

import React, { useState } from "react";
import { styles } from "../styles/styles";
import { getFoodEmoji, getRecipeTags, getIngredients } from "../utils/helpers";
import Icon from "./Icon";

const RecipeCard = ({ recipe, movie, onSavePairing }) => {
  // track if recipe details are expanded
  const [isExpanded, setIsExpanded] = useState(false);

  // hover effect handlers
  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = "translateY(-4px)";
    e.currentTarget.style.borderColor = "#c8ee45";
    e.currentTarget.style.boxShadow = "0 8px 24px rgba(200, 238, 69, 0.15)";
    const title = e.currentTarget.querySelector("h4");
    if (title) title.style.color = "#c8ee45";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.borderColor = "#2a2a35";
    e.currentTarget.style.boxShadow = "none";
    const title = e.currentTarget.querySelector("h4");
    if (title) title.style.color = "#fff";
  };

  // get tags for this recipe
  const tags = getRecipeTags(recipe);

  // get ingredients list
  const ingredients = getIngredients(recipe);

  return (
    <div
      style={styles.recipeCard}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* recipe image */}
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        style={styles.recipeImage}
      />

      <div style={styles.recipeInfo}>
        {/* cuisine tag */}
        <span style={styles.cuisineTag}>{recipe.strArea}</span>

        {/* recipe name with emoji */}
        <h4 style={styles.recipeName}>
          {getFoodEmoji(recipe)} {recipe.strMeal}
        </h4>

        {/* recipe tags (difficulty, servings, flavor, time) */}
        <div style={styles.recipeTags}>
          {tags.map((tag, idx) => (
            <span
              key={idx}
              style={{
                ...styles.recipeTag,
                background: `${tag.color}20`,
                color: tag.color,
              }}
            >
              <Icon
                name={tag.icon}
                size={10}
                color={tag.color}
                style={{ marginRight: "4px" }}
              />
              {tag.label}
            </span>
          ))}
        </div>

        {/* actions container - always at bottom */}
        <div style={styles.recipeActions}>
          {/* expand/collapse button */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            style={styles.expandButton}
          >
            <span>{isExpanded ? "Hide" : "View"} Recipe & Ingredients</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={12}
              height={12}
              fill="currentColor"
              viewBox="0 0 16 16"
              style={{
                transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.2s ease",
              }}
            >
              <path d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z" />
            </svg>
          </button>

          {/* expandable recipe details */}
          {isExpanded && (
            <div style={styles.ingredientsList}>
              {/* instructions */}
              {recipe.strInstructions && (
                <div style={styles.recipeInstructions}>
                  <p style={styles.instructionsTitle}>Recipe Instructions</p>
                  <p style={styles.instructionsText}>
                    {recipe.strInstructions}
                  </p>
                </div>
              )}

              {/* ingredients */}
              <p style={styles.ingredientsTitle}>Ingredients</p>
              {ingredients.map((item, idx) => (
                <div key={idx} style={styles.ingredientItem}>
                  <span style={styles.ingredientBullet}>•</span>
                  <span style={styles.ingredientText}>
                    {item.measure} {item.ingredient}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* save pairing button */}
          <button
            onClick={() => onSavePairing(movie, recipe)}
            style={styles.saveButton}
          >
            Save Pairing
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;

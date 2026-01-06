// helpers.js - utility functions for formatting and generating content

import { genreToCuisine } from "../data/genreMapping";

// get mood based on movie genre
export const getMood = (movie) => {
  return genreToCuisine[movie.genre_ids?.[0]]?.mood || "Delightful";
};

// get multiple cuisines based on movie genre for variety
export const getCuisines = (movie) => {
  const primaryGenre = movie.genre_ids?.[0];
  const primaryCuisine = genreToCuisine[primaryGenre]?.cuisine || "Italian";

  // diverse cuisine options for variety
  const allCuisines = [
    "Italian",
    "Mexican",
    "Japanese",
    "Indian",
    "British",
    "French",
    "American",
    "Chinese",
    "Thai",
  ];

  // start with the genre-matched cuisine
  let cuisines = [primaryCuisine];

  // add complementary cuisines for variety (desserts come from British/French often)
  const dessertCuisines = ["British", "French", "American"];
  const savoryCuisines = allCuisines.filter((c) => c !== primaryCuisine);

  // shuffle and pick additional cuisines
  const shuffled = savoryCuisines.sort(() => Math.random() - 0.5);
  cuisines.push(shuffled[0], shuffled[1]);

  // add a dessert-friendly cuisine if not already included
  const dessertOption = dessertCuisines.find((c) => !cuisines.includes(c));
  if (dessertOption) cuisines.push(dessertOption);

  return cuisines.slice(0, 4);
};

// format runtime in hours and minutes
export const formatRuntime = (minutes) => {
  if (!minutes) return null;
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
};

// extract ingredients from recipe object
export const getIngredients = (recipe) => {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({
        ingredient: ingredient.trim(),
        measure: measure?.trim() || "",
      });
    }
  }
  return ingredients;
};

// get food emoji based on recipe category/cuisine
export const getFoodEmoji = (recipe) => {
  const category = recipe.strCategory?.toLowerCase() || "";
  const name = recipe.strMeal?.toLowerCase() || "";
  const cuisine = recipe.strArea?.toLowerCase() || "";

  if (category.includes("dessert") || name.includes("cake")) return "🍰🍬";
  if (name.includes("tart")) return "🥧🍰";
  if (name.includes("lasagne") || name.includes("lasagna")) return "🍝🇮🇹";
  if (category.includes("pasta") || name.includes("pasta")) return "🍝🧀";
  if (name.includes("arrabiata") || name.includes("spicy")) return "🌶️🍝";
  if (name.includes("teriyaki")) return "🍗🇯🇵";
  if (category.includes("chicken")) return "🍗🔥";
  if (category.includes("beef") || name.includes("steak")) return "🥩🍖";
  if (category.includes("seafood") || name.includes("fish")) return "🐟🌊";
  if (category.includes("vegetarian") || name.includes("salad")) return "🥗🥬";
  if (name.includes("soup")) return "🍲🥄";
  if (name.includes("dal") || name.includes("curry")) return "🍛🌶️";
  if (name.includes("pizza")) return "🍕🧀";
  if (name.includes("burger")) return "🍔🍟";
  if (name.includes("taco") || cuisine.includes("mexican")) return "🌮🇲🇽";
  if (name.includes("sushi") || cuisine.includes("japanese")) return "🍱🇯🇵";
  if (cuisine.includes("chinese")) return "🥡🥢";
  if (cuisine.includes("indian")) return "🍛🇮🇳";
  if (cuisine.includes("italian")) return "🍝🇮🇹";
  if (cuisine.includes("french")) return "🥐🇫🇷";
  if (cuisine.includes("british")) return "🫖🇬🇧";
  return "🍽️✨";
};

// generate recipe tags (difficulty, servings, flavor, time)
export const getRecipeTags = (recipe) => {
  const tags = [];
  const name = recipe.strMeal?.toLowerCase() || "";
  const category = recipe.strCategory?.toLowerCase() || "";
  const instructions = recipe.strInstructions?.toLowerCase() || "";

  // difficulty based on ingredient count
  const ingredientCount = Object.keys(recipe).filter(
    (k) => k.startsWith("strIngredient") && recipe[k]
  ).length;

  if (ingredientCount <= 5 || instructions.length < 500) {
    tags.push({ label: "Easy", icon: "check", color: "#4ade80" });
  } else if (ingredientCount <= 10) {
    tags.push({ label: "Medium", icon: "gauge", color: "#fbbf24" });
  } else {
    tags.push({ label: "Advanced", icon: "fire", color: "#f87171" });
  }

  // serving size estimate
  if (
    name.includes("casserole") ||
    name.includes("lasagne") ||
    name.includes("roast")
  ) {
    tags.push({ label: "Serves 4-6", icon: "users", color: "#60a5fa" });
  } else {
    tags.push({ label: "Serves 2-4", icon: "userGroup", color: "#60a5fa" });
  }

  // flavor profile
  if (
    category.includes("dessert") ||
    name.includes("cake") ||
    name.includes("tart")
  ) {
    tags.push({ label: "Sweet", icon: "candy", color: "#f472b6" });
  } else if (
    name.includes("spicy") ||
    name.includes("hot") ||
    name.includes("arrabiata")
  ) {
    tags.push({ label: "Spicy", icon: "pepper", color: "#ef4444" });
  } else {
    tags.push({ label: "Savory", icon: "utensils", color: "#a78bfa" });
  }

  // time estimate based on instructions length
  if (instructions.length < 400 || name.includes("salad")) {
    tags.push({ label: "30 min", icon: "clock", color: "#2dd4bf" });
  } else if (instructions.length < 800) {
    tags.push({ label: "45 min", icon: "clock", color: "#2dd4bf" });
  } else {
    tags.push({ label: "1+ hour", icon: "clock", color: "#2dd4bf" });
  }

  return tags;
};

// generate pairing description based on movie mood and recipe
export const getPairingDescription = (movie, recipe) => {
  const cuisine = recipe.strArea || "International";
  const mood = getMood(movie);
  const movieTitle = movie.title;

  const descriptions = {
    "Action-packed": `This ${cuisine} dish brings bold flavors to match the high-energy thrills of ${movieTitle}.`,
    Adventurous: `Perfect for exploring new tastes while ${movieTitle} takes you on a journey.`,
    Playful: `A fun and delightful ${cuisine} dish that captures the whimsical spirit of ${movieTitle}.`,
    "Feel-good": `This comforting ${cuisine} recipe pairs beautifully with the heartwarming moments in ${movieTitle}.`,
    "Dark & intense": `The rich, complex flavors of this ${cuisine} dish complement the gripping intensity of ${movieTitle}.`,
    Emotional: `A sophisticated ${cuisine} choice that matches the depth and artistry of ${movieTitle}.`,
    Romantic: `Set the mood with this elegant ${cuisine} dish — the perfect companion for the romance in ${movieTitle}.`,
    Futuristic: `This innovative ${cuisine} recipe brings a fresh perspective, just like the visionary world of ${movieTitle}.`,
    Mysterious: `Intriguing flavors that unfold like the plot of ${movieTitle}, keeping you guessing with every bite.`,
    Thrilling: `A dish with bold, exciting flavors that keeps pace with the suspense of ${movieTitle}.`,
  };

  return (
    descriptions[mood] ||
    `This ${cuisine} dish pairs wonderfully with ${movieTitle}.`
  );
};

// generate google calendar url for movie night
export const generateCalendarUrl = (pairing, date, time, message) => {
  if (!pairing || !date || !time) return "";

  const start = new Date(`${date}T${time}`);
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);

  const formatDate = (d) =>
    d
      .toISOString()
      .replace(/-|:|\.\d{3}/g, "")
      .slice(0, 15) + "Z";

  const title = `Movie Night: ${pairing.movie.title}`;
  const details = `Movie: ${pairing.movie.title}\nMenu: ${
    pairing.recipe.name
  }\n${message || ""}`;

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    title
  )}&details=${encodeURIComponent(details)}&dates=${formatDate(
    start
  )}/${formatDate(end)}`;
};

// generate invite text for clipboard
export const generateInviteText = (pairing, date, time, message) => {
  if (!pairing || !date) return "";

  const d = new Date(`${date}T${time}`);
  return `Movie Night!\n${d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  })} at ${d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  })}\n\nMovie: ${pairing.movie.title}\nMenu: ${pairing.recipe.name}\n${
    message || ""
  }`;
};

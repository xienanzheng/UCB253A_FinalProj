// App.jsx - main application component

import React, { useState, useEffect } from "react";
import { styles, globalStyles } from "./styles/styles";
import {
  searchMovies,
  fetchMovieDetails,
  fetchRecipesByCuisine,
  fetchRecipeDetails,
  getPosterUrl,
} from "./utils/api";
import { getCuisines } from "./utils/helpers";

// import components
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import MovieDetail from "./components/MovieDetail";
import RecipeCard from "./components/RecipeCard";
import SavedPairings from "./components/SavedPairings";
import InviteModal from "./components/InviteModal";
import {
  GoldConfetti,
  LoadConfetti,
  ShareConfetti,
  SaveNotification,
} from "./components/ConfettiEffects";

// featured movies data (popular picks - 2023/2024)
const FEATURED_MOVIES = [
  {
    id: 572802,
    title: "Aquaman 2",
    poster: "/7lTnXOy0iNtBAdRP3TZvaKJ77F6.jpg",
  },
  { id: 346698, title: "Barbie", poster: "/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg" },
  {
    id: 872585,
    title: "Oppenheimer",
    poster: "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
  },
  {
    id: 693134,
    title: "Dune: Part Two",
    poster: "/czembW0Rk1Ke7lCJGahbOhdCuhV.jpg",
  },
  {
    id: 1022789,
    title: "Inside Out 2",
    poster: "/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
  },
  {
    id: 1011985,
    title: "Kung Fu Panda 4",
    poster: "/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg",
  },
];

function App() {
  // search and movie state
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [allResults, setAllResults] = useState([]);
  const [visibleCount, setVisibleCount] = useState(12);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [movieDetails, setMovieDetails] = useState(null);
  const [recipes, setRecipes] = useState([]);

  // saved pairings - load from localstorage on mount
  const [savedPairings, setSavedPairings] = useState(() => {
    const saved = localStorage.getItem("movieNightPairings");
    return saved ? JSON.parse(saved) : [];
  });

  // ui state
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("discover");
  const [ellipsis, setEllipsis] = useState("");

  // modal state
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [invitePairing, setInvitePairing] = useState(null);

  // animation state
  const [showConfetti, setShowConfetti] = useState(false);
  const [loadConfetti, setLoadConfetti] = useState(false);
  const [shareConfetti, setShareConfetti] = useState(false);
  const [savedNotification, setSavedNotification] = useState(null);
  const [notificationClosing, setNotificationClosing] = useState(false);

  // animated loading ellipsis effect
  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setEllipsis((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 400);
    return () => clearInterval(interval);
  }, [isLoading]);

  // persist saved pairings to localstorage
  useEffect(() => {
    localStorage.setItem("movieNightPairings", JSON.stringify(savedPairings));
  }, [savedPairings]);

  // filter out incomplete movies
  const filterCompleteMovies = (movies) => {
    return movies.filter((movie) => {
      const hasPoster = movie.poster_path;
      const hasYear = movie.release_date && movie.release_date.length >= 4;
      const hasOverview = movie.overview && movie.overview.length > 20;
      return hasPoster && hasYear && hasOverview;
    });
  };

  // search for movies using tmdb api
  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setSelectedMovie(null);
    setRecipes([]);
    setIsLoading(true);
    setMovies([]);
    setAllResults([]);
    setVisibleCount(12);

    const minLoadTime = new Promise((resolve) => setTimeout(resolve, 800));

    try {
      const results = await searchMovies(searchQuery);
      await minLoadTime;

      if (results.length > 0) {
        const completeMovies = filterCompleteMovies(results);
        setAllResults(completeMovies);
        setMovies(completeMovies.slice(0, 12));
        setShareConfetti(true);
        setTimeout(() => setShareConfetti(false), 2000);
      }
    } catch (error) {
      console.error("error searching movies:", error);
      await minLoadTime;
    }

    setIsLoading(false);
  };

  // search with a specific query (for suggestion chips)
  const handleSearchWithQuery = async (query) => {
    if (!query.trim()) return;
    setSearchQuery(query);
    setSelectedMovie(null);
    setRecipes([]);
    setIsLoading(true);
    setMovies([]);
    setAllResults([]);
    setVisibleCount(12);

    const minLoadTime = new Promise((resolve) => setTimeout(resolve, 800));

    try {
      const results = await searchMovies(query);
      await minLoadTime;

      if (results.length > 0) {
        const completeMovies = filterCompleteMovies(results);
        setAllResults(completeMovies);
        setMovies(completeMovies.slice(0, 12));
        setShareConfetti(true);
        setTimeout(() => setShareConfetti(false), 2000);
      }
    } catch (error) {
      console.error("error searching movies:", error);
      await minLoadTime;
    }

    setIsLoading(false);
  };

  // load more movies
  const handleLoadMore = () => {
    const newCount = visibleCount + 12;
    setVisibleCount(newCount);
    setMovies(allResults.slice(0, newCount));
  };

  // handle featured movie click
  const handleFeaturedClick = async (featured) => {
    setSelectedMovie(null);
    setRecipes([]);
    setMovies([]);
    setAllResults([]);
    setIsLoading(true);

    const minLoadTime = new Promise((resolve) => setTimeout(resolve, 1000));

    try {
      // fetch full movie details from TMDB
      const details = await fetchMovieDetails(featured.id);

      if (!details) {
        console.error("Could not fetch movie details");
        setIsLoading(false);
        return;
      }

      // create a complete movie object by spreading all details
      // this ensures overview, title, release_date, etc. are all included
      const movie = {
        ...details,
        id: featured.id,
        poster_path: details.poster_path || featured.poster,
        genre_ids: details.genres?.map((g) => g.id) || [],
      };

      setSelectedMovie(movie);
      setMovieDetails(details);

      // fetch recipes for this movie
      const cuisines = getCuisines(movie);
      const allMeals = [];

      for (const cuisine of cuisines) {
        const meals = await fetchRecipesByCuisine(cuisine);
        if (meals.length > 0) {
          const shuffled = meals.sort(() => Math.random() - 0.5);
          allMeals.push(...shuffled.slice(0, 3));
        }
      }

      if (allMeals.length > 0) {
        const detailedRecipes = await Promise.all(
          allMeals.slice(0, 12).map((meal) => fetchRecipeDetails(meal.idMeal))
        );

        await minLoadTime;
        const shuffledRecipes = detailedRecipes
          .filter(Boolean)
          .sort(() => Math.random() - 0.5);
        setRecipes(shuffledRecipes);
        setShareConfetti(true);
        setTimeout(() => setShareConfetti(false), 2000);
      } else {
        await minLoadTime;
      }
    } catch (error) {
      console.error("error fetching featured movie:", error);
      await minLoadTime;
    }

    setIsLoading(false);
  };

  // fetch recipes when a movie is selected
  const handleMovieSelect = async (movie) => {
    setSelectedMovie(movie);
    setMovieDetails(null);
    setRecipes([]);
    setIsLoading(true);

    const minLoadTime = new Promise((resolve) => setTimeout(resolve, 1000));

    try {
      const details = await fetchMovieDetails(movie.id);
      setMovieDetails(details);
    } catch (error) {
      console.error("error fetching movie details:", error);
    }

    const cuisines = getCuisines(movie);

    try {
      const allMeals = [];

      for (const cuisine of cuisines) {
        const meals = await fetchRecipesByCuisine(cuisine);
        if (meals.length > 0) {
          const shuffled = meals.sort(() => Math.random() - 0.5);
          allMeals.push(...shuffled.slice(0, 3));
        }
      }

      if (allMeals.length > 0) {
        const detailedRecipes = await Promise.all(
          allMeals.slice(0, 12).map((meal) => fetchRecipeDetails(meal.idMeal))
        );

        await minLoadTime;
        const shuffledRecipes = detailedRecipes
          .filter(Boolean)
          .sort(() => Math.random() - 0.5);
        setRecipes(shuffledRecipes);
        setShareConfetti(true);
        setTimeout(() => setShareConfetti(false), 2000);
      }
    } catch (error) {
      console.error("error fetching recipes:", error);
      await minLoadTime;
    }

    setIsLoading(false);
  };

  // go back to movie search results
  const handleBack = () => {
    setSelectedMovie(null);
    setRecipes([]);
  };

  // save a movie-recipe pairing
  const handleSavePairing = (movie, recipe) => {
    const newPairing = {
      id: Date.now(),
      movie: {
        id: movie.id,
        title: movie.title,
        poster: movie.poster_path,
        year: movie.release_date?.split("-")[0],
      },
      recipe: {
        id: recipe.idMeal,
        name: recipe.strMeal,
        image: recipe.strMealThumb,
        cuisine: recipe.strArea,
      },
    };

    setSavedPairings((prev) => [...prev, newPairing]);

    setSavedNotification({ movie: movie.title, recipe: recipe.strMeal });
    setShowConfetti(true);
    setNotificationClosing(false);

    setTimeout(() => setShowConfetti(false), 2500);
    setTimeout(() => {
      setNotificationClosing(true);
      setTimeout(() => {
        setSavedNotification(null);
        setNotificationClosing(false);
      }, 300);
    }, 2500);
  };

  // remove a saved pairing
  const handleRemovePairing = (id) => {
    setSavedPairings((prev) => prev.filter((p) => p.id !== id));
  };

  // open invite modal
  const handlePlanNight = (pairing) => {
    setInvitePairing(pairing);
    setShowInviteModal(true);
  };

  // trigger share confetti
  const handleShareConfetti = () => {
    setShareConfetti(true);
    setTimeout(() => setShareConfetti(false), 2000);
  };

  // nav button hover handlers
  const handleNavMouseEnter = (e, tab) => {
    if (activeTab !== tab) {
      e.currentTarget.style.borderColor = "#c8ee45";
      e.currentTarget.style.color = "#c8ee45";
    }
  };

  const handleNavMouseLeave = (e, tab) => {
    if (activeTab !== tab) {
      e.currentTarget.style.borderColor = "#2a2a35";
      e.currentTarget.style.color = "#808080";
    }
  };

  // hover handlers for load more button
  const handleLoadMoreMouseEnter = (e) => {
    e.currentTarget.style.background = "#d4f455";
    e.currentTarget.style.transform = "translateY(-2px)";
  };

  const handleLoadMoreMouseLeave = (e) => {
    e.currentTarget.style.background = "#c8ee45";
    e.currentTarget.style.transform = "translateY(0)";
  };

  // hover handlers for featured cards
  const handleFeaturedMouseEnter = (e) => {
    e.currentTarget.style.transform = "translateY(-8px)";
    const poster = e.currentTarget.querySelector("img");
    if (poster) {
      poster.style.borderColor = "#c8ee45";
      poster.style.boxShadow = "0 8px 32px rgba(200, 238, 69, 0.3)";
    }
  };

  const handleFeaturedMouseLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    const poster = e.currentTarget.querySelector("img");
    if (poster) {
      poster.style.borderColor = "transparent";
      poster.style.boxShadow = "none";
    }
  };

  // check if we should show featured section (no search results, no selected movie)
  const showFeatured = !selectedMovie && movies.length === 0 && !isLoading;

  return (
    <div style={styles.container}>
      {/* inject global styles */}
      <style>{globalStyles}</style>

      {/* header */}
      <Header />

      {/* navigation tabs */}
      <nav style={styles.nav}>
        <button
          style={{
            ...styles.navButton,
            ...(activeTab === "discover" ? styles.navButtonActive : {}),
          }}
          onClick={() => setActiveTab("discover")}
          onMouseEnter={(e) => handleNavMouseEnter(e, "discover")}
          onMouseLeave={(e) => handleNavMouseLeave(e, "discover")}
        >
          Discover
        </button>
        <button
          style={{
            ...styles.navButton,
            ...(activeTab === "saved" ? styles.navButtonActive : {}),
          }}
          onClick={() => setActiveTab("saved")}
          onMouseEnter={(e) => handleNavMouseEnter(e, "saved")}
          onMouseLeave={(e) => handleNavMouseLeave(e, "saved")}
        >
          Saved ({savedPairings.length})
        </button>
      </nav>

      {/* main content */}
      {activeTab === "discover" ? (
        <main style={styles.main}>
          {/* search bar */}
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onSearch={handleSearch}
            onSearchWithQuery={handleSearchWithQuery}
          />

          {/* featured movies section - only show when no results */}
          {showFeatured && (
            <section style={styles.featuredSection}>
              <h3 style={styles.featuredTitle}>Popular Picks</h3>
              <p style={styles.featuredSubtitle}>
                Click a movie to get started
              </p>
              <div style={styles.featuredGrid}>
                {FEATURED_MOVIES.map((movie) => (
                  <div
                    key={movie.id}
                    style={styles.featuredCard}
                    onClick={() => handleFeaturedClick(movie)}
                    onMouseEnter={handleFeaturedMouseEnter}
                    onMouseLeave={handleFeaturedMouseLeave}
                  >
                    <img
                      src={getPosterUrl(movie.poster)}
                      alt={movie.title}
                      style={styles.featuredPoster}
                    />
                    <p style={styles.featuredMovieTitle}>{movie.title}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* loading state */}
          {isLoading && (
            <div style={styles.loading}>
              <div style={styles.loadingContent}>
                <div style={styles.spinner}></div>
                <p style={styles.loadingText}>
                  {selectedMovie
                    ? "Finding perfect recipes"
                    : "Searching movies"}
                  {ellipsis}
                </p>
              </div>
            </div>
          )}

          {/* movie search results */}
          {!selectedMovie && movies.length > 0 && !isLoading && (
            <section style={styles.section}>
              <h2 style={styles.sectionTitle}>Pick Your Movie</h2>
              <div style={styles.moviesGrid}>
                {movies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onClick={handleMovieSelect}
                  />
                ))}
              </div>

              {/* load more button */}
              {allResults.length > visibleCount && (
                <div style={styles.loadMoreContainer}>
                  <button
                    style={styles.loadMoreButton}
                    onClick={handleLoadMore}
                    onMouseEnter={handleLoadMoreMouseEnter}
                    onMouseLeave={handleLoadMoreMouseLeave}
                  >
                    Load More ({allResults.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </section>
          )}

          {/* selected movie with recipes */}
          {selectedMovie && !isLoading && (
            <>
              <MovieDetail
                movie={selectedMovie}
                movieDetails={movieDetails}
                onBack={handleBack}
              />

              {/* recipe recommendations */}
              {recipes.length > 0 && (
                <section>
                  <h3 style={styles.recipesTitle}>Recommended Recipes</h3>
                  <div style={styles.recipesGrid}>
                    {recipes.map((recipe) => (
                      <RecipeCard
                        key={recipe.idMeal}
                        recipe={recipe}
                        movie={selectedMovie}
                        onSavePairing={handleSavePairing}
                      />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </main>
      ) : (
        <main style={styles.main}>
          <SavedPairings
            pairings={savedPairings}
            onPlanNight={handlePlanNight}
            onRemove={handleRemovePairing}
            onDiscover={() => setActiveTab("discover")}
          />
        </main>
      )}

      {/* invite modal */}
      {showInviteModal && invitePairing && (
        <InviteModal
          pairing={invitePairing}
          onClose={() => setShowInviteModal(false)}
          onShareConfetti={handleShareConfetti}
        />
      )}

      {/* confetti effects */}
      <GoldConfetti show={showConfetti} />
      <LoadConfetti show={loadConfetti} />
      <ShareConfetti show={shareConfetti} />
      <SaveNotification
        notification={savedNotification}
        isClosing={notificationClosing}
      />

      {/* footer */}
      <footer style={styles.footer}>
        <p>Movie Night Bites — INFO 253A Group Project</p>
      </footer>
    </div>
  );
}

export default App;

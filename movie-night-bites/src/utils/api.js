// api.js - handles all external api calls

// replace with your tmdb api key from https://www.themoviedb.org/settings/api
const TMDB_API_KEY = "0cf7be8f19fdce45a8a63b1529b3afe1";

// smart search - searches movies, actors, and studios with pagination
export const searchMovies = async (query) => {
  let allMovies = [];

  // 1. search movies by title (first 2 pages)
  for (let page = 1; page <= 2; page++) {
    const movieResponse = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(
        query
      )}&page=${page}`
    );
    const movieData = await movieResponse.json();
    if (movieData.results) {
      allMovies.push(...movieData.results);
    }
  }

  // 2. search for actors and get their movies
  const personResponse = await fetch(
    `https://api.themoviedb.org/3/search/person?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  const personData = await personResponse.json();

  if (personData.results && personData.results.length > 0) {
    // get movies from top 3 matching actors
    for (const person of personData.results.slice(0, 3)) {
      const creditsResponse = await fetch(
        `https://api.themoviedb.org/3/person/${person.id}/movie_credits?api_key=${TMDB_API_KEY}`
      );
      const creditsData = await creditsResponse.json();
      if (creditsData.cast) {
        // get their top movies sorted by popularity
        const topMovies = creditsData.cast
          .sort((a, b) => b.popularity - a.popularity)
          .slice(0, 20);
        allMovies.push(...topMovies);
      }
    }
  }

  // 3. search for studios/companies and get their movies (multiple pages)
  const companyResponse = await fetch(
    `https://api.themoviedb.org/3/search/company?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  const companyData = await companyResponse.json();

  if (companyData.results && companyData.results.length > 0) {
    // get movies from top matching studio (fetch 3 pages = up to 60 movies)
    const company = companyData.results[0];
    for (let page = 1; page <= 3; page++) {
      const companyMoviesResponse = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_API_KEY}&with_companies=${company.id}&sort_by=popularity.desc&page=${page}`
      );
      const companyMoviesData = await companyMoviesResponse.json();
      if (companyMoviesData.results) {
        allMovies.push(...companyMoviesData.results);
      }
    }
  }

  // remove duplicates by movie id
  const uniqueMovies = [];
  const seenIds = new Set();
  for (const movie of allMovies) {
    if (!seenIds.has(movie.id)) {
      seenIds.add(movie.id);
      uniqueMovies.push(movie);
    }
  }

  // sort by popularity and return results
  return uniqueMovies.sort((a, b) => b.popularity - a.popularity);
};

// fetch movie details (runtime, studio, rating, and all other info)
export const fetchMovieDetails = async (movieId) => {
  const response = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}`
  );
  const data = await response.json();

  // return all movie data plus formatted studio
  return {
    ...data,
    studio: data.production_companies?.[0]?.name,
  };
};

// fetch recipes by cuisine from themealdb
export const fetchRecipesByCuisine = async (cuisine) => {
  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${cuisine}`
  );
  const data = await response.json();
  return data.meals || [];
};

// fetch detailed recipe info
export const fetchRecipeDetails = async (mealId) => {
  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
  );
  const data = await response.json();
  return data.meals?.[0] || null;
};

// get poster url from tmdb
export const getPosterUrl = (path, size = "w300") => {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

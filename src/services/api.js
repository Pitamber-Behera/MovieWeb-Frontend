//api.js

//const API_KEY = "e9a9f0b1ba36a10a2e49868df004d1d3";
const API_KEY = "e9a9f0b1ba36a10a2e49868df004d1d3";
const BASE_URL = "https://api.themoviedb.org/3";


export const getPopularMovies = async (page = 1) => {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`
  );
  const data = await response.json();
  return data;
};

export const getMovieTrailer = async (movieId) => {
  const response = await fetch(
    `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`
  );
  const data = await response.json();

  // Find YouTube trailer
  return data.results.find(
    (video) => video.site === "YouTube" && video.type === "Trailer"
  );
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  const data = await response.json();
  return data.results;
};
export const getMoviesByRegion = async (language = "en", page = 1) => {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_original_language=${language}&page=${page}`
  );
  const data = await response.json();
  console.log(data+"+++++++++++++++++");
  return data;
};

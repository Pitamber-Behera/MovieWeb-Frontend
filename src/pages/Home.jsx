import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import {
  searchMovies,
  getPopularMovies,
  getMovieTrailer,
  getMoviesByRegion,
} from "../services/api";

import "../css/Home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [trailerKey, setTrailerKey] = useState(null);
  const [category, setCategory] = useState("ALL");

  useEffect(() => {
    loadPopularMovies(1);
  }, []);

  const loadPopularMovies = async (pageNumber) => {
    try {
      setLoading(true);
      const data = await getPopularMovies(pageNumber);

      setMovies((prev) =>
        pageNumber === 1 ? data.results : [...prev, ...data.results]
      );
    } catch (err) {
      console.log(err);
      setError("Failed to load movies...");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      setLoading(true);
      setPage(1);

      const data = await searchMovies(searchQuery, 1);
      setMovies(data.results);
      setError(null);
    } catch (err) {
      console.log(err);
      setError("Failed to search movies...");
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);

    if (searchQuery) {
      searchMovies(searchQuery, nextPage).then((data) => {
        setMovies((prev) => [...prev, ...data.results]);
      });
    } else if (category === "HOLLYWOOD") {
      getMoviesByRegion("en", nextPage).then((data) => {
        setMovies((prev) => [...prev, ...data.results]);
      });
    } else if (category === "BOLLYWOOD") {
      getMoviesByRegion("hi", nextPage).then((data) => {
        setMovies((prev) => [...prev, ...data.results]);
      });
    } else {
      loadPopularMovies(nextPage);
    }
  };

  const handleMovieClick = async (movieId) => {
    try {
      const trailer = await getMovieTrailer(movieId);

      if (trailer) {
        setTrailerKey(trailer.key);
      } else {
        alert("Trailer not available");
      }
    } catch (err) {
      console.log(err);
    }
  };
  const handleCategoryClick = async (type) => {
    setCategory(type);
    setPage(1);
    setSearchQuery("");

    setLoading(true);

    let data;
    if (type === "HOLLYWOOD") {
      data = await getMoviesByRegion("en", 1);
    } else if (type === "BOLLYWOOD") {
      data = await getMoviesByRegion("hi", 1);
    } else {
      data = await getPopularMovies(1);
    }

    setMovies(data.results);
    setLoading(false);
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
        <div className="category-filter">
          <button
            className={category === "ALL" ? "active" : ""}
            onClick={() => handleCategoryClick("ALL")}
          >
            All
          </button>

          <button
            className={category === "HOLLYWOOD" ? "active" : ""}
            onClick={() => handleCategoryClick("HOLLYWOOD")}
          >
            Hollywood
          </button>

          <button
            className={category === "BOLLYWOOD" ? "active" : ""}
            onClick={() => handleCategoryClick("BOLLYWOOD")}
          >
            Bollywood
          </button>
        </div>
      </form>

      {error && <div className="error-message">{error}</div>}

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} onClick={handleMovieClick} />
        ))}
      </div>

      <div style={{ textAlign: "center", margin: "20px" }}>
        <button onClick={loadMore} disabled={loading}>
          {loading ? "Loading..." : "Load More"}
        </button>
      </div>
      {trailerKey && (
        <div className="trailer-modal">
          <div className="trailer-content">
            <button onClick={() => setTrailerKey(null)}>❌</button>

            <iframe
              width="100%"
              height="400"
              src={`https://www.youtube.com/embed/${trailerKey}`}
              title="Movie Trailer"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;

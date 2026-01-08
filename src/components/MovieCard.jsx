import "../css/MovieCard.css";

export function MovieCard({ movie, onClick }) {
  function onFavoriteClick(e) {
    e.stopPropagation(); // prevent trailer opening
    alert("clicked");
  }

  return (
    <div className="movie-card" onClick={() => onClick(movie.id)}>
      <div className="movie-poster">
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : "/no-image.png"
          }
          alt={movie.title}
        />

        <div className="movie-overlay">
          <button className="favorite-btn" onClick={onFavoriteClick}>
            ❤️
          </button>
        </div>
      </div>

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date}</p>
      </div>
    </div>
  );
}

export default MovieCard;

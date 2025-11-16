import { useEffect, useState } from "react";
import { getMovieDetails } from "../api";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const [favMovies, setFavMovies] = useState([]);

  useEffect(() => {
    async function loadFavorites() {
      let ids = JSON.parse(localStorage.getItem("favorites")) || [];
      let details = [];

      for (let id of ids) {
        const movie = await getMovieDetails(id);
        details.push(movie);
      }

      setFavMovies(details);
    }

    loadFavorites();
  }, []);

  return (
    <div className="container">
      <h1>My Favorites</h1>

      <div className="grid">
        {favMovies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

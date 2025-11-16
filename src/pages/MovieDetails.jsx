import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../api";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetails(id).then((data) => setMovie(data));
  }, [id]);

  if (!movie) return <p style={{ padding: 20 }}>Loading...</p>;

  function addToFav() {
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!favs.includes(id)) {
      favs.push(id);
      localStorage.setItem("favorites", JSON.stringify(favs));
      alert("Added to favorites!");
    }
  }

  return (
    <div className="container">
      <h1>{movie.Title}</h1>
      <img src={movie.Poster} style={{ width: "250px", borderRadius: "10px" }} />

      <p><strong>Genre:</strong> {movie.Genre}</p>
      <p><strong>Plot:</strong> {movie.Plot}</p>
      <p><strong>Actors:</strong> {movie.Actors}</p>
      <p><strong>Released:</strong> {movie.Released}</p>

      <button onClick={addToFav} style={{ padding: "10px 20px", marginTop: "10px" }}>
        Add to Favorites
      </button>
    </div>
  );
}

import { useState } from "react";
import { searchMovies } from "../api";
import MovieCard from "../components/MovieCard";

export default function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  async function search() {
    if (query.trim() === "") return;
    const results = await searchMovies(query);
    setMovies(results);
  }

  return (
    <div className="container">
      <h1>Movie Search</h1>

      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "10px", width: "70%", marginRight: "10px" }}
      />

      <button onClick={search} style={{ padding: "10px 20px" }}>Search</button>

      <div className="grid" style={{ marginTop: "20px" }}>
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

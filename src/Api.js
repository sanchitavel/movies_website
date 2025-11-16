import axios from "axios";

const API_KEY = "a70b0a6f";

export const searchMovies = async (query) => {
  const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
  return res.data.Search || [];
};

export const getMovieDetails = async (id) => {
  const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`);
  return res.data;
};

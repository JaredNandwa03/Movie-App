const API_KEY = "5721ad285a671dc18840930fef47677f";
const API_BASE = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
    const response = await fetch(`${API_BASE}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json();
    return data.results;
}
export const SearchMovies = async (query) => {
    const response = await fetch(`${API_BASE}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.results;
}

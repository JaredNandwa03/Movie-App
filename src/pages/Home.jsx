import MovieCard from "../components/MovieCard";
import {useState, useEffect} from "react";
import {SearchMovies, getPopularMovies} from "../services/api";
import '../css/Home.css'

const Home = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const LoadPopularMovies = async () => {
            try {
                const PopularMovies = await getPopularMovies();
                setMovies(PopularMovies);
            } catch (err) {
                setError("Failed to load popular movies");
                console.log(err);
            }
            finally {
                setLoading(false);
            }
        };
        LoadPopularMovies();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;
        if (loading) return;
        setLoading(true)
        try {
            const SearchResults = await SearchMovies(searchQuery);
            setMovies(SearchResults);
            setError(null);
        }
        catch (err) {
            setError("Failed to search movies");
            console.log(err);
        }
        finally {
            setLoading(false);
        }
        
    };

    return (
    <div className="home">
       <form onSubmit={handleSearch} className="search-form">
        <input 
          type="text" 
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          />
        <button type="submit" className="search-button">Search</button>
       </form>

        {error && <div className="error">{error}</div>}

        {loading ? (
            <div className="loading">Loading....</div>
        ) : (
            <div className="movies-grid">
            {movies.map((movie) => (
                <MovieCard movie={movie} key={movie.id} />
            ))}
        </div>
        )}
    </div>
    );
};
export default Home;
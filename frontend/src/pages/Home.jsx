import MovieCard from '../components/MovieCards';
import { useState, useEffect } from 'react';
import '../css/Home.css';
import { searchMovies, getPopularMovies } from '../services/api';



function Home() {
    const [searchquery, setsearchquery] = useState('');
    const [movies, setmovies] = useState([]);
    const [error, seterror] = useState(null);
    const [loading, setloading] = useState(true);
    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularmovies = await getPopularMovies();
                setmovies(popularmovies);
            }
            catch (error) {
                console.log(error);
                seterror('Failed to fetch popular movies');
            }
            finally {
                setloading(false);
            }

        };
        loadPopularMovies();
    }, []);
    const handlesearch = async (e) => {
        e.preventDefault();
        if (!searchquery.trim()) return;
        if (loading) return;
        setloading(true);
        try {
            const searchresults= await searchMovies(searchquery);
            setmovies(searchresults);
            seterror(null);
        }
        catch (error) {
            console.log(error);
            seterror('Failed to search movies');
        }finally {
            setloading(false);
        }
    }
    return (
        <div className='home'>
            <form onSubmit={handlesearch} className='search-form'>
                <input type='text' placeholder='search for movies....' className='search-input' value={searchquery}
                    onChange={(e) => setsearchquery(e.target.value)} />
                <button type='submit' className='search-button'>Search</button>
            </form>
            {error && <div className='error-message'>{error}</div>}
            {loading ? <div className='loading'>Loading...</div> : 
            <div className='movies-grid'>
                {movies.map((movie) => (<MovieCard movie={movie} key={movie.id} />))}

            </div>
            }


        </div>
    )
}
export default Home;
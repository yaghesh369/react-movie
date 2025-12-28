import React from 'react'
import '../css/MovieCard.css'
import { useMovieContext } from '../contexts/MovieContext'
const MovieCards = ({movie}) => {
    const {addtoFavorites,removeFromFavorites,isfavorites}=useMovieContext();
    const favorite=isfavorites(movie.id)
    function onfavoriteclick(e){
        e.preventDefault();
        if (favorite)removeFromFavorites(movie.id);
        else addtoFavorites(movie);
    }

  return (
    <div className='movie-card'>
        <div className='movie-poster'>
            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title}/>
            <div className="movie-overlay">
                <button className={`favorite-btn ${favorite? 'active' : ""}`} onClick={onfavoriteclick}>
                     ♥
                </button>
            </div>
        </div>
        <div className='movie-info'>
            <h3>{movie.title}</h3>
            <p>{movie.release_date?.split('-')[0]}</p>

        </div>

    </div>
  )
}

export default MovieCards
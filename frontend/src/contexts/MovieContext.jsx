import { createContext,useContext,useState,useEffect } from "react";
const MovieContext=createContext();
export const useMovieContext=()=>useContext(MovieContext);
export const MovieProvider=({children})=>{

    const [favorites,setFavorites]=useState([])
    useEffect(()=>{
        const storedfavs=localStorage.getItem('favorites');
        if (storedfavs){
            setFavorites(JSON.parse(storedfavs));
        }
    },[])
    useEffect(()=>{
        localStorage.setItem('favorites',JSON.stringify(favorites));
    },[favorites])

    const addtoFavorites=(movie)=>{
        setFavorites((prev)=>[...prev,movie]);
    }
    const removeFromFavorites=(movieID)=>{
        setFavorites(prev=>prev.filter((movie)=>movie.id!==movieID))
    }
    const isfavorites=(movieId)=>{
        return favorites.some((movie)=>movie.id===movieId);
    }
    const value={
        favorites,
        addtoFavorites,
        removeFromFavorites,
        isfavorites
    }
    return (
        <MovieContext.Provider value={value}>
            {children}
        </MovieContext.Provider>
    )
}
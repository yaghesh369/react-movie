const API_KEY="2b4249dd96c22e019503f2da2a5c76ca";
const Base_URL="https://api.themoviedb.org/3";

export const getPopularMovies =async()=>{
    const response= await fetch(`${Base_URL}/movie/popular?api_key=${API_KEY}`);
    const data= await response.json();
    return data.results;
}

export const searchMovies =async(query)=>{
    const response= await fetch(`${Base_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
    const data= await response.json();
    return data.results;
}
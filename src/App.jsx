import React,{useState,useEffect} from 'react'
import Search from './components/Search.jsx'
import Spinner from './components/Spinner.jsx';
import MovieCard from './components/MovieCard.jsx';
import { useDebounce } from 'use-debounce';

const API_BASE_URL = 'https://api.themoviedb.org/3';

const ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN;



const API_OPTIONS ={
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${ACCESS_TOKEN}`
  }
}
export default function App(){

    const [searchTerm, setSearchTerm] = useState('');
    const [errorMessage,setErrorMessage] = useState('');
    const [moviesList, setMoviesList] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    
    const [debounceSearchTerm] = useDebounce(searchTerm, 1000)

   

    const fetchMovies = async (query='')=>{
      setIsLoading(true)
      setErrorMessage('')

      try{
        const endpoint = query 
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}&language=en-US&page=1` 
        :`${API_BASE_URL}/movie/top_rated?language=en-US&page=1`;
        const response = await fetch(endpoint, API_OPTIONS)
       

        if(!response.ok) throw new Error('failled to fetch movies');

        const data = await response.json();

        console.log(data)
        setMoviesList(data.results)
        
       if(data.response === 'false'){
        setErrorMessage(data.Error || 'Failled to fetch Movies')
        setMoviesList([])
        return;
       }
       


      } catch(error){
        console.error(`Error fetching Movies: ${error}`)
        setErrorMessage('Error Fetching Movies please try again later')

      }
      finally{
        setIsLoading(false)
      }
    }



    useEffect(()=>{
      fetchMovies(debounceSearchTerm);
     
    },[debounceSearchTerm])

  return(

  
     <main>
      <div className="pattern"/>

      <div className="wrapper">
         <header>
          <img src="/hero.png" alt="Hero banner"></img>
          <h1>Find <span className="text-gradient">Movies</span> you'll Enjoy without a hustle</h1>
           <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
           
         </header>
        
        <section className='all-movies'>
          <h2>All Movies</h2>

          {isLoading ? (
            <Spinner/>
          ): errorMessage ? (
            <p className='text-red-500'>{errorMessage}</p>
          ) : (
            <ul>
             { moviesList.map(movie => <MovieCard key={movie.id} movie={movie}/>
              )}
            </ul>
          ) }

        </section>
      </div>

     </main>
  )
}
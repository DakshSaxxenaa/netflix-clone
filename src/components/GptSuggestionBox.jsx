import React from 'react'
import { useSelector } from 'react-redux'
import MovieList from './MovieList';
const GptSuggestionBox = () => {

  const movies = useSelector((store) => store.gpt.searchedMovies);
  if (!movies || movies.length === 0) return null;

  return (
    <div className='mt-10 py-2 text-center backdrop-brightness-35 rounded-lg w-[90%] mx-auto'>
        <MovieList title="Suggestions" movies={movies} />
    </div>
  )
}

export default GptSuggestionBox
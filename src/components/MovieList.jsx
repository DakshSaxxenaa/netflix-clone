import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  if (!movies) return;
  
  return (
    
    <div>
      <div className="relative z-20 flex flex-col overflow-x-scroll w-[95%] mx-auto mb-5 overflow-y-hidden">
        <h2 className="text-white lg:text-xl mb-4 absolute">{title}</h2>
        <div className="flex mt-7 lg:mt-10">
          {movies.map((movie) => (
            <MovieCard key={movie.id} posterPath={movie.poster_path} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieList;

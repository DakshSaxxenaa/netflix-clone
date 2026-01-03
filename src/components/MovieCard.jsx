import React from "react";
import { IMAGE_BASE_URL } from "../utils/constants";

const MovieCard = ({ posterPath }) => {
  return (
    <div
      className=" w-36 lg:w-44 shrink-0 mr-3 transition-transform duration-300 ease-out
                hover:scale-105"
    >
      <img
        className="w-full rounded-lg "
        src={IMAGE_BASE_URL + posterPath}
        alt="movie poster"
      />
    </div>
  );
};

export default MovieCard;

import React from "react";
import { BG_IMAGE_URL } from "../utils/constants";
import GptSearchBar from "./GptSearchBar";
import GptSuggestionBox from "./GptSuggestionBox";

const GptSearch = () => {
  return (
    <div
      className="bg-cover bg-center h-screen bg-no-repeat pt-25 "
      style={{
        backgroundImage: BG_IMAGE_URL,
      }}
    >
        
      <GptSearchBar/>
      <GptSuggestionBox/>
    </div>
  );
};

export default GptSearch;

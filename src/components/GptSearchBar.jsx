import React, { useRef, useState } from "react";
import { lang } from "../utils/languageConstants";
import { useDispatch, useSelector } from "react-redux";
import { GENRE_MAP, REGION_MAP, LANGUAGE_MAP, CERTIFICATION_MAP } from "../utils/filmKeywords";
import { API_OPTIONS } from "../utils/constants";
import { setSearchedMovies } from "../utils/gptSlice";

const GptSearchBar = () => {
  const [isEmpty, setIsEmpty] = useState(true)
  const langConfig = useSelector((store) => store.langConfig.selectedLang);
  const search = useRef(null);
  const dispatch = useDispatch();
  const extractFilters = (text) => {
    const words = text.toLowerCase().split(/\s+/);

    const filters = {
      genres: new Set(),
      region: null,
      language: null,
      certification: null,
    };

    for (const word of words) {
      if (GENRE_MAP[word]) filters.genres.add(GENRE_MAP[word]);
      if (REGION_MAP[word]) filters.region = REGION_MAP[word];
      if (LANGUAGE_MAP[word]) filters.language = LANGUAGE_MAP[word];
      if (CERTIFICATION_MAP[word])
        filters.certification = CERTIFICATION_MAP[word];
    }

    return filters;
  };

  const buildParams = (filters) => {
    const params = new URLSearchParams({});

    if (filters.genres.size > 0)
      params.append("with_genres", [...filters.genres].join(","));

    if (filters.region) params.append("region", filters.region);

    if (filters.language)
      params.append("with_original_language", filters.language);

    if (filters.certification) {
      params.append("certification_country", filters.region || "US");
      params.append("certification.lte", filters.certification);
    }

    return params.toString();
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!search.current.value) {
      setIsEmpty(false);
      return;
    };

    setIsEmpty(true);
    const filters = extractFilters(search.current.value);
    const queryParams = buildParams(filters);
    

    const data = await fetch(`https://api.themoviedb.org/3/discover/movie?${queryParams}`, API_OPTIONS);

    const json = await data.json();
    

    // Dispatch the searched movies to the Redux store
    
    dispatch(setSearchedMovies(json.results));
    //  https://api.themoviedb.org/3/discover/movie?${query}
  };

  return (
    <div className="lg:mt-5 mt-20">
      <form className=" w-[90vw] lg:w-1/2 mx-auto px-2  grid grid-cols-12 gap-1 backdrop-brightness-35 rounded-lg">
        <input
          ref={search}
          className="my-2 py-2 bg-gray-300 rounded-lg col-span-9 px-3"
          type="text"
          placeholder={lang[langConfig].searchPlaceholder}
        />
        <button
          className="my-2 py-2 bg-red-700 rounded-lg text-white col-span-3"
          onClick={(e) => {
            handleSearch(e);
          }}
        >
          {lang[langConfig].searchName}
        </button>
      </form>

          { !isEmpty && <p className="text-center text-red-600 mt-2">Please enter a search query.</p> }

    </div>
  );
};

export default GptSearchBar;

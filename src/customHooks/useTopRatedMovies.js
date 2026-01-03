import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS, TOP_RATED_MOVIES_API } from "../utils/constants";
import { addTopRatedMovies } from "../utils/movieSlice";


const useTopRatedMovies = () => {

    const dispatch = useDispatch();
    const topRatedMovies = useSelector((store) => store.movies?.topRatedMovies);
    const fetchTopRatedMovies = async () =>{
        const data= await fetch(TOP_RATED_MOVIES_API,API_OPTIONS)
        const json = await data.json()

        if(!json) return;

        dispatch(addTopRatedMovies(json.results))
    }

    useEffect(() =>{
        !topRatedMovies && fetchTopRatedMovies();
    },[])
}

export default useTopRatedMovies;
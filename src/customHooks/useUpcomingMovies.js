import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { API_OPTIONS, UPCOMING_MOVIES_API } from '../utils/constants';
import { addUpcomingMovies } from '../utils/movieSlice';

const useUpcomingMovies = () => {
  
    const dispatch = useDispatch();
    const upcomingMovies = useSelector((store) => store.movies?.upcomingMovies);
    const fetchUpcomingMovies = async () =>{
        const data = await fetch(UPCOMING_MOVIES_API,API_OPTIONS);
        const json = await data.json(); 
        if(!json) return;
        dispatch(addUpcomingMovies(json.results))
    }

    useEffect(()=>{
        !upcomingMovies && fetchUpcomingMovies();

    },[])
}

export default useUpcomingMovies




// try to make a feature for api search as of chatgpt openai 
// make it responsive
// by defualt is for mobile
// sm is for tabs 
// md is for laptops/desktops
// lg is for larger screens
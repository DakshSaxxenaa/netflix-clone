export const LOGO = "https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-12-03/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8fb-7693-90ba-7a61d24a8837/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"

export const BG_IMAGE_URL = "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://assets.nflxext.com/ffe/siteui/vlv3/9ddb442a-aca7-4d85-9cd1-dbed62f18f26/web/IN-en-20251222-TRIFECTA-perspective_a882efaa-75c8-4143-9dc1-4f9932a791ac_large.jpg')"

export const BG_IMAGE = "https://assets.nflxext.com/ffe/siteui/vlv3/9ddb442a-aca7-4d85-9cd1-dbed62f18f26/web/IN-en-20251222-TRIFECTA-perspective_a882efaa-75c8-4143-9dc1-4f9932a791ac_large.jpg"



const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer ' + TMDB_API_KEY,
  }
};

export const NOW_PLAYING_API = 'https://api.themoviedb.org/3/movie/now_playing?page=1';

export const POPULAR_MOVIES_API = "https://api.themoviedb.org/3/movie/popular?page=1";

export const TOP_RATED_MOVIES_API = 'https://api.themoviedb.org/3/movie/top_rated?page=1';

export const UPCOMING_MOVIES_API = 'https://api.themoviedb.org/3/movie/upcoming?page=1';

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';


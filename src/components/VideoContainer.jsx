import { useSelector } from "react-redux";
import useMovieTrailer from "../customHooks/useMovieTrailer";

const VideoContainer = ({ movieId }) => {
  const trailerVideo = useSelector((store) => store.movies?.trailerVideo);

  useMovieTrailer(movieId);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <iframe
        className="w-full aspect-video mx-auto opacity-90 mt-15  lg:-mt-27 "
        src={
          "https://www.youtube.com/embed/" +
          trailerVideo?.key +
          "?autoplay=1&controls=0&rel=0&mute=1&loop=1&playlist=" +
          trailerVideo?.key
        }
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
      ></iframe>
      <div
        className="absolute inset-0 z-10 bg-linear-to-r from-black/50  w-[99vw] aspect-video mt-15  lg:-mt-27 " 
      ></div>

      <div class="absolute inset-0 z-20"></div>
    </div>
  );
};

export default VideoContainer;

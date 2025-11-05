import { useState } from "react";
import { useLocation } from "react-router-dom";
import YouTube from "react-youtube";

let SpecificMovie = () => {
  let location = useLocation();
  let movie = location.state;
  const opts = {
      height: '390',
      width: '640',
      playerVars: {
        // https://developers.google.com/youtube/player_parameters
        autoplay: 1,
      },
    };

    let [trailer,setTrailer]=useState("");
    function getTrailer(id){
        // console.log(id);
        // fetch(`http://api.themoviedb.org/3/movie/${id}/videos?api_key=43d06984af2fec79e1ef5baa3b7a851a`)
        // .then(res=>res.json().then(data=>setTrailer(data.results[0].key)))

        fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=43d06984af2fec79e1ef5baa3b7a851a`)
  .then(res => res.json())
  .then(data => {
      if (data.results?.length > 0) {
          setTrailer(data.results[0].key);
      } else {
          alert("Trailer not available");
      }
  })
  .catch(err => console.log(err));

    }
    // console.log(trailer);
    

  return (
    <div className="movie-page">
      <div className="movie-container">
        <div className="movie-poster">
          <img
            src={`https://image.tmdb.org/t/p/w500/${movie.poster_path || movie.backdrop_path}`}
            alt={movie.title || movie.name}
          />
        </div>

        <div className="movie-details">
          <h1 className="movie-title">{movie.title || movie.name}</h1>
          <p className="movie-overview">{movie.overview}</p>

          <p className="movie-rating">
            ⭐ Rating: {movie.vote_average} / 10
          </p>

          <p className="movie-release">
            📅 Release Date: {movie.release_date || movie.first_air_date}
          </p>

          <button className="back-btn" onClick={() => window.history.back()}>
            ← Back
          </button> <br />
          <button className="back-btn" onClick={()=>getTrailer(movie.id)}>Play Trailer</button>
          {trailer && <YouTube videoId={trailer} opts={opts}/>}
        </div>
      </div>
    </div>
  );
};

export default SpecificMovie
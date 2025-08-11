import React from "react";
import "./MovieList.css";

function MovieList({ movies }) {
  return (
    <>  
        <section className="container">
            <h1>Movie List Section</h1>
            {movies.map((movie,index)=>{
            return  <div key={index} className="card-container">
                <div className="movie-card">
                <div>
                    <img
                    width={100}
                    height={100}
                    src={movie.image}
                    alt="movie-image"
                    />
                </div>
                <div className="card-info">
                    <p>{movie.title}</p>
                    <p>Year: {movie.year}</p>
                    <p>Runtime: {movie.runtime}</p>
                    <p>
                    Genres: {movie.genres.map((g, i) => (
                        <span key={i} className="genre-tag">{g}</span>
                    ))}
                    </p>
                    <p>IMDB Rating:{movie.imdbRating}</p>
                    <p>IMDB Voting: {movie.imdbVotes}</p>
                </div>
                </div>
            </div>
            })}
        </section>
    </>
  );
}

export default MovieList;

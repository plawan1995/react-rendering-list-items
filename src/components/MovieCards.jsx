import movies from "../data/movies";

function MovieCards() {
  return (
    <div className="w-full flex flex-col items-center">
      {movies.map((movie) => {
        return (
          <div
            key={movie.title}
            className="w-[500px] h-[300px] bg-white rounded-[10px] my-[80px] shadow-lg"
          >
            <div className="flex py-[20px] px-[14px]">
              <img
                src={movie.image}
                alt={movie.title}
                className="size-[100px] object-cover rounded-[10px]"
              />
              <div className="pl-[19px] flex flex-col gap-4.5 text-black text-[17px] font-semibold">
                <p>Title: {movie.title}</p>
                <p>Year: {movie.year}</p>
                <p>Runtime: {movie.runtime}</p>
                <div className="flex">
                  <p>Genres:</p>
                  <div className="flex gap-2">
                    {movie.genres &&
                      movie.genres.map((g) => (
                        <span
                          key={g}
                          className="bg-[#EAAC99] rounded-[10px] px-2"
                        >
                          {g}
                        </span>
                      ))}
                  </div>
                </div>
                <p>IMDB Ratings: {movie.imdbRating}</p>
                <p>IMDB Votes: {movie.imdbVotes}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default MovieCards;

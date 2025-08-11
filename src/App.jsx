import "./App.css";
import MovieList from "./components/MovieList";
import Movie from "./data/movies"
import Teams from "./data/teams"
import TeamList from "./components/TeamList";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <MovieList movies={Movie}/>
      </section>
      <section className="team-list-section">
        <TeamList teams={Teams}/>
      </section>
    </div>
  );
}

export default App;

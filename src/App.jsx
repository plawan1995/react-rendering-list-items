import "./App.css";
import MovieCards from "./components/MovieCards";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        {/* Render Movie Lists Here */}
        <h1 className="text-[48px] font-bold text-center py-10">Movie List Section</h1>
        <MovieCards />
      </section>
    </div>
  );
}

export default App;

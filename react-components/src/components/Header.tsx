import MovieCard from "./MovieCard";

export default function Header() {
  return (
    <div>
      <h1>🎬 Movie App</h1>

      <MovieCard 
        title="Inception" 
        description="A mind-bending thriller" 
      />

      <MovieCard 
        title="Interstellar" 
        description="Space exploration journey" 
      />
      <MovieCard/>
    </div>
  );
}
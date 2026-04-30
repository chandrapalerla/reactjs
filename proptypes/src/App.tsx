import { useState } from 'react'
import MovieList from './components/MovieList'
import { mockMovies } from './data/mockMovies'
import './App.css'

function App() {
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null)

  const handleMovieSelect = (id: number) => {
    setSelectedMovieId(id)
    const movie = mockMovies.find((m) => m.id === id)
    if (movie) {
      alert(`You selected: ${movie.title}`)
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎬 Movie Browser</h1>
        <p>Browse a collection of top-rated movies</p>
      </header>

      {selectedMovieId && (
        <div className="selected-info">
          Selected Movie ID: {selectedMovieId}
        </div>
      )}

      <MovieList
        movies={mockMovies}
        title="Popular Movies"
        onMovieSelect={handleMovieSelect}
      />
    </div>
  )
}

export default App

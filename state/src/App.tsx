import { useState } from 'react'
import './App.css'

interface Movie {
  id: number
  title: string
  genre: string
  year: number
  rating: number
  description: string
  director: string
}

function App() {
  const [movies] = useState<Movie[]>([
    {
      id: 1,
      title: 'The Shawshank Redemption',
      genre: 'Drama',
      year: 1994,
      rating: 9.3,
      director: 'Frank Darabont',
      description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.'
    },
    {
      id: 2,
      title: 'The Dark Knight',
      genre: 'Action',
      year: 2008,
      rating: 9.0,
      director: 'Christopher Nolan',
      description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological tests.'
    },
    {
      id: 3,
      title: 'Inception',
      genre: 'Sci-Fi',
      year: 2010,
      rating: 8.8,
      director: 'Christopher Nolan',
      description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.'
    },
    {
      id: 4,
      title: 'Forrest Gump',
      genre: 'Drama',
      year: 1994,
      rating: 8.8,
      director: 'Robert Zemeckis',
      description: 'The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold as seen through the eyes of an Alabama man.'
    },
    {
      id: 5,
      title: 'Pulp Fiction',
      genre: 'Crime',
      year: 1994,
      rating: 8.9,
      director: 'Quentin Tarantino',
      description: 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.'
    }
  ])

  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)
  const [filterGenre, setFilterGenre] = useState<string>('All')

  const genres = ['All', ...new Set(movies.map(m => m.genre))]
  const filteredMovies = filterGenre === 'All' 
    ? movies 
    : movies.filter(m => m.genre === filterGenre)

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎬 Movie List</h1>
        <p>Browse your favorite movies</p>
      </header>

      <div className="filter-section">
        <label htmlFor="genre-filter">Filter by Genre: </label>
        <select 
          id="genre-filter"
          value={filterGenre} 
          onChange={(e) => setFilterGenre(e.target.value)}
          className="genre-filter"
        >
          {genres.map(genre => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>
      </div>

      <div className="content-wrapper">
        <div className="movies-list">
          <h2>Movies ({filteredMovies.length})</h2>
          <div className="movie-cards">
            {filteredMovies.map(movie => (
              <div 
                key={movie.id} 
                className={`movie-card ${selectedMovie?.id === movie.id ? 'active' : ''}`}
                onClick={() => setSelectedMovie(movie)}
              >
                <div className="movie-card-content">
                  <h3>{movie.title}</h3>
                  <p className="movie-year">{movie.year}</p>
                  <p className="movie-genre">{movie.genre}</p>
                  <p className="movie-rating">⭐ {movie.rating}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="movie-details">
          {selectedMovie ? (
            <div className="details-card">
              <h2>{selectedMovie.title}</h2>
              <div className="detail-item">
                <span className="label">Director:</span>
                <span className="value">{selectedMovie.director}</span>
              </div>
              <div className="detail-item">
                <span className="label">Genre:</span>
                <span className="value">{selectedMovie.genre}</span>
              </div>
              <div className="detail-item">
                <span className="label">Year:</span>
                <span className="value">{selectedMovie.year}</span>
              </div>
              <div className="detail-item">
                <span className="label">Rating:</span>
                <span className="value">⭐ {selectedMovie.rating}/10</span>
              </div>
              <div className="description-section">
                <h3>Description</h3>
                <p>{selectedMovie.description}</p>
              </div>
              <button 
                className="close-btn"
                onClick={() => setSelectedMovie(null)}
              >
                Close Details
              </button>
            </div>
          ) : (
            <div className="empty-state">
              <p>Select a movie to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App

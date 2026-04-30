import PropTypes from 'prop-types'
import MovieCard from './MovieCard'
import './MovieList.css'

interface Movie {
  id: number
  title: string
  year: number
  genre: string
  rating: number
  image: string
}

interface MovieListProps {
  movies: Movie[]
  title?: string
  onMovieSelect?: (id: number) => void
}

function MovieList({ movies, title = 'Movie List', onMovieSelect }: MovieListProps) {
  if (!movies || movies.length === 0) {
    return (
      <div className="movie-list-container">
        <h2>{title}</h2>
        <p className="no-movies">No movies available</p>
      </div>
    )
  }

  return (
    <div className="movie-list-container">
      <h2>{title}</h2>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onSelect={onMovieSelect}
          />
        ))}
      </div>
    </div>
  )
}

MovieList.propTypes = {
  movies: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
      year: PropTypes.number.isRequired,
      genre: PropTypes.string.isRequired,
      rating: PropTypes.number.isRequired,
      image: PropTypes.string.isRequired,
    })
  ).isRequired,
  title: PropTypes.string,
  onMovieSelect: PropTypes.func,
}

MovieList.defaultProps = {
  title: 'Movie List',
  onMovieSelect: undefined,
}

export default MovieList

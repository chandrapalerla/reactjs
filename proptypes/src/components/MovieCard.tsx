import PropTypes from 'prop-types'
import './MovieCard.css'

interface Movie {
  id: number
  title: string
  year: number
  genre: string
  rating: number
  image: string
}

interface MovieCardProps {
  movie: Movie
  onSelect?: (id: number) => void
}

function MovieCard({ movie, onSelect }: MovieCardProps) {
  return (
    <div className="movie-card" onClick={() => onSelect?.(movie.id)}>
      <img src={movie.image} alt={movie.title} className="movie-image" />
      <div className="movie-details">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-year">{movie.year}</p>
        <p className="movie-genre">{movie.genre}</p>
        <div className="movie-rating">
          <span className="rating-label">Rating:</span>
          <span className="rating-value">{movie.rating}/10</span>
        </div>
      </div>
    </div>
  )
}

MovieCard.propTypes = {
  movie: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    year: PropTypes.number.isRequired,
    genre: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
  onSelect: PropTypes.func,
}

MovieCard.defaultProps = {
  onSelect: undefined,
}

export default MovieCard

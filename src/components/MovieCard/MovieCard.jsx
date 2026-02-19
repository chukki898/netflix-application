import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './MovieCard.css'

const MovieCard = ({ movie }) => {
  const navigate = useNavigate()
  const [posterError, setPosterError] = useState(false)

  const handleClick = () => {
    if (movie.imdbID) {
      navigate(`/player/${movie.imdbID}`)
    }
  }

  const showPlaceholder = !movie.Poster || movie.Poster === 'N/A' || posterError

  return (
    <div className="movie-card" onClick={handleClick}>
      <div className="movie-card-image-wrapper">
        {showPlaceholder ? (
          <div className="movie-card-placeholder">
            <span className="movie-card-placeholder-icon">🎬</span>
            <span>{movie.Title || 'No Image'}</span>
          </div>
        ) : (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="movie-card-image"
            onError={() => setPosterError(true)}
          />
        )}
        <div className="movie-card-overlay">
          <div className="movie-card-info">
            <h3 className="movie-card-title">{movie.Title}</h3>
            {movie.Year && <p className="movie-card-year">{movie.Year}</p>}
            {movie.imdbRating && (
              <p className="movie-card-rating">⭐ {movie.imdbRating}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieCard

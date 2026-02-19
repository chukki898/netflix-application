import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { logout } from '../utils/auth'
import './Player.css'

const API_KEY = '2f6d2a08'
const BASE_URL = 'https://www.omdbapi.com/'

const Player = () => {
  const { imdbID } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [posterError, setPosterError] = useState(false)

  useEffect(() => {
    fetchMovieDetails()
  }, [imdbID])

  const fetchMovieDetails = async () => {
    setIsLoading(true)
    setError('')

    try {
      const response = await axios.get(BASE_URL, {
        params: {
          apikey: API_KEY,
          i: imdbID
        }
      })

      if (response.data.Response === 'True') {
        setMovie(response.data)
      } else {
        setError('Movie not found')
      }
    } catch (err) {
      setError('Error loading movie details')
      console.error('Error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleBack = () => {
    navigate('/home')
  }

  if (isLoading) {
    return (
      <div className="player-container">
        <nav className="navbar">
          <div className="navbar-content">
            <h1 className="navbar-logo">NetFlex</h1>
            <button className="logout-button" onClick={handleLogout}>
              Sign Out
            </button>
          </div>
        </nav>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading movie details...</p>
        </div>
      </div>
    )
  }

  if (error || !movie) {
    return (
      <div className="player-container">
        <nav className="navbar">
          <div className="navbar-content">
            <h1 className="navbar-logo">NetFlex</h1>
            <button className="logout-button" onClick={handleLogout}>
              Sign Out
            </button>
          </div>
        </nav>
        <div className="error-container">
          <p>{error || 'Movie not found'}</p>
          <button className="back-button" onClick={handleBack}>
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="player-container">
      <nav className="navbar">
        <div className="navbar-content">
          <h1 className="navbar-logo" onClick={handleBack} style={{ cursor: 'pointer' }}>
            NetFlex
          </h1>
          <button className="logout-button" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </nav>

      <div className="player-content">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>

        <div className="movie-details">
          <div className="movie-poster-section">
            {movie.Poster && movie.Poster !== 'N/A' && !posterError ? (
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="movie-poster"
                onError={() => setPosterError(true)}
              />
            ) : (
              <div className="movie-poster-placeholder">
                <span className="movie-poster-placeholder-icon">🎬</span>
                <span>{movie.Title || 'No Image Available'}</span>
              </div>
            )}
          </div>

          <div className="movie-info-section">
            <h1 className="movie-title">{movie.Title}</h1>

            <div className="movie-meta">
              {movie.Year && <span className="meta-item">📅 {movie.Year}</span>}
              {movie.Rated && <span className="meta-item">🎬 {movie.Rated}</span>}
              {movie.Runtime && <span className="meta-item">⏱️ {movie.Runtime}</span>}
              {movie.imdbRating && (
                <span className="meta-item rating">⭐ {movie.imdbRating}/10</span>
              )}
            </div>

            {movie.Genre && (
              <div className="movie-genres">
                {movie.Genre.split(',').map((genre, index) => (
                  <span key={index} className="genre-tag">
                    {genre.trim()}
                  </span>
                ))}
              </div>
            )}

            {movie.Plot && movie.Plot !== 'N/A' && (
              <div className="movie-plot">
                <h3>Plot</h3>
                <p>{movie.Plot}</p>
              </div>
            )}

            <div className="movie-details-grid">
              {movie.Director && movie.Director !== 'N/A' && (
                <div className="detail-item">
                  <strong>Director:</strong> {movie.Director}
                </div>
              )}
              {movie.Writer && movie.Writer !== 'N/A' && (
                <div className="detail-item">
                  <strong>Writer:</strong> {movie.Writer}
                </div>
              )}
              {movie.Actors && movie.Actors !== 'N/A' && (
                <div className="detail-item">
                  <strong>Cast:</strong> {movie.Actors}
                </div>
              )}
              {movie.Language && movie.Language !== 'N/A' && (
                <div className="detail-item">
                  <strong>Language:</strong> {movie.Language}
                </div>
              )}
              {movie.Country && movie.Country !== 'N/A' && (
                <div className="detail-item">
                  <strong>Country:</strong> {movie.Country}
                </div>
              )}
              {movie.Awards && movie.Awards !== 'N/A' && (
                <div className="detail-item">
                  <strong>Awards:</strong> {movie.Awards}
                </div>
              )}
            </div>

            {movie.imdbID && (
              <a
                href={`https://www.imdb.com/title/${movie.imdbID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="imdb-link"
              >
                View on IMDb →
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Player

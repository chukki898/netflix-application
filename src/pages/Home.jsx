import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import MovieCard from '../components/MovieCard/MovieCard'
import { logout } from '../utils/auth'
import './Home.css'

const API_KEY = '2f6d2a08'
const BASE_URL = 'https://www.omdbapi.com/'

const Home = ({ user }) => {
  const [movies, setMovies] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [heroMovie, setHeroMovie] = useState(null)
  const [heroPosterError, setHeroPosterError] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // Load popular movies on initial load
    loadPopularMovies()
  }, [])

  useEffect(() => {
    setHeroPosterError(false)
  }, [heroMovie])

  const loadPopularMovies = async () => {
    setIsLoading(true)
    setError('')
    
    try {
      // Search for popular movies
      const popularQueries = ['action', 'comedy', 'drama', 'thriller', 'horror']
      const randomQuery = popularQueries[Math.floor(Math.random() * popularQueries.length)]
      
      const response = await axios.get(BASE_URL, {
        params: {
          apikey: API_KEY,
          s: randomQuery,
          type: 'movie'
        }
      })

      if (response.data.Response === 'True') {
        const movieList = response.data.Search || []
        setMovies(movieList)
        
        // Set hero movie (first movie)
        if (movieList.length > 0) {
          const heroResponse = await axios.get(BASE_URL, {
            params: {
              apikey: API_KEY,
              i: movieList[0].imdbID
            }
          })
          if (heroResponse.data.Response === 'True') {
            setHeroMovie(heroResponse.data)
          }
        }
      } else {
        setError('Failed to load movies')
      }
    } catch (err) {
      setError('Error fetching movies. Please try again.')
      console.error('Error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    
    if (!searchQuery.trim()) {
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const response = await axios.get(BASE_URL, {
        params: {
          apikey: API_KEY,
          s: searchQuery,
          type: 'movie'
        }
      })

      if (response.data.Response === 'True') {
        setMovies(response.data.Search || [])
      } else {
        setError(response.data.Error || 'No movies found')
        setMovies([])
      }
    } catch (err) {
      setError('Error searching movies. Please try again.')
      console.error('Error:', err)
      setMovies([])
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleHeroClick = () => {
    if (heroMovie?.imdbID) {
      navigate(`/player/${heroMovie.imdbID}`)
    }
  }

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="navbar-content">
          <h1 className="navbar-logo">NetFlex</h1>
          <div className="navbar-right">
            <span className="navbar-user">Welcome, {user?.name || user?.email}</span>
            <button className="logout-button" onClick={handleLogout}>
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {heroMovie && (
        <div className="hero-section" onClick={handleHeroClick}>
          <div className="hero-backdrop">
            {heroMovie.Poster && heroMovie.Poster !== 'N/A' && !heroPosterError ? (
              <img
                src={heroMovie.Poster}
                alt={heroMovie.Title}
                className="hero-image"
                onError={() => setHeroPosterError(true)}
              />
            ) : (
              <div className="hero-placeholder">
                <span className="hero-placeholder-icon">🎬</span>
                <span className="hero-placeholder-title">{heroMovie.Title}</span>
              </div>
            )}
            <div className="hero-overlay"></div>
          </div>
          <div className="hero-content">
            <h1 className="hero-title">{heroMovie.Title}</h1>
            <div className="hero-info">
              {heroMovie.Year && <span className="hero-year">{heroMovie.Year}</span>}
              {heroMovie.imdbRating && (
                <span className="hero-rating">⭐ {heroMovie.imdbRating}</span>
              )}
              {heroMovie.Runtime && <span className="hero-runtime">{heroMovie.Runtime}</span>}
            </div>
            {heroMovie.Plot && (
              <p className="hero-plot">{heroMovie.Plot.substring(0, 150)}...</p>
            )}
            <button className="hero-play-button">▶ Play</button>
          </div>
        </div>
      )}

      {/* Search Section */}
      <div className="search-section">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search for movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button" disabled={isLoading}>
            {isLoading ? 'Searching...' : 'Search'}
          </button>
        </form>
        {error && <div className="error-message">{error}</div>}
      </div>

      {/* Movies Section */}
      <div className="movies-section">
        <h2 className="section-title">
          {searchQuery ? `Search Results for "${searchQuery}"` : 'Popular Movies'}
        </h2>
        
        {isLoading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading movies...</p>
          </div>
        ) : movies.length > 0 ? (
          <div className="movies-row">
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        ) : !error ? (
          <div className="no-movies">
            <p>No movies found. Try searching for something else.</p>
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default Home

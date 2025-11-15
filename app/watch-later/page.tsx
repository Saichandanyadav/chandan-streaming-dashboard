'use client'
import { useEffect, useState } from 'react'
import { Movie } from '../../types/movie'
import MovieRow from '../../components/MovieRow'

export default function WatchLaterPage() {
  const [movies, setMovies] = useState<Movie[]>([])

  const loadMovies = () => {
    const stored = JSON.parse(localStorage.getItem('watch_later') || '[]') as Movie[]
    setMovies(stored)
  }

  const clearHistory = () => {
    if (!confirm('Are you sure you want to clear your watch history?')) return
    localStorage.removeItem('watch_later')
    setMovies([])
  }

  useEffect(() => {
    loadMovies()
    const handleStorage = () => loadMovies()
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  if (movies.length === 0) {
    return (
      <div className="pt-28 text-center text-lg text-gray-400 dark:text-gray-500">
        No movies added to your watch list yet.
      </div>
    )
  }

  return (
    <main className="pt-24 space-y-10 px-4 md:px-12">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Watch Later</h1>
        <button
          onClick={clearHistory}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
        >
          Clear Watch History
        </button>
      </div>

      <MovieRow movies={movies} categoryTitle="" />
    </main>
  )
}

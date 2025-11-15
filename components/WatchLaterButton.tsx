'use client'
import { useState, useEffect } from 'react'
import { Movie } from '../types/movie'

export default function WatchLaterButton({ movie }: { movie: Movie }) {
  const [added, setAdded] = useState(false)

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('watch_later') || '[]') as Movie[]
    setAdded(stored.some(m => m.imdbID === movie.imdbID))
  }, [movie])

  const handleClick = () => {
    const stored = JSON.parse(localStorage.getItem('watch_later') || '[]') as Movie[]
    let updated: Movie[]
    if (stored.some(m => m.imdbID === movie.imdbID)) {
      updated = stored.filter(m => m.imdbID !== movie.imdbID)
      setAdded(false)
    } else {
      updated = [...stored, movie]
      setAdded(true)
    }
    localStorage.setItem('watch_later', JSON.stringify(updated))
    window.dispatchEvent(new Event('storage'))
  }

  return (
    <button
      onClick={handleClick}
      className={`mt-4 px-4 py-2 rounded-md font-semibold text-white ${added ? 'bg-red-500' : 'bg-blue-500'} hover:opacity-90 transition`}
    >
      {added ? 'Remove from Watch Later' : 'Add to Watch Later'}
    </button>
  )
}

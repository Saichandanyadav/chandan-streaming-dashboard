'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Movie } from '../types/movie'
import { useEffect, useState } from 'react'

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[], categoryTitle: string }) {
  const [fullMovies, setFullMovies] = useState<Movie[]>([])

  useEffect(() => {
    async function fetchFullMovies() {
      const promises = movies.map(async (m) => {
        if (m.imdbRating) return m
        try {
          const res = await fetch(`http://www.omdbapi.com/?apikey=${process.env.NEXT_PUBLIC_OMDB_API_KEY}&i=${m.imdbID}`)
          const data = await res.json()
          return data.Response === 'True' ? data : m
        } catch {
          return m
        }
      })
      const results = await Promise.all(promises)
      setFullMovies(results)
    }
    fetchFullMovies()
  }, [movies])

  return (
    <div className="space-y-3 w-full transition-colors">
      <h3 className="text-xl md:text-2xl font-semibold px-2 md:px-4 text-gray-900 dark:text-amber-300">{categoryTitle}</h3>
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide py-2 px-2 md:px-4">
        {fullMovies.map((movie, index) => {
          const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : '/placeholder.avif'
          return (
            <Link key={`${movie.imdbID}-${index}`} href={`/movie/${movie.imdbID}`}>
              <div className="relative w-[120px] sm:w-[140px] md:w-[160px] lg:w-[200px] h-[180px] sm:h-[200px] md:h-[240px] lg:h-[280px] flex-shrink-0 rounded-lg overflow-hidden hover:scale-105 transition-transform bg-gray-100 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-800">
                {poster && (
                  <Image
                    src={poster}
                    alt={movie.Title || 'Movie poster'}
                    fill
                    className="object-cover"
                  />
                )}
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent px-2 py-2 flex flex-col gap-1">
                  <span className="text-xs text-white truncate">{movie.Title}</span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
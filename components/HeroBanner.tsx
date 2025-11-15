'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Movie } from '../types/movie'
import { useEffect, useState } from 'react'

export default function HeroBanner({ movies }: { movies: Movie[] }) {
  const [movie, setMovie] = useState<Movie | null>(null)

  useEffect(() => {
    if (movies && movies.length > 0) {
      const randomIndex = Math.floor(Math.random() * movies.length)
      setMovie(movies[randomIndex])
    }
  }, [movies])

  if (!movie) return null

  return (
    <Link
      href={`/movie/${movie.imdbID}`}
      className="block relative h-[60vw] min-h-[200px] max-h-[430px] md:h-[400px] xl:h-[440px] w-full rounded-xl overflow-hidden mb-6 shadow"
    >
      <Image
        src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder.avif'}
        alt={movie.Title}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute bottom-0 left-0 bg-gradient-to-t from-neutral-900/80 via-neutral-800/40 to-transparent px-6 py-12 md:p-12 text-white w-full">
        <h2 className="text-2xl md:text-4xl font-bold">{movie.Title}</h2>
      </div>
    </Link>
  )
}

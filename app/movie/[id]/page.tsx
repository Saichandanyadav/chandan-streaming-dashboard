import { Movie } from '../../../types/movie'
import Image from 'next/image'
import WatchLaterButton from '../../../components/WatchLaterButton'

async function fetchMovie(id: string): Promise<Movie | null> {
  try {
    const res = await fetch(
      `http://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${id}&plot=full`,
      { next: { revalidate: 0 } }
    )
    const data = await res.json()
    if (data.Response === 'False') return null
    return data
  } catch {
    return null
  }
}

export default async function MoviePage({ params }: { params: { id: string } }) {
  const { id } = await params
  const movie = await fetchMovie(id)

  if (!movie) return <div className="pt-24 text-center text-lg">Movie not found</div>

  return (
    <div className="pt-24 px-4 md:px-16">
      <div className="flex flex-col md:flex-row gap-10">

        <div className="relative w-full md:w-1/3 h-[420px] md:h-[600px] rounded-xl overflow-hidden shadow-xl">
          <Image
            src={movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : '/placeholder.avif'}
            alt={movie.Title || 'Movie poster'}
            fill
            className="object-cover"
          />
        </div>

        <div className="flex-1 flex flex-col justify-center">

          <h1 className="text-4xl md:text-5xl font-extrabold text-neutral-900 dark:text-white leading-tight">
            {movie.Title}
          </h1>

          <p className="mt-4 text-neutral-700 dark:text-neutral-300 text-lg leading-relaxed">
            {movie.Plot}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-y-2 text-neutral-700 dark:text-neutral-400 text-base">
            <span className="font-semibold text-neutral-900 dark:text-neutral-200">Year</span>
            <span>{movie.Year}</span>
            <span className="font-semibold text-neutral-900 dark:text-neutral-200">Type</span>
            <span>{movie.Type}</span>
            {movie.imdbRating && (
              <>
                <span className="font-semibold text-neutral-900 dark:text-neutral-200">IMDB</span>
                <span>{movie.imdbRating}/10</span>
              </>
            )}
          </div>

          <div className="mt-8">
            <WatchLaterButton movie={movie} />
          </div>

        </div>
      </div>
    </div>
  )
}

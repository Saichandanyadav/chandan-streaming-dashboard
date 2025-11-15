import HeroBanner from '@/components/HeroBanner'
import LimitBanner from '@/components/LimitBanner'
import MovieRow from '@/components/MovieRow'
import { Movie } from '../types/movie'

const searchQueries = [
  'Avengers',
  'Batman',
  'Spiderman',
  'Avatar',
  'Inception',
  'Matrix',
  'Joker',
  'Interstellar',
  'Titanic',
  'Iron Man',
  'Guardians of the Galaxy',
  'Black Panther'
]

async function fetchMovies(search: string): Promise<{ movies: Movie[]; limit: boolean }> {
  const res = await fetch(`https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&s=${search}`, { cache: 'no-store' })
  const data = await res.json()
  const limit = data?.Error?.toLowerCase().includes('limit') || data?.Error === 'Request limit reached!'
  return { movies: data.Search || [], limit }
}

export default async function Home() {
  const results = await Promise.all(searchQueries.map(q => fetchMovies(q)))
  const limitExceeded = results.some(r => r.limit)
  const movieArrays = results.map(r => r.movies)
  const mergedMovies = movieArrays.flat().filter((v, i, a) => a.findIndex(m => m.imdbID === v.imdbID) === i)

  if (limitExceeded) {
    return (
      <main className="pt-24 text-black dark:text-white">
        <LimitBanner />
      </main>
    )
  }

  return (
    <main className="pt-24 space-y-10 text-black dark:text-white">
      {mergedMovies.length > 0 && <HeroBanner movies={mergedMovies} />}
      <MovieRow movies={mergedMovies.slice(0, 10)} categoryTitle="Popular & Trending" />
      <MovieRow movies={mergedMovies.slice(10, 20)} categoryTitle="Action & Adventure" />
      <MovieRow movies={mergedMovies.slice(20, 30)} categoryTitle="Top Picks" />
    </main>
  )
}

import HeroBanner from '@/components/HeroBanner'
import { Movie } from '../types/movie'
import MovieRow from '@/components/MovieRow'

const searchQueries = ['Avengers', 'Batman', 'Spiderman', 'Avatar', 'Inception', 'Matrix', 'Joker', 'Interstellar', 'Titanic', 'Iron Man', 'Guardians of the Galaxy', 'Black Panther']

async function fetchMovies(search: string): Promise<Movie[]> {
  const res = await fetch(`http://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&s=${search}`)
  const data = await res.json()
  return data.Search || []
}

export default async function Home() {
  const movieArrays = await Promise.all(searchQueries.map(q => fetchMovies(q)))
  const mergedMovies = movieArrays.flat().filter((v, i, a) => a.findIndex(m => m.imdbID === v.imdbID) === i)
  return (
    <main className="pt-24 space-y-10 text-black dark:text-white">
      {mergedMovies.length > 0 && <HeroBanner movies={mergedMovies} />}
      <MovieRow movies={mergedMovies.slice(0, 10)} categoryTitle="Popular & Trending" />
      <MovieRow movies={mergedMovies.slice(10, 20)} categoryTitle="Action & Adventure" />
      <MovieRow movies={mergedMovies.slice(20, 30)} categoryTitle="Top Picks" />
    </main>
  )
}
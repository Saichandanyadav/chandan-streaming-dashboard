import MovieRow from '../../components/MovieRow'
import { Movie } from '../../types/movie'

const movieSearches = ['Avengers', 'Batman', 'Spiderman', 'Avatar', 'Inception', 'Matrix', 'Joker']

async function fetchMovies(search: string): Promise<Movie[]> {
  const res = await fetch(`http://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&s=${search}`)
  const data = await res.json()
  return (data.Search || []).slice(0, 5)
}

export default async function MoviesPage() {
  const movieArrays = await Promise.all(movieSearches.map(q => fetchMovies(q)))
  const filteredMovies = movieArrays.map(arr => arr.filter((v, i, a) => a.findIndex(m => m.imdbID === v.imdbID) === i))
  return (
    <main className="pt-24 space-y-10 px-4 md:px-12 text-black dark:text-white">
      {movieSearches.map((query, index) => (
        <MovieRow key={query} movies={filteredMovies[index]} categoryTitle={query} />
      ))}
    </main>
  )
}
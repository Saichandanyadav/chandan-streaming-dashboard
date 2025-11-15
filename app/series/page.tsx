import MovieRow from '../../components/MovieRow'
import { Movie } from '../../types/movie'

const seriesSearches = ['Star Wars', 'Friends', 'Breaking Bad', 'Game of Thrones', 'The Office', 'Stranger Things', 'The Mandalorian', 'Loki', 'WandaVision', 'Peaky Blinders']

async function fetchSeries(search: string): Promise<Movie[]> {
  const res = await fetch(`http://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&s=${search}&type=series`)
  const data = await res.json()
  return (data.Search || []).slice(0, 5)
}

export default async function SeriesPage() {
  const seriesArrays = await Promise.all(seriesSearches.map(q => fetchSeries(q)))
  const filteredSeries = seriesArrays.map(arr => arr.filter((v, i, a) => a.findIndex(m => m.imdbID === v.imdbID) === i))
  return (
    <main className="pt-24 space-y-10 px-4 md:px-12 text-black dark:text-white">
      {seriesSearches.map((query, index) => (
        <MovieRow key={query} movies={filteredSeries[index]} categoryTitle={query} />
      ))}
    </main>
  )
}
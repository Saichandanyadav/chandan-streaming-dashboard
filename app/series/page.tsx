import MovieRow from '../../components/MovieRow'
import LimitBanner from '../../components/LimitBanner'
import { Movie } from '../../types/movie'

const seriesSearches = [
  'Star Wars',
  'Friends',
  'Breaking Bad',
  'Game of Thrones',
  'The Office',
  'Stranger Things',
  'The Mandalorian',
  'Loki',
  'WandaVision',
  'Peaky Blinders'
]

async function fetchSeries(search: string): Promise<{ list: Movie[]; limit: boolean }> {
  const res = await fetch(`https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&s=${search}&type=series`, { cache: 'no-store' })
  const data = await res.json()
  const limit = data?.Error?.toLowerCase().includes('limit') || data?.Error === 'Request limit reached!'
  return { list: data.Search || [], limit }
}

export default async function SeriesPage() {
  const results = await Promise.all(seriesSearches.map(q => fetchSeries(q)))
  const limitExceeded = results.some(r => r.limit)
  const lists = results.map(r => r.list)
  const filtered = lists.map(arr => arr.filter((v, i, a) => a.findIndex(m => m.imdbID === v.imdbID) === i))

  if (limitExceeded) {
    return (
      <main className="pt-24">
        <LimitBanner />
      </main>
    )
  }

  return (
    <main className="pt-24 space-y-10 px-4 md:px-12 text-black dark:text-white">
      {seriesSearches.map((query, index) => (
        <MovieRow key={query} movies={filtered[index]} categoryTitle={query} />
      ))}
    </main>
  )
}

export interface Rating {
  Source: string
  Value: string
}

export interface Movie {
  imdbID: string
  Title: string
  Year: string
  Poster: string
  Type: string
  Plot?: string
  imdbRating?: string
  Ratings?: Rating[]
}

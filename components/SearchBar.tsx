'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SearchBar() {
  const [value, setValue] = useState('')
  const router = useRouter()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!value.trim()) return
    router.push(`/search?query=${value.trim()}`)
    setValue('')
  }

  return (
    <form onSubmit={submit} className="hidden md:flex items-center">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search movies or series..."
        className="px-3 py-1.5 rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-sm text-neutral-900 dark:text-white w-52 focus:outline-none"
      />
    </form>
  )
}

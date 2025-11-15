'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

export default function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    const stored = typeof window !== 'undefined' && localStorage.getItem('theme')
    setTheme((stored as 'light' | 'dark') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
  }, [])

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [theme])

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Movies', path: '/movies' },
    { name: 'Series', path: '/series' },
    { name: 'Watch List', path: '/watch-later' },
  ]

  return (
    <header className="fixed top-0 w-full bg-white dark:bg-neutral-900 shadow-md z-50 transition-colors">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-red-600 dark:text-red-400">StreamDash</h1>
        <nav className="hidden md:flex space-x-6">
          {navItems.map(item => (
            <Link
              key={item.path}
              href={item.path}
              className={`hover:text-red-500 transition ${
                pathname === item.path ? 'text-red-600 font-semibold dark:text-red-400' : 'text-neutral-900 dark:text-gray-100'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center space-x-3">
          <button
            aria-label="Toggle theme"
            type="button"
            onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}
            className={`p-2 rounded-full border dark:border-neutral-800 border-neutral-300 transition-colors bg-white dark:bg-neutral-900`}
          >
            {theme === 'dark' ? (
              <svg className="w-6 h-6 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1 1 12.21 3a7 7 0 0 0 8.79 9.79z"/></svg>
            ) : (
              <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M17.66 17.66l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M17.66 6.34l1.42-1.42"/></svg>
            )}
          </button>
          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-neutral-900 dark:text-gray-100 focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-neutral-900 px-4 py-2 space-y-2">
          {navItems.map(item => (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setMenuOpen(false)}
              className={`block py-2 px-2 text-neutral-900 dark:text-gray-100 rounded hover:bg-gray-50 dark:hover:bg-neutral-800 transition ${
                pathname === item.path ? 'bg-gray-100 dark:bg-neutral-800 font-semibold' : ''
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
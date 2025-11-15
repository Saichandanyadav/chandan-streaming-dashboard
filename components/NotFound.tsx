import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fadeIn pt-28">
      <div className="text-[100px] font-extrabold text-red-600 dark:text-red-500 drop-shadow-lg mb-1">404</div>
      <div className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-gray-100 mb-3">Oops! Page not found</div>
      <p className="text-base md:text-lg mb-6 text-gray-700 dark:text-gray-300">
        The page you&apos;re looking for doesn&apos;t exist, was moved, or never existed.<br />
        Try going back home or exploring popular movies and series!
      </p>
      <Link href="/" className="inline-block px-8 py-3 rounded text-white bg-red-500 font-semibold hover:bg-red-600 transition">Go Home</Link>
    </div>
  )
}
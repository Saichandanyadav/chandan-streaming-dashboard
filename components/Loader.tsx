// components/Loader.tsx

'use client'

export default function Loader() {
  return (
    <div className="flex justify-center items-center pt-24 h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
    </div>
  )
}
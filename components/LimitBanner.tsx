export default function LimitBanner() {
  return (
    <div className="w-full overflow-hidden bg-red-600 text-white py-2">
      <p className="whitespace-nowrap text-lg font-semibold animate-slide">
        API LIMIT EXCEEDED — DATA CANNOT BE LOADED RIGHT NOW | PLEASE TRY AGAIN AFTER SOME TIME OR UPDATE YOUR OMDB API KEY TO CONTINUE WATCHING MOVIES, SERIES, AND GETTING FULL DETAILS INSTANTLY
      </p>
    </div>
  )
}

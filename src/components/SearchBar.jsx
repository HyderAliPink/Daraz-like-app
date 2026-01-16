import React from 'react'

function SearchBar() {
  return (
    <div className="w-5xl hidden lg:block md:block max-w-6xl mx-auto px-4 py-8">
      <form className="relative flex items-center w-full group">
        <div className="absolute left-4 pointer-events-none">
          <svg 
            className="w-5 h-5 text-gray-400 group-focus-within:text-[#ff4500] transition-colors" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <input
          type="text"
          placeholder="Search for products, brands and more..."
          className="w-full bg-white text-black text-lg py-4 pl-12 pr-32 rounded-lg border border-transparent focus:border-[#ff4500] focus:ring-1 focus:ring-[#ff4500] outline-none transition-all placeholder:text-gray-500 shadow-lg"
        />

        <button
          type="submit"
          className="absolute right-2 bg-[#ff4500] hover:bg-[#e63e00] text-white font-bold py-2.5 px-6 rounded-md transition-colors duration-200"
        >
          Search
        </button>
      </form>
    </div>
  )
}

export default SearchBar

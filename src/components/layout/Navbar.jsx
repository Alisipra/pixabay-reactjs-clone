import React from 'react'
import { Camera, Heart } from 'lucide-react'

const Navbar = ({ inputValue, setInputValue, handleSearch }) => {
  return (
    <>
      <nav className="flex flex-col md:flex-row justify-between items-center gap-4 p-4 max-w-7xl mx-auto">

        {/* Logo */}
        <div className="font-extrabold text-2xl md:text-3xl font-serif">
          <div className="flex items-center">
            <Camera
              size={33}
              className="text-blue-500 mr-2"
            />
            Pixabay
          </div>
        </div>

        {/* Search */}
        <div className="flex w-full md:w-auto items-center">
          <input
            className="w-full md:w-80 px-4 py-2 text-white rounded-l-xl outline-none"
            type="text"
            placeholder="Search..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && handleSearch()
            }
          />

          <button
            className="bg-amber-600 px-4 py-2 rounded-r-xl hover:bg-amber-700 transition"
            onClick={handleSearch}
          >
            Search
          </button>
        </div>

        {/* Favourite */}
        <div className="w-full md:w-auto">
          <button className="w-full md:w-auto p-2 bg-blue-600 rounded-3xl hover:bg-blue-700 transition">
            <div className="flex items-center justify-center px-3">
              <Heart className="mr-2" />
              Favourite
            </div>
          </button>
        </div>

      </nav>
    </>
  )
}

export default Navbar
import React from 'react'
import { Camera,Heart } from 'lucide-react'
const Navbar = ({inputValue,setInputValue,handleSearch}) => {
  return (
    <>
    <nav className='flex justify-around items-center p-3'>
      <div className="icon font-extrabold text-3xl font-serif">
        <div className='flex items-center p-4'>
        <Camera size={"33px"} className='text-6xl text-blue-500 m-2'/>Pixabay
        </div>
        
        </div>
      <div className="icon bg-zinc-600 rounded-2xl ">
        <input className='px-4 py-2 w-80 rounded-l-2xl' type="text" placeholder='search...'
        value={inputValue}
        onChange={(e)=>setInputValue(e.target.value)}
        onKeyDown={(e)=>e.key==="Enter" && handleSearch()} />
        <button className='bg-amber-600 p-2 m-2 rounded-r-2xl' onClick={handleSearch}>Search</button>
      </div>
      <div className="icon">
        <button className='p-2 bg-blue-600 rounded-3xl'>
         <div className='flex items-center m-2'>
         <Heart className='mx-2'/> 
         Favourite
          {/* <span className='absolute -top-1 -right-1 flex items-center justify-center  bg-red-500'>2</span> */}
        
         </div>
          </button>
      </div>
    </nav>
    </>
  )
}

export default Navbar
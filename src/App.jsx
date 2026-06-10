import React, { useEffect, useState } from 'react'
import Navbar from './components/layout/Navbar'
import Categories from "./components/layout/Categories"
import ImageGrid from "./components/images/ImageGrid"
import {useImageFetch} from "./hooks/useImageFetch"
import LoadingSpinner from './components/ui/LoadingSpinner'

const App = () => {
  const [query, setQuery] = useState("londen")
  const [inputValue, setInputValue] = useState("");
  const [page, setPage] = useState(1)
  const [showFavourite, setshowFavourite] = useState("")

  const { images, loading, loadingMore, error, hasMore, fetchImage, resetImages} =useImageFetch()
  useEffect(() => {        
      if (!query.trim()) return;
   fetchImage(query,1,false)  
  }, [query]) 
  let favourite=[1,2]

  const displayImages= showFavourite ? favourite:images;
  
  const handleCategoryClick=(cat)=>{
    const searchTerm = cat==="Trending" ? "nature":cat;
    setQuery(searchTerm)
    setPage(1)
    resetImages()
    setshowFavourite(false)

  }

const handleSearch = () => {
  if (inputValue.trim()) {
    setQuery(inputValue);
    setPage(1);
    resetImages();
  }
};
  return (
    <>
    <div className=" bg-zinc-800 text-white ">
      <Navbar handleSearch={handleSearch} inputValue={inputValue} setInputValue={setInputValue} />
      <Categories handleCategoryClick={handleCategoryClick}/>
    </div>
    <main className='max-w-6xl mx-auto px-8 py-8'>
    {loading ?<LoadingSpinner/> :
    <ImageGrid images={displayImages}/>
    }
    
    </main>

    </>
  )
}

export default App
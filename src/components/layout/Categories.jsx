import React from 'react'

const Categories = ({handleCategoryClick}) => {
  let Categories=[
    "Trending",
    "Nature",
    "Technology",
    "People",
    "Animals",
    "Architecture",
    "Travel",
    "Food",
    "Indian",
    "Russian"
  ]
  return (
    <>

    <div className="container flex flex-wrap justify-center">
      {Categories.map((cat,index)=>{
        return(

          <button key={index} className='bg-zinc-400 rounded-2xl p-2 m-2 cursor-pointer hover:bg-zinc-300' 
          onClick={()=>handleCategoryClick(cat)}
          >{cat}</button>
        )
      })}
      
    </div>


    </>
  )
}

export default Categories
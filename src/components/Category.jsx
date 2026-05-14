import React, { useEffect } from 'react'
import { getData } from '../ContextApi/DataContext'
import { Navigate, useNavigate } from 'react-router-dom';

function Category() {
  //  const navigate = useNavigate()
  // const {categoryOnlyData} =getData()
   const navigate = useNavigate()
    const {data} = getData()

    const getUniqueCategory = (data, property) =>{
      let newVal = data?.map((curElem) =>{
          return curElem[property]
      })
      newVal = [...new Set(newVal)]
      return newVal
    }

    const categoryOnlyData = getUniqueCategory(data, "category")
  

  
  return (
    <div className="bg-[#101829]">
  <div className="max-w-7xl mx-auto flex flex-wrap py-7 px-4 gap-2 justify-center md:justify-around">
    {categoryOnlyData?.map((item, index) => {
      return (
        <button
          key={index}
          className="uppercase bg-linear-to-r from-red-500 to-purple-500 
          text-white px-4 py-2 rounded-md cursor-pointer
          hover:from-purple-400 hover:to-red-400
          transition duration-300 text-sm font-medium shadow-md
          mr-3 mb-3 whitespace-nowrap"
          onClick={()=>navigate(`/category/${item}`)}
        >
          {item}
        </button>
      );
    })}
  </div>
</div>
  )
}

export default Category




import React from 'react'
import { FaFilter } from 'react-icons/fa6'
import { getData } from '../ContextApi/DataContext'


const MobileFilter = ({ openFilter, setOpenFilter,
    search,
    setSearch,
    brand,
    setBrand,
    priceRange,
    setPriceRange,
    category,
    setCategory,
    handleBrandChange,
    handleCategoryChange,
    setVisibleItems,
    showAllCategories,
    setShowAllCategories
}) => {

    const { categoryOnlyData, brandOnlyData } = getData()

    const visibleCategories = showAllCategories
        ? categoryOnlyData
        : categoryOnlyData?.slice(0, 8)
    const toggleFilter = () => {
        setOpenFilter(!openFilter)
    }


    return (
        <>
            <div className='bg-gray-100 flex justify-between items-center md:hidden px-4 p-2 mt-5'>
                <h1 className='font-semibold text-xl'>Filters</h1>
                <FaFilter onClick={toggleFilter} className='text-gray-800' />
            </div>
            {
                openFilter ? <div className='bg-gray-100 p-2 md:hidden'>
                    <input
                        type="text"
                        placeholder='search..'
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className='bg-white p-2 rounded-md border-2 w-full'
                    />

                    {/* Category */}
                    <h1 className='mt-5 font-semibold text-xl'>Category</h1>

                    <div className='flex flex-col gap-2 mt-3'>
                        {
                            visibleCategories
                                ?.filter(item => item)
                                .map((item, index) => (
                                    <div key={index} className='flex gap-2'>
                                        <input
                                            type="checkbox"
                                            name={item}
                                            checked={category === item}
                                            value={item}
                                            onChange={handleCategoryChange}
                                        />
                                        <button className='uppercase'>
                                            {item}
                                        </button>
                                    </div>
                                ))
                        }

                        {/* ✅ Show More / Less */}
                        {
                            categoryOnlyData?.length > 12 && (
                                <button
                                    className='text-red-500 mt-2 underline'
                                    onClick={() => {
                                        setShowAllCategories(!showAllCategories)
                                        setVisibleItems(prev => prev === 8 ? 12 : 8)
                                    }}
                                >
                                    {showAllCategories ? "Show Less" : "Show More"}
                                </button>
                            )
                        }

                    </div>

                    {/* Brand */}
                    <h1 className='mt-5 font-semibold text-xl mb-3'>Brand</h1>
                    <select
                        className='bg-white p-2 border-2 rounded-md'
                        value={brand}
                        onChange={handleBrandChange}
                    >
                        {
                            brandOnlyData?.map((item, index) => (
                                <option key={index} value={item}>
                                    {(item || "").toUpperCase()}
                                </option>
                            ))
                        }
                    </select>
                    <h1 className='mt-5 font-semibold text-xl mb-3'>Price Range</h1>
       <div className='flex flex-col gap-2'>
         <label>
           Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
         </label>

         <input
           type="range"
           min="0"
           max="5000"
           value={priceRange[1]}
           onChange={(e) =>
             setPriceRange([priceRange[0], Number(e.target.value)])
           }
         />
         <button className='bg-red-500 text-white rounded-md px-3 py-1 mt-5 cursor-pointer'
             onClick={()=>{setSearch(''); setCategory('All'); setBrand('All'); setPriceRange([0,5000])
                setOpenFilter(false)
             }}
             >Reset Filters</button>
      </div>

                </div> : null
            }
        </>
    )
}

export default MobileFilter
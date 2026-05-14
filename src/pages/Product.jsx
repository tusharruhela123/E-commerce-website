import React, { useEffect, useState } from 'react'
import { getData } from '../ContextApi/DataContext'
import FilterSection from '../components/FilterSection'
import Pagination from '../components/Pagination'
// import ProductCard from '../components/ProductCard'
import ProductCart from '../components/ProductCard'
import MobileFilter from '../components/MobileFilter'

function Product() {
  const { data, fetchAllproducts } = getData()
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [brand, setBrand] = useState('All')
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [visibleItems, setVisibleItems] = useState(8)
  const [page, setPage] = useState(1)
  const [openFilter, setOpenFilter] = useState(false)
  const [showAllCategories, setShowAllCategories] = useState(false)
  // const [showAllCategories, setShowAllCategories] = useState(false)

  useEffect(() => {
    fetchAllproducts()
  }, [])

  useEffect(() => {
    setPage(1)
  }, [search, category, brand, priceRange, visibleItems])

  const handleCategoryChange = (e) => {
    setCategory(e.target.value)
    setOpenFilter(false)
  }

  const handleBrandChange = (e) => {
    setBrand(e.target.value)
    setOpenFilter(false)
  }

  const filteredData = (data || []).filter((item) =>
    (item.title?.toLowerCase() || "").includes(search.toLowerCase()) &&
    (category === "All" || item.category?.toLowerCase() === category.toLowerCase()) &&
    (brand === "All" || item.brand?.toLowerCase() === brand.toLowerCase()) &&
    item.price >= priceRange[0] &&
    item.price <= priceRange[1]
  )

  // pagination
  const totalPages = Math.ceil(filteredData.length / visibleItems)

  const startIndex = (page - 1) * visibleItems
  const currentData = filteredData.slice(startIndex, startIndex + visibleItems)

  const pageHandler = (num) => {
    setPage(num)
    window.scrollTo(0,0)
  }

  return (
    <div className='max-w-6xl mx-auto px-4 mb-10'>

      <MobileFilter 
  openFilter={openFilter} 
  setOpenFilter={setOpenFilter} 
  search={search}
  setSearch={setSearch}
  brand={brand}
  setBrand={setBrand}          // (optional but अच्छा है)
  priceRange={priceRange}
  setPriceRange={setPriceRange}
  category={category}
  setCategory={setCategory}    // ✅ यही missing था
  handleCategoryChange={handleCategoryChange}
  handleBrandChange={handleBrandChange}
  setVisibleItems={setVisibleItems}
  showAllCategories={showAllCategories}
  setShowAllCategories={setShowAllCategories}
/>

      <div className='flex gap-8'>

        <FilterSection
  search={search}
  setSearch={setSearch}
  brand={brand}
  setBrand={setBrand}          // ✅ add this
  priceRange={priceRange}
  setPriceRange={setPriceRange}
  category={category}
  setCategory={setCategory}    // ✅ add this
  handleCategoryChange={handleCategoryChange}
  handleBrandChange={handleBrandChange}
  setVisibleItems={setVisibleItems}
  showAllCategories={showAllCategories}
  setShowAllCategories={setShowAllCategories} 
/>

        <div className='w-full'>

          {/* Products */}
          <div className='grid grid-cols-2 md:grid-cols-4 gap-2 md: gap-7 mt-10'>
            {
              currentData.map((product, index) => (
                <ProductCart key={index} product={product} />
              ))
            }
          </div>

          {/* ✅ Your Pagination */}
          <Pagination
            page={page}
            pageHandler={pageHandler}
            dynamicPage={totalPages}
          />

        </div>

      </div>

    </div>
  )
}

export default Product
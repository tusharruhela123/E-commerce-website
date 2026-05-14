import React, { useContext, useEffect } from 'react'
import { DataContext } from '../ContextApi/DataContext'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick';
import { AiOutlineAccountBook, AiOutlineArrowLeft, AiOutlineArrowRight } from 'react-icons/ai';
import Category from './Category';

function Carousel() {
  const { data, fetchAllproducts } = useContext(DataContext)
  console.log(data);

  useEffect(() => {
    fetchAllproducts()
  }, [])

  const SamplePrevArrow = (props) => {
  const { className, style, onClick } = props
  return (
    <div onClick={onClick} className={`arrows ${className}`} style={{ zIndex: 3 }}>
      <AiOutlineArrowLeft
        style={{
          ...style,
          display: "block",
          borderRadius: "50%",
          fontSize:"40px",
          background: "#f53347",
          color: "white",
          padding: "6px",
          position: "absolute",
          left: "40px"
        }}/>
    </div>
  )
}

  const SampleNextArrow = (props) => {
  const { className, style, onClick } = props
  return (
    <div onClick={onClick} className={`arrows ${className}`}>
      <AiOutlineArrowRight
        style={{
          ...style,
          display: "block",
          borderRadius: "50px",
          fontSize:"40px",
          background: "#f53347",
          color: "white",
          position: "absolute",
          padding: "6px",
          right: "50px"
        }}/>
    </div>
  )
}

  var settings = {
  dots: true,
  autoplay: true,
  autoplaySpeed: 3000,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  pauseOnHover: false,
  nextArrow: <SampleNextArrow />,
  prevArrow: <SamplePrevArrow />,
};
  return (
    <div>
      <Slider {...settings}>
        {
          data?.slice(0, 7)?.map((item, index) => {
            return <div key={index} className='bg-l-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] -z-10'>
              <div className='flex flex-col md:flex-row gap-10 justify-center h-[600px] my-20 md:my-0 items-center px-4'>
                <div className='md:space-y-6 space-y-3'>
                  <h3 className='text-red-500 font-semibold font-sans text-sm '>Poweriong your World with the Best in Cosmetics</h3>
                  <h4 className='md:text-4xl text-xl font-bold uppercase line-clamp-2 md:line-clamp-3 md:w-[500px] text-gray-600'>{item.title}</h4>
                  <p className='md:w-125 line-clamp-3 text-gray-400 pr-7'>{item.description}</p>
                  <button className="bg-linear-to-r from-red-500 to-purple-500 
                                  text-white px-4 py-2 rounded-md cursor-pointer mt-2 
                                  hover:from-purple-400 hover:to-red-400">
                    Shop Now
                  </button>
                </div>
                <div>
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className='rounded-full w-137.5 hover:scale-105 transition-all duration-300 shadow-2xl shadow-red-500 bg-gray-300'/>
                </div>
              </div>
            </div>
          })
        }
      </Slider>
      <Category/>
    </div>
  )
}

export default Carousel
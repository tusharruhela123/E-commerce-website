import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { IoLocationOutline } from "react-icons/io5";
import { FaCaretDown } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from '@clerk/clerk-react';
import useCurrentLocation from '../Locations/Location';
import { useCart } from '../ContextApi/CartContext';
import { HiMenuAlt1, HiMenuAlt3 } from 'react-icons/hi';
import ResponsiveMenu from './ResponsiveMenu';

function Navbar() {
    const { location, address, error, getLocation } = useCurrentLocation();

    const {cartItem} =useCart()
    const [openNav, setOpenNav] = useState(false)

    const [openDropdown, setOpenDropdown] = useState(false)

    const toggleDropdown = () => {
        setOpenDropdown(prev => !prev);
    };

    const handleDetectLocation = () => {
        getLocation();
        setOpenDropdown(false);
    }

    return (
        <>
            {/* ✅ Fixed Navbar */}
            <div className='bg-white py-3 shadow-2xl px-4 md:px-0'>
                <div className=' max-w-6xl mx-auto flex justify-between items-center '>

                    {/* logo section */}
                    <div className='flex gap-7 items-center'>
                        <Link to={'/'}>
                            <h1 className='font-bold text-3xl'>
                                <span className='text-red-500 font-serif'>T</span>ushar
                            </h1>
                        </Link>

                        <div className=' md:flex gap-1 cursor-pointer text-gray-700 items-center hidden'>
                            <IoLocationOutline className='text-red-500' />
                            <span className='font-semibold'>
                                {error && `Error: ${error}`}
                                {address ? ` ${address}` : "Location loading..."}
                            </span>
                            <FaCaretDown onClick={toggleDropdown} />
                        </div>

                        {/* Dropdown */}
                        {
                            openDropdown && (
                                <div className='w-64 h-max shadow-2xl bg-white fixed top-16 left-60 border-2 border-gray-100 rounded-md z-50 p-3'>
                                    <h1 className='font-semibold mb-4 text-xl flex justify-between'>
                                        Change Location
                                        <span onClick={toggleDropdown} className='cursor-pointer'>
                                            <RxCross2 />
                                        </span>
                                    </h1>

                                    <button
                                        onClick={handleDetectLocation}
                                        className='bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer hover:bg-red-400'>
                                        Detect My Location
                                    </button>
                                </div>
                            )
                        }
                    </div>

                    {/* main section */}
                    <nav className='flex gap-7 items-center'>
                        <ul  className=' md:flex gap-7 items-center text-xl font-semibold hidden'>
                            <NavLink to={'/'} className={({ isActive }) =>
                                `${isActive ? 'border-b-2 border-red-500' : 'text-black'} cursor-pointer`}>
                                <li>Home</li>
                            </NavLink>

                            <NavLink to={'/product'} className={({ isActive }) =>
                                `${isActive ? 'border-b-2 border-red-500' : 'text-black'} cursor-pointer`}>
                                <li>Product</li>
                            </NavLink>


                            <NavLink to={'/about'} className={({ isActive }) =>
                                `${isActive ? 'border-b-2 border-red-500' : 'text-black'} cursor-pointer`}>
                                <li>About</li>
                            </NavLink>

                            <NavLink to={'/contact'} className={({ isActive }) =>
                                `${isActive ? 'border-b-2 border-red-500' : 'text-black'} cursor-pointer`}>
                                <li>Contact</li>
                            </NavLink>
                        </ul>
                        
                        {/* Cart */}
                        <Link to={'/cart'} className='relative'>
                            <IoCartOutline className='h-7 w-7' />
                            <span className='bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white'>
                                {cartItem.length}
                            </span>
                        </Link>

                        {/* Auth */}
                        <div className='hidden md:block '>
                            <SignedOut>
                                <SignInButton className='bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer hover:bg-red-400' />
                                <SignUpButton className='bg-blue-500 text-white px-3 py-1 rounded-md cursor-pointer ml-4 hover:bg-blue-400' />
                            </SignedOut>

                            <SignedIn>
                                <UserButton />
                            </SignedIn>
                        </div>
                         {
                        openNav ? <HiMenuAlt3 onClick={()=>setOpenNav(false)} className='h-7 w-7 md:hidden'/>:<HiMenuAlt1 
                        onClick={()=>setOpenNav(true)}
                        className='h-7 w-7 md:hidden'/>
                    }
                    </nav>
                </div>
                 <ResponsiveMenu openNav={openNav} setOpenNav={setOpenNav}/>
            </div>

            {/* ✅ Important: Page Content Space
            <div className='pt-20'></div> */}
        </>
    )
}

export default Navbar











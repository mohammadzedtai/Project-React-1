import React, { useState } from 'react'
import { IoIosArrowBack } from "react-icons/io";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import flowerimg from '../../src/assets/flowerimage.png'

function Home() {

    const [liked, setLiked] = useState(false)
    const [cart, setCart] = useState(false)
    const [wishlist, setWishlist] = useState(false)

    return (
        <main className='h-[100vh] w-full flex justify-center items-center'
            style={{
                backgroundImage: "linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%)"
            }}
        >
            <div className=' w-[800px] h-[400px] bg-white rounded-lg shadow-lg'>

                
                <div className='w-full h-[50px] px-5 flex justify-between items-center border-b'>
                    <ul className='flex items-center h-full gap-2 cursor-pointer hover:text-blue-600 transition'>
                        <li><IoIosArrowBack /></li>
                        <li className='text-sm font-medium'>BACK TO ALL PLANTS</li>
                    </ul>

                    <div
                        onClick={() => setLiked(!liked)}
                        className='cursor-pointer text-xl transition transform hover:scale-110'
                    >
                        {liked ? <FaHeart className='text-red-500' /> : <FaRegHeart />}
                    </div>
                </div>

                
                <div className='w-full h-[350px] flex'>

                   
                    <div className='h-full w-[45%] overflow-hidden'>
                        <img
                            className='w-full h-full object-cover transition duration-500 hover:scale-105'
                            src={flowerimg}
                            alt="flower"
                        />
                    </div>

                    
                    <div className='h-full w-[55%] pt-6 px-5 pl-7'>
                        <h1 className='text-[28px] font-semibold'>CLASSIC PEACE LILY</h1>
                        <h4 className='text-gray-500 text-sm'>POPULAR HOUSE PLANT</h4>

                        <h1 className='text-[28px] font-bold pt-3 text-green-600'>$18</h1>

                        <p className='pr-5 pt-5 text-gray-600 text-sm'>
                            Classic Peace Lily is a spathiphyllum floor plant arranged
                            in a smart planter with a blue ribbon and butterfly pick.
                        </p>

                        <div className='flex gap-5 pt-8'>

                          


                            <button
                                onClick={() => setCart(!cart)}
                                className={`w-[140px] h-[40px] rounded-md border transition duration-300
                                ${cart
                                        ? "bg-green-500 text-white border-green-500"
                                        : "border-black hover:bg-black hover:text-white"}
                                `}
                            >
                                {cart ? "ADDED ✓" : "ADD TO CART"}
                            </button>

                           

                           
                            <button
                                onClick={() => setWishlist(!wishlist)}
                                className={`w-[130px] h-[40px] rounded-md border transition duration-300
                                ${wishlist
                                        ? "bg-pink-500 text-white border-pink-500"
                                        : "border-black hover:bg-black hover:text-white"}
                                `}
                            >
                                {wishlist ? "WISHLISTED" : "WISHLIST"}
                            </button>

                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Home
import React, { useState } from 'react'

function Hero() {

    const [postvalue, setpostvalue] = useState(1841)
    const [followvalue, setfollowvalue] = useState(6688)
    const [isFollow, setIsFollow] = useState(false)

    const handleFollow = () => {
        setIsFollow(!isFollow);

        if (!isFollow) {
            setfollowvalue(followvalue + 1)
        } else {
            setfollowvalue(followvalue - 1)
        }
    }

    return (
        <main className='w-full h-screen bg-gray-100 flex justify-center items-center'>
            <div className='bg-white shadow-lg rounded-xl w-[700px] h-[320px] flex p-5'>

                
                <div className='w-[300px] flex justify-center items-center'>
                    <div className='h-[180px] w-[180px] rounded-full bg-cyan-500 flex justify-center items-center text-white text-lg font-medium shadow-md'>
                        200 x 200
                    </div>
                </div>

                
                
                <div className='flex-1 flex flex-col justify-center gap-4'>

                    <h1 className='text-2xl font-semibold text-gray-800'>Chrisse</h1>
                    <p className='text-gray-500'>4018 Sachs Trail</p>

                    <div className='flex justify-end px-5 py-5'>
                        <button
                            onClick={handleFollow}
                            className={`w-[110px] h-[40px] rounded-md font-medium transition duration-300
                            ${isFollow
                                    ? "bg-gray-300 text-black hover:bg-gray-400"
                                    : "bg-blue-500 text-white hover:bg-blue-600"}
                            `}
                        >
                            {isFollow ? "Following" : "Follow"}
                        </button>
                    </div>

                    <div className='flex gap-10 mt-4'>
                        <div>
                            <p className='text-gray-500'>Posts</p>
                            <p className='text-xl font-semibold'>{postvalue}</p>
                        </div>

                        <div>
                            <p className='text-gray-500'>Followers</p>
                            <p className='text-xl font-semibold'>{followvalue}</p>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    )
}

export default Hero
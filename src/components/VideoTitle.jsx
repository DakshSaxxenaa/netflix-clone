import React from 'react'

const VideoTitle = ({title, overview}) => {
  return (
    <div className='absolute lg:w-[30%]
     lg:h-[40%] mt-[45%] md:mt-[47%] lg:mt-[15%] text-white flex  flex-col gap-2 lg:gap-5 justify-center mx-[3%] lg:px-10 z-100 rounded-xl' >
        <h1 className='lg:text-2xl md:text-lg text-md font-bold'>{title}</h1>
        <p className='hidden xl:inline-block text-sm '>{overview}</p>
        <div className='flex gap-2'>
            <button className='bg-gray-900 hover:bg-gray-800 text-white cursor-pointer rounded-sm lg:rounded-lg lg:py-2 lg:px-3 py-1 text-xs px-1 md:text-md lg:text-lg' >▷ Play Now</button>
            <button className='bg-gray-600 hover:bg-gray-700 text-white cursor-pointer rounded-sm lg:rounded-lg lg:py-2 py-1 lg:px-3  text-xs px-1 md:text-md lg:text-lg' >More Info</button>
        </div>
    </div>
  )
}

export default VideoTitle
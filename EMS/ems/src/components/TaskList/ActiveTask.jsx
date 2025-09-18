import React from 'react'

const ActiveTask = () => {
  return (
     <div className='h-full flex-shrink-0 w-[300px] p-5 bg-[#a9c070] rounded-xl'>
        <div className='flex justify-between items-center'>
          <h2 className='bg-red-600 px-3 py-1 rounded-sm text-sm'>High</h2>
          <h3 className='text-sm'>20 Aug 2025</h3>
        </div>
          <h2 className='text-2xl font-semibold mt-5'>Make Responsive websites</h2>
          <p className='text-sm mt-2'>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Labore quibusdam, architecto qui optio aliquid dolorem.
          </p>
      </div>
  )
}

export default ActiveTask
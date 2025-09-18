import React from 'react'

export const AcceptTask = ({task}) => {
  return (
    <div className='h-full flex-shrink-0 w-[300px] p-5 bg-[#478ae4] rounded-xl'>
        <div className='flex justify-between items-center'>
          <h2 className='bg-red-600 px-3 py-1 rounded-sm text-sm'>{task?.category}</h2>
          <h3 className='text-sm'>{task?.date}</h3>
        </div>
          <h2 className='text-2xl font-semibold mt-5'>{task?.title}</h2>
          <p className='text-sm mt-2'>
            {task?.description}
          </p>
            <div className='flex justify-between mt-4'>
                <button className='bg-green-500 py-1 px-2 rounded-sm text-sm'>Mark as Completed</button>
                <button className='bg-red-500 py-1 px-2 rounded-sm text-sm'>Mark as Failed</button>
            </div>
      </div>
  )
}

export default AcceptTask
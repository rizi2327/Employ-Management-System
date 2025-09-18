import React from 'react'

const TaskListNumber = ({data}) => {
  return (
    <div className='flex  mt-10 gap-2 screen '>
        <div className='h-30 w-[45%] bg-[#478ae4] p-2 rounded-sm'>
            <h1 className='font-bold  text-2xl'>{data?.taskCounts.active}</h1>
            <h3 className='font-semibold  '>Active</h3>
        </div>
        <div className='h-30 w-[45%] bg-[#a9c070] p-2 rounded-sm'>
            <h1 className='font-bold  text-2xl'>{data?.taskCounts.newTask}</h1>
            <h3 className='font-semibold  '>New Task</h3>
        </div>
        <div className='h-30 w-[45%] bg-green-400 p-2 rounded-sm'>
            <h1 className='font-bold  text-2xl'>{data?.taskCounts.completed}</h1>
            <h3 className='font-semibold  '>Completed</h3>
        </div>
        <div className='h-30 w-[45%] bg-[#f5cf5f] p-2 rounded-sm'>
            <h1 className='font-bold  text-2xl'>{data?.taskCounts.failed}</h1>
            <h3 className='font-semibold  '>Failed</h3>
        </div>
    </div>
  )
}

export default TaskListNumber
import React from 'react'

const TaskCard = ({ task }) => {
  // you can change bg colors based on status
  let bgColor = ''
  if (task.active) bgColor = 'bg-blue-400'
  if (task.newTask) bgColor = 'bg-green-400'
  if (task.completed) bgColor = 'bg-yellow-400'
  if (task.failed) bgColor = 'bg-red-400'

  return (
    <div className={`h-full flex-shrink-0 w-[300px] p-5 ${bgColor} rounded-xl`}>
      <div className="flex justify-between items-center">
        <h2 className="bg-black/40 px-3 py-1 rounded-sm text-sm">
          {task.category}
        </h2>
        <h3 className="text-sm">{task.date}</h3>
      </div>
      <h2 className="text-2xl font-semibold mt-5">{task.title}</h2>
      <p className="text-sm mt-2">{task.description}</p>
    </div>
  )
}

export default TaskCard

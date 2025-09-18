import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import ComleteTask from './ComleteTask'
import FailedTask from './FailedTask'
import ActiveTask from './ActiveTask'

const TaskList = ({data}) => {
  return (
    
    <div id='tasklist' className='h-[55%] w-full overflow-x-auto mt-3  py-3 flex items-center justify-start gap-3 flex-nowrap '>
      {
        data?.tasks.map((task,index)=>
        {
          
         if(task.active)
          {
            return <AcceptTask key={index} task={task}/>
          }
          if(task.newTask)
          {
            return <NewTask key={index} task={task}/>
          }
          if(task.completed)
          {
            return <ComleteTask key={index} task={task}/>
          }
          if(task.failed)
          {
            return <FailedTask key={index} task={task}/>
          }
        })
      }
  
     
     
    </div>
      
  )
}

export default TaskList
// import React from 'react'
// import TaskCard from './TaskCard'

// const TaskList = ({ data }) => {
//   return (
//     <div
//       id="tasklist"
//       className="h-[55%] w-full overflow-x-auto mt-3 py-3 flex items-center justify-start gap-3 flex-nowrap"
//     >
//       {data?.tasks?.map((task, index) => (
//         <TaskCard key={index} task={task} />
//       ))}
//     </div>
//   )
// }

// export default TaskList

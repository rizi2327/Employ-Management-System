import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider';

const CreateTask = () => {
 const { employees, setEmployees } = useContext(AuthContext);

 const [taskTitle, setTaskTitle] = useState('')
 const [taskDate, setTaskDate] = useState('')
 const [taskDesc, setTaskDesc] = useState('')
 const [category, setCategory] = useState('')
 const [asignTo, setAsignTo] = useState('')
  const submitHandler = (e) => {
    e.preventDefault();

    const task = {
      taskTitle,
      taskDate,
      taskDesc,
      category,
      active: false,
      newTask: true,
      completed: false,
      failed: false
    };
 const updatedEmployees = employees.map((elem) => {
      if (asignTo === elem.name) {
        return {
          ...elem,
          tasks: [...elem.tasks, task],
          taskCounts: {
            ...elem.taskCounts,
            newTask: elem.taskCounts.newTask + 1
          }
        };
      }
      return elem;
    });

    setEmployees(updatedEmployees); // this updates both state & localStorage
    // clear inputs
    setAsignTo("");
    setTaskTitle("");
    setTaskDate("");
    setCategory("");
    setTaskDesc("");
  };

  return (
    <form onSubmit={(e)=>submitHandler(e)} className='flex items-start flex-wrap w-full bg-[#222] mt-6 rounded-sm justify-between p-7 '>
            <div className='w-1/2'>
                <div>
                    <h3 className='text-sm'>Task Title</h3>
                    <input 
                    value={taskTitle} 
                    onChange={(e)=>setTaskTitle(e.target.value)}
                    className="border-1 border-white-1 w-3/4 py-1 px-2 rounded-sm outline-0"type="text" placeholder='Make UI Design' />
                </div>
                <div>
                    <h3 className='mt-3 text-sm'>Date</h3>
                    <input 
                    value={taskDate} 
                    onChange={(e)=>setTaskDate(e.target.value)}
                    type="date" className="border-1 border-white-1 w-3/4 py-1 px-2 rounded-sm outline-0"  />
                </div>
                <div>
                    <h3 className='mt-3 text-sm'>Asign to</h3>
                    <input 
                    value={asignTo} 
                    onChange={(e)=>setAsignTo(e.target.value)}
                    type="text" className="border-1 border-white-1 w-3/4 py-1 px-2 rounded-sm outline-0" placeholder='employee name..' />
                </div>
                <div>
                    <h3 className='mt-3 text-sm'>Category</h3>
                    <input 
                    value={category} 
                    onChange={(e)=>setCategory(e.target.value)}
                    type="text" className="border-1 border-white-1 w-3/4 py-1 px-2 rounded-sm outline-0" placeholder='Design,Dev etc.....' />
                </div>
            </div>
            
            <div className='w-1/2'>
                <h3 className='text-sm'>Description</h3>
                <textarea
                value={taskDesc} 
                    onChange={(e)=>setTaskDesc(e.target.value)}
                className='border-1 border-white-1 w-3/4 h-45 rounded-sm p-2'></textarea>
                <br />
                <button className='p-2 bg-green-400 w-3/4 rounded-sm'>Create Task</button>
            </div>
        </form>
  )
}

export default CreateTask
import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider';

const AllTask = () => {
  const authData = useContext(AuthContext);

  return (
    <div className='bg-[#222] p-5 mt-5 rounded-sm'>
      {/* Header Row */}
      <div className='bg-[#478ae4] mb-2 py-2 px-4 rounded-sm flex justify-between font-semibold'>
        <h2 className='text-lg font-medium w-1/5 '>Employee Name</h2>
        <h3 className='text-lg font-medium w-1/5 '>New Task</h3>
        <h5 className='text-lg font-medium w-1/5 '>Completed</h5>
        <h5 className='text-lg font-medium w-1/5 '>Active</h5>
        <h5 className='text-lg font-medium w-1/5 '>Failed</h5>
      </div>

      {/* Employee Rows */}
      <div>
        {authData.employees.map((employee) => {
    
          return (
            <div 
              key={employee.id} 
              className='bg-emerald-500 mb-2 py-2 px-4 rounded-sm flex justify-between'
            >
              <h2 className='text-lg font-medium w-1/5 text-white-400'>{employee?.name}</h2>
              <h3 className='text-lg font-medium w-1/5 text-blue-400'>{employee.taskCounts.newTask}</h3>
              <h5 className='text-lg font-medium w-1/5 text-green-400'>{employee.taskCounts.completed}</h5>
              <h5 className='text-lg font-medium w-1/5 text-gray-400'>{employee.taskCounts.active}</h5>
              <h5 className='text-lg font-medium w-1/5 text-yellow-400'>{employee.taskCounts.failed}</h5>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AllTask

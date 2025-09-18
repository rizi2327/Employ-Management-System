import React from 'react'

const Header = ({changeUser,data}) => {
  
  const logOut=()=>{
    localStorage.setItem('loggedInUser','');
    changeUser('');
    // window.location.reload();
  }
    return (
    <div className='flex items-end justify-between'>
        <h1 className='text-2xl font-bold'>Hello,<br /> <span className='text-3xl font-semibold'>{data?.name}</span></h1>
        <button onClick={logOut} className='bg-red-400 text-white px-5 py-2 text-lg font-medium rounded-sm cursor-pointer'> log out</button>
    </div>
  )
}

export default Header
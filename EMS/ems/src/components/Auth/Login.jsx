import { useState } from "react";

export const Login=({loginHandle})=>{
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('');
    

    const submitHandler=(e)=>{
        e.preventDefault();
        loginHandle(email,password);
        setEmail("");
        setPassword("");
        
        
    };

    return(
        <div className="flex h-screen w-screen items-center justify-center">
        <div className=" border-2 border-emerald-600 p-20 rounded-xl">
          <h1>Login</h1>
          
          <form onSubmit={(e)=>{
            submitHandler(e);
          }} className="flex flex-col items-center justify-center px-4 py-4 gap-1.5">

            <input
            value={email}
            onChange={(e)=>{
            setEmail(e.target.value)
            }}
            required
            className="border-2 outline-none placeholder:text-gray-400  border-emerald-600 rounded-full py-2 px-3 " type="email" placeholder="enter email"/>

            <input 
            value={password}
            onChange={(e)=>
            {
                setPassword(e.target.value);
            }}
            required
            className="border-2 outline-none placeholder:text-gray-400  border-emerald-600 rounded-full py-2 px-3 " type="password" placeholder="enter password" />

            <button className="mt-3 outline-none placeholder:text-white  bg-emerald-600 rounded-full py-2 px-21">Login</button>
          </form>
        </div>

      </div>
    )
}
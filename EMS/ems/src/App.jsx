  import { useContext, useEffect, useState } from "react";
  import { Login } from "./components/Auth/Login";
  import AdminDashboard from "./components/Dashboard/AdminDashboard";
  import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
  import { getLocalStorage, setLocalStorage } from "./Utils/LocalStorage";
  import { AuthContext } from "./context/AuthProvider";

  export const App=()=>
  {
    const [user,setUser]=useState(null);
    const [loggedInUserData,setLoggedInUserData]=useState(null);

    const authData=useContext(AuthContext);

    useEffect(()=>
    {
      const loggedInUser=localStorage.getItem('loggedInUser');
      console.log(loggedInUser);
      if(loggedInUser)
      {
        const userData=JSON.parse(loggedInUser);
        setUser(userData.role);
        setLoggedInUserData(userData.data)
      }
    },[]);
      
    const loginHandle=(email,password)=>
    {
      if(email=='ali@me.com' && password=='123')
      {
        setUser('admin');
        localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}))

      }
      else if(authData)
      {
        const employee=authData.employees.find((e)=>e.email=== email && e.password===password);
        if(employee)
        {
          setUser('employee');
          setLoggedInUserData(employee);
          localStorage.setItem('loggedInUser',JSON.stringify({role:'employee',data:employee}))
        }
        
      }
      else{
        alert('invalid credentials');
      }
    }

    
    
    
    return(
        <>
        {!user ? <Login loginHandle={loginHandle}/> :''}
        {user =='admin' ?<AdminDashboard changeUser={setUser}/>:<EmployeeDashboard changeUser={setUser} data={loggedInUserData}/>}
        </>
    );

  }
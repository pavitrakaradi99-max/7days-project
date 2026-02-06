import React from 'react'

import'./All.css'
import { useState } from 'react';


const Header = () => {
 const[isLoggedIn,setIsLoggedIn]=useState(false);
  const[state,setState]=useState()
  return (
    <div>
          
        <div class="wrapper">
            <form action=""></form>
               <div>
      <h1>{state}</h1>
      

      <h1>{isLoggedIn?'Login':'Logout'}</h1>
      <button onClick={()=>setIsLoggedIn(!isLoggedIn)}>Toggle</button>
      
    </div>
    <br></br>
    <buttton type="submit"class="btn">User name</buttton><br></br>
</div>

 
 <div class="input-box">
                <input type="text" name=""id=""placeholder="Enter username"/>
                </div>
 <br></br>

               <labe html For="">Password</labe>
            <br></br>
 <div class="input-box">
                <input type="Password" name=""id=""placeholder="Enter Password"/>
                 </div>  
<br></br>
            

            <div class="remember-forget">
                <label><input type="checkbox"/>Remember me</label>
                <a href='#'>Forget password</a>
            </div>
            <br></br>
<div>
    
  
   
 
        </div>
    </div>
  )
}

export default Header
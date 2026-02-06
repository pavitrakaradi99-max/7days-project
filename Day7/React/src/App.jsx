import React from 'react'
import{useState}from'react'

const App = () => {
  const[isLoggedIn,setIsLoggedIn]=useState(false);
  const[state,setState]=useState(0)
  return (
    <div>
      <h1>{state}</h1>
      <button onClick={()=>setState(state+1)}>Increase</button>
<button onClick={()=>setState(state-1)}>Decrease</button>
<button onClick={()=>setState(0)}>Reset</button>


      <h1>{isLoggedIn?'Login':'Logout'}</h1>
      <button onClick={()=>setIsLoggedIn(!isLoggedIn)}>Toggle</button>
      
    </div>
  );
}

export default App;
// import React from "react";
// function App() {
//   return (
//   <>
//     <h1>BALA VARDHAN</h1>
//     <p>HELLO, WORLD!</p>
//   </>
//   );
// }
// export default App;


// import React from "react";
// function App() {
//   const [count, setCount] = React.useState(0);
//   return (
//   <>
//   <center>
//     <h1>usertate hook discussion</h1>
//     <p>{count}</p>
//     <button onClick={() => setCount(count + 1)}>INCREMENT</button>
//     <button onClick={() => setCount(count - 1)}>DECREMENT</button>
//   </center>
//   </>
//   );
// }
// export default App;


// import React,{useState,useEffect} from 'react';
// function App(){
//   const[count,setCount]=useState(4);
//   //useEffect(function, dependency)
//   useEffect(()=>{
//     console.log("Hello function is executed");
//   }, [count])
//   //mount,updating,unmount
//   //setimeout(carouse), fetch(API Date)
//   return(
//     <>
//     <center>
//     <h1>Usestate hook discussion</h1>
//     <h1>{count}</h1>
//     <button onClick={()=>{setCount(count+1)}}>Increment</button>
//     <button onClick={()=>{setCount(count-1)}}>Decrement</button>
//     </center>
//     </>
//   );

// }
// export default App;


// import React,{useState,useEffect} from 'react';
// function App(){
//   const[count,setCount]=useState(4);
//   function increment(){
//     setCount(count+1);
//   }
//   return(
//     <>
//      <center>
//       <h1>Usestate hook function inside a function</h1>
//       <h1>{count}</h1>
//       <button onClick={increment}>Increment</button>
//      </center>
//     </>
//   );

// }
// export default App;


// import React,{useState,useEffect} from 'react';
// function App(){
//   const[count,setCount]=useState(4);
//   function decrement(){
//     setCount(count-1);
//   }
 
//   return(
//     <>
//      <center>
//       <h1>Usestate hook function inside a function</h1>
//       <h1>{count}</h1>
//       <button onClick={decrement}>Decrement</button>
//      </center>
//     </>
//   );

// }
// export default App;


import React, {usereact  from} 'react';

const App = () => {
  return (
    <div>
      <form>
        <input type="email"
        placeholder='Enter email'
        value={email}
        onChange={(e)=>{setEmail(e.target.value)}}/>
        <button>LOGIN</button>
      </form>
    </div>
  )
}d
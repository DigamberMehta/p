import React, { useEffect, useState } from 'react';
import User from './components/User'

const App = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

   
  useEffect(() => {
    console.log("Name changed to:", name);
  }, [name]);  

    useEffect(() => {
    console.log("count changed to:", count);
  }, [count]);  
  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  const handleNameChange = (e) => {
    setName(e.target.value);   
  };

  return (
    // <>
    //   <h1>Count: {count}</h1>

    //   <button onClick={increase}>Increase</button>
    //   <button onClick={decrease}>Decrease</button>

    //   <br /><br />

    //   <input 
    //     type="text" 
    //     placeholder="Enter your name..." 
    //     value={name}
    //     onChange={handleNameChange}
    //   />

    //   <h2>Name: {name}</h2>
    // </>

    <>
    <User />
    </>
  );
};

export default App;

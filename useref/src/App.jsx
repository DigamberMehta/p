import React from 'react'
import { useRef } from 'react';
import { useEffect } from 'react';
import { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0);
  const ref = useRef();

  useEffect(() => {
   console.log("rendering");
   ref.current.style.backgroundColor = "lightblue";
  });

  return (
    <div>
      <h1>Count: {count}</h1>
      <button ref={ref} onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
    </div>
  )
}

export default App
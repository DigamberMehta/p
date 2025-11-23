import React from "react";
import { useState } from "react";
import ExpensiveComponent from "./components/ExpensiveComponent";

const App = () => {
  const [count, setCount] = useState(0);
  

  return (
    <div>
      <h1>useMemo Example</h1>
      <div>
        <h2>Count: {count}</h2>
        <button onClick={() => setCount(count + 1)}>Increase Count</button>
        <button onClick={() => setCount(count - 1)}>Decrease Count</button>
      </div>

 
      <ExpensiveComponent   />
    </div>
  );
};

export default App;

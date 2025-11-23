import React from "react";
import { useMemo } from "react";

const ExpensiveComponent = () => {

    
  const expensiveCalculation = useMemo(() => {
    console.log("Calculating...");
    let result = 0;
    for (let i = 0; i < 1000000000; i++) {
      result += i;
    }
    return result;
  }, []);

  return (
    <div>
      <h3>Expensive Calculation Result: {expensiveCalculation}</h3>
    </div>
  );
};

export default ExpensiveComponent;

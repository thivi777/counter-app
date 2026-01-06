import React, { useState } from "react";
import "./App.css";

function App() {
  // State for counter
  const [count, setCount] = useState(0);

  // Handlers
  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => setCount(count - 1);
  const handleReset = () => setCount(0);

  return (
    <div className="app">
      <h1>Simple Counter App</h1>
      <p className="count-display">Current Count: {count}</p>

      <div className="buttons">
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleDecrement}>Decrement</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}

export default App;

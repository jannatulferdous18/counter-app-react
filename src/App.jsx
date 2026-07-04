import { useState } from "react";
import "./App.css";

function App() {
  const [counter, setCounter] = useState(0);
  const addValue = () => {
    setCounter(counter + 1);
  };
  const removeCounter = () => {
    let newCounter = counter - 1;
    setCounter(newCounter);
  };
  return (
    <>
      <h1>Counter value: {counter}</h1>
      <button onClick={addValue}>Add Value</button>
      <button onClick={removeCounter}>Remove Value</button>
    </>
  );
}

export default App;

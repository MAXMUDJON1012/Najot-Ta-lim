import { useState } from "react";

function App() {
  let [state, setState] = useState(0);

  function plus() {
    setState(state + 1);
  }

  function minus() {
    setState(state - 1);
  }

  return (
    <div className="counter">
      <h1>{state}</h1>
      <div className="btns">
        <button onClick={plus}>increment</button>
        <button onClick={minus}>decrement</button>
      </div>
    </div>
  );
}

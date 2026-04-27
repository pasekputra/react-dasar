import { useState } from "react";

export default function Counter() {
  // variabel state
  let [counter, setCounter] = useState(0);

  console.info(`render counter ${counter}`);

  function handleClick() {
    // setCounter(counter + 3);

    // state update use clousure
    setCounter((c) => c + 1);
    setCounter((c) => c + 1);
    setCounter((c) => c + 1);

    console.log(counter);
  }

  return (
    <div>
      <div>
        <button onClick={handleClick}>Incremenet</button>
      </div>

      <h1> Counter : {counter}</h1>
    </div>
  );
}
